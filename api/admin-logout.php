
<?php

header("Content-Type: application/json; charset=UTF-8");

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Fshijme te dhenat e session
$_SESSION = [];

// Shkaterrojme session
session_destroy();

echo json_encode([
    "success" => true,
    "message" => "Logout successful."
]);

?>
