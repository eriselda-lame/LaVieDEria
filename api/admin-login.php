
<?php

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/../config/database.php";

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Pranojme vetem POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method not allowed."
    ]);

    exit;
}

// Marrim te dhenat nga JavaScript
$teDhenat = json_decode(file_get_contents("php://input"), true);

$email = trim($teDhenat["email"] ?? "");
$fjalekalimi = $teDhenat["password"] ?? "";

// Kontrollojme fushat
if ($email === "" || $fjalekalimi === "") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Please enter email and password."
    ]);

    exit;
}

// Kerkojme administratorin
$sql = "SELECT id, name, email, password_hash
        FROM admins
        WHERE email = ?";

$stmt = $pdo->prepare($sql);
$stmt->execute([$email]);

$admin = $stmt->fetch();

// Verifikojme fjalekalimin
if (!$admin || !password_verify($fjalekalimi, $admin["password_hash"])) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "Invalid email or password."
    ]);

    exit;
}

// Krijojme session te re
session_regenerate_id(true);

$_SESSION["admin_id"] = $admin["id"];
$_SESSION["admin_name"] = $admin["name"];
$_SESSION["admin_email"] = $admin["email"];

echo json_encode([
    "success" => true,
    "message" => "Login successful."
]);

?>
