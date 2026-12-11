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
$is_available = $data['is_available'] ?? null;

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

$sql = "UPDATE products
        SET category_id = :category_id, name = :name, price = :price,
            is_available = :is_available
        WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':category_id' => $category_id,
    ':name' => $name,
    ':price' => $price,
    ':is_available' => $is_available,
    ':id' => $id,
]);

$new_product = [
    'id' => $product['id'],
    'category_id' => $category_id,
    'name' => $name,
    'price' => $price,
    'is_available' => $is_available,
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Product updated successfully",
    "old_data" => $product,
    "new_data" => $new_product,
], 200);
