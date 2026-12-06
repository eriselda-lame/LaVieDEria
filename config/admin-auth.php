<?php

session_start();

function kontrolloAdmin() {

    if (!isset($_SESSION["admin_id"])) {
        http_response_code(401);

        echo json_encode([
            "success" => false,
            "message" => "Unauthorized access."
        ]);

        exit;
    }
}

?>