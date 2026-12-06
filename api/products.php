
<?php

// ======================================
// LA VIE D'ÈRIA - PRODUCTS API
// ======================================

// Pergjigjja do te jete ne format JSON
header("Content-Type: application/json; charset=UTF-8");

// Lidhja me databazen
require_once __DIR__ . "/../config/database.php";

try {

    // Marrim te gjitha produktet nga databaza
    $sql = "SELECT
                id,
                name,
                price,
                category,
                image,
                description
            FROM products
            ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);

    $stmt->execute();

    // Marrim rezultatet
    $produktet = $stmt->fetchAll();

    // Kthejme produktet ne JSON
    echo json_encode(
        $produktet,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Nuk mund te merren produktet."
    ]);

}

?>
