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

if ((!is_string($category_id) && !is_int($category_id))
    || !ctype_digit((string)$category_id) || $category_id < 1 || $category_id > 4294967295) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "category_id is invalid",
    ], 422);
}

if (!is_string($name) || trim($name) === '' || mb_strlen(trim($name), 'UTF-8') > 255) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Name must be between 1 and 255 characters",
    ], 422);
}

if (!is_numeric($price) || $price < 0 || $price > 99999999.99
    || round((float)$price, 2) !== (float)$price) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Price must be between 0 and 99999999.99 with up to two decimal places",
    ], 422);
}

if (!is_bool($is_available) && !in_array($is_available, [0, 1], true)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "is_available must be true/false or 0/1",
    ], 422);
}

$category_id = (int)$category_id;
$name = trim($name);
$price = number_format((float)$price, 2, '.', '');
$is_available = $is_available ? 1 : 0;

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
