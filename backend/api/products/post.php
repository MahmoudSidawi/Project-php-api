<?php
if (!defined('API_ACCESS')) {
    http_response_code(403);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Json invalid",
    ], 400);
}

$category_id = $data['category_id'] ?? '';
$name = $data['name'] ?? '';
$price = $data['price'] ?? '';
$is_available = array_key_exists('is_available', $data) ? $data['is_available'] : 1;

if ((is_string($category_id)) || $category_id <= 0) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "category_id is invalid",
    ], 400);
}

if (!is_string($name) || trim($name) === '') {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Name is required",
    ], 400);
}

if (!is_numeric($price) || $price < 0) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Price must be a non-negative number",
    ], 400);
}

if (!is_bool($is_available) && !in_array($is_available, [0, 1], true)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "is_available must be true/false or 0/1",
    ], 400);
}

$sql = "SELECT id FROM categories WHERE id = :category_id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':category_id' => $category_id,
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

$sql = "INSERT INTO products (category_id, name, price, is_available)
        VALUES (:category_id, :name, :price, :is_available)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':category_id' => $category_id,
    ':name' => $name,
    ':price' => $price,
    ':is_available' => $is_available,
]);
$lastInsertId = $pdo->lastInsertId();

$add_data = [
    'id' => (int)$lastInsertId,
    'category_id' => $category_id,
    'name' => $name,
    'price' => $price,
    'is_available' => $is_available,
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Product created successfully",
    "data" => $add_data,
], 201);
