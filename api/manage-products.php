
<?php

// ==========================================
// LA VIE D'ÈRIA - PRODUCT MANAGEMENT API
// ==========================================

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../config/admin-auth.php";

// GET lejohet pa autentikim.
// POST, PUT dhe DELETE kërkojnë administrator.

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    kontrolloAdmin();
}


// ==========================================
// PERGJIGJET JSON
// ==========================================

function pergjigje($success, $message, $data = null, $status = 200) {

    http_response_code($status);

    echo json_encode([
        "success" => $success,
        "message" => $message,
        "data" => $data
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


// ==========================================
// NGARKIMI I FOTOGRAFISE
// ==========================================

function ngarkoFotografine() {

    if (
        !isset($_FILES["image"]) ||
        $_FILES["image"]["error"] === UPLOAD_ERR_NO_FILE
    ) {
        return null;
    }

    $fotografia = $_FILES["image"];

    if ($fotografia["error"] !== UPLOAD_ERR_OK) {
        pergjigje(false, "Image upload failed.", null, 400);
    }

    // Madhësia maksimale: 5 MB
    if ($fotografia["size"] > 5 * 1024 * 1024) {
        pergjigje(false, "Image must be smaller than 5 MB.", null, 400);
    }

    // Kontrollojmë llojin real të skedarit.
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($fotografia["tmp_name"]);

    $llojetLejuara = [
        "image/jpeg" => "jpg",
        "image/png"  => "png",
        "image/webp" => "webp"
    ];

    if (!isset($llojetLejuara[$mime])) {
        pergjigje(
            false,
            "Only JPG, PNG and WEBP images are allowed.",
            null,
            400
        );
    }

    // Kontroll shtesë që skedari është fotografi.
    if (getimagesize($fotografia["tmp_name"]) === false) {
        pergjigje(false, "Invalid image file.", null, 400);
    }

    // Krijojmë dosjen nëse nuk ekziston.
    $dosja = __DIR__ . "/../images/products/";

    if (!is_dir($dosja)) {
        if (!mkdir($dosja, 0755, true)) {
            pergjigje(false, "Could not create image folder.", null, 500);
        }
    }

    // Emër unik për fotografinë.
    $emriSkedarit = bin2hex(random_bytes(16))
        . "."
        . $llojetLejuara[$mime];

    $destinacioni = $dosja . $emriSkedarit;

    if (!move_uploaded_file($fotografia["tmp_name"], $destinacioni)) {
        pergjigje(false, "Could not save the image.", null, 500);
    }

    return "images/products/" . $emriSkedarit;
}


// ==========================================
// METODA HTTP
// ==========================================

$metoda = $_SERVER["REQUEST_METHOD"];

// Për përditësimin me FormData përdorim POST
// dhe dërgojmë fushën _method me vlerën PUT.

if (
    $metoda === "POST" &&
    isset($_POST["_method"]) &&
    strtoupper($_POST["_method"]) === "PUT"
) {
    $metoda = "PUT";
}


try {

    // ==================================
    // GET - MARRJA E PRODUKTEVE
    // ==================================

    if ($metoda === "GET") {

        $stmt = $pdo->query(
            "SELECT * FROM products ORDER BY created_at DESC"
        );

        pergjigje(
            true,
            "Products retrieved successfully.",
            $stmt->fetchAll()
        );
    }


    // ==================================
    // POST - SHTIMI I PRODUKTIT
    // ==================================

    if ($metoda === "POST") {

        $id = trim($_POST["id"] ?? "");
        $emri = trim($_POST["name"] ?? "");
        $cmimi = $_POST["price"] ?? null;
        $kategoria = trim($_POST["category"] ?? "");
        $pershkrimi = trim($_POST["description"] ?? "");

        $kategoriteLejuara = [
            "dresses",
            "sets",
            "jeans",
            "plush",
            "tops",
            "skirts",
            "jackets",
            "accessories"
        ];

        if (
            $id === "" ||
            $emri === "" ||
            !is_numeric($cmimi) ||
            (float)$cmimi <= 0 ||
            !in_array($kategoria, $kategoriteLejuara, true)
        ) {
            pergjigje(
                false,
                "Please provide valid product details.",
                null,
                400
            );
        }

        // Ngarkojmë fotografinë.
        $imazhi = ngarkoFotografine();

        if ($imazhi === null) {
            $imazhi = "";
        }

        $sql = "INSERT INTO products
                (id, name, price, category, image, description)
                VALUES
                (:id, :name, :price, :category, :image, :description)";

        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            ":id" => $id,
            ":name" => $emri,
            ":price" => $cmimi,
            ":category" => $kategoria,
            ":image" => $imazhi,
            ":description" => $pershkrimi
        ]);

        pergjigje(true, "Product added successfully.");
    }


    // ==================================
    // PUT - PERDITESIMI I PRODUKTIT
    // ==================================

    if ($metoda === "PUT") {

        $id = trim($_POST["id"] ?? "");
        $emri = trim($_POST["name"] ?? "");
        $cmimi = $_POST["price"] ?? null;
        $kategoria = trim($_POST["category"] ?? "");
        $pershkrimi = trim($_POST["description"] ?? "");

        $kategoriteLejuara = [
            "dresses",
            "sets",
            "jeans",
            "plush",
            "tops",
            "skirts",
            "jackets",
            "accessories"
        ];

        if (
            $id === "" ||
            $emri === "" ||
            !is_numeric($cmimi) ||
            (float)$cmimi <= 0 ||
            !in_array($kategoria, $kategoriteLejuara, true)
        ) {
            pergjigje(
                false,
                "Please provide valid product details.",
                null,
                400
            );
        }

        // Kontrollojmë nëse produkti ekziston.
        $kontrollo = $pdo->prepare(
            "SELECT image FROM products WHERE id = :id"
        );

        $kontrollo->execute([":id" => $id]);

        $produktiEkzistues = $kontrollo->fetch();

        if (!$produktiEkzistues) {
            pergjigje(false, "Product not found.", null, 404);
        }

        // Nëse nuk zgjidhet fotografi e re,
        // ruajmë fotografinë ekzistuese.
        $imazhi = ngarkoFotografine();

        if ($imazhi === null) {
            $imazhi = $produktiEkzistues["image"];
        }

        $sql = "UPDATE products
                SET name = :name,
                    price = :price,
                    category = :category,
                    image = :image,
                    description = :description
                WHERE id = :id";

        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            ":id" => $id,
            ":name" => $emri,
            ":price" => $cmimi,
            ":category" => $kategoria,
            ":image" => $imazhi,
            ":description" => $pershkrimi
        ]);

        pergjigje(true, "Product updated successfully.");
    }


    // ==================================
    // DELETE - FSHIRJA E PRODUKTIT
    // ==================================

    if ($metoda === "DELETE") {

        $teDhenat = json_decode(
            file_get_contents("php://input"),
            true
        );

        $id = trim($teDhenat["id"] ?? "");

        if ($id === "") {
            pergjigje(false, "Product ID is required.", null, 400);
        }

        $stmt = $pdo->prepare(
            "DELETE FROM products WHERE id = :id"
        );

        $stmt->execute([
            ":id" => $id
        ]);

        if ($stmt->rowCount() === 0) {
            pergjigje(false, "Product not found.", null, 404);
        }

        pergjigje(true, "Product deleted successfully.");
    }


    // ==================================
    // METODA TE PALEJUARA
    // ==================================

    header("Allow: GET, POST, PUT, DELETE");

    pergjigje(false, "Method not allowed.", null, 405);


} catch (PDOException $e) {

    if ($e->getCode() === "23000") {
        pergjigje(
            false,
            "A product with this ID already exists.",
            null,
            409
        );
    }

    error_log($e->getMessage());

    pergjigje(false, "A database error occurred.", null, 500);

} catch (Throwable $e) {

    error_log($e->getMessage());

    pergjigje(false, "An unexpected server error occurred.", null, 500);
}

?>

