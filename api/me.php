<?php
header("Content-Type: application/json");

require_once __DIR__ . "/helper.php";
require_once __DIR__ . "/../database.php";

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header("Allow: GET");
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Method not allowed",
    ], 405);
}

session_start();
$user_id = $_SESSION['user_id'] ?? null;

if ($user_id === null) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "You are not logged in",
    ], 401);
}
try {
    $sql = "SELECT id, name, email, role FROM users WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':id' => $user_id,
    ]);
    $user = $stmt->fetch();
} catch (PDOException $e) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "A database error occurred",
    ], 500);
}

if ($user === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "User not found",
    ], 401);
}

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "User fetched successfully",
    "data" => $user,
], 200);
