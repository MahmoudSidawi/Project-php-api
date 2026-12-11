<?php
if (!defined('API_ACCESS')) {
    http_response_code(403);
    exit;
}

if (!isset($_GET['id'])) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Id is required",
        "data" => [],
    ], 400);
}

$id = $_GET['id'];
if (!is_string($id) || !ctype_digit($id)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Id must be a number",
        "data" => [],
    ], 400);
}

$sql = "SELECT id, name, email, role FROM users WHERE id = :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);


$user = $stmt->fetch();

if ($user === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "User not found",
        "data" => [],
    ], 404);
}

$sql = "DELETE FROM users WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "User deleted successfully",
    "data" => $user,
], 200);
