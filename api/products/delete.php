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
if (!is_string($id) || !ctype_digit($id) || $id < 1) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Id must be a valid product ID",
        "data" => [],
    ], 400);
}

$sql = "SELECT id, category_id, name, price, is_available FROM products WHERE id = :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);
$product = $stmt->fetch();

if ($product === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Product not found",
        "data" => [],
    ], 404);
}

$sql = "DELETE FROM products WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Product deleted successfully",
    "data" => $product,
], 200);
