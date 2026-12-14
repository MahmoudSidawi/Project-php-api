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
if (!is_string($id)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Id must be a number",
        "data" => [],
    ], 400);
}

$sql = "SELECT id, restaurant_id, name FROM categories WHERE CAST(id AS CHAR) = BINARY :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => ltrim($id, '0'),
]);

$category = $stmt->fetch();

if ($category === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Category not found",
        "data" => [],
    ], 404);
}

$sql = "DELETE FROM categories WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $category['id'],
]);

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Category deleted successfully",
    "data" => $category,
], 200);
