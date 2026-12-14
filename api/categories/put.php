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

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Json invalid",
    ], 400);
}

$restaurant_id = $data['restaurant_id'] ?? '';
$name = $data['name'] ?? '';

if (is_string($restaurant_id) || $restaurant_id <= 0) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "restaurant_id is invalid",
    ], 422);
}

if (!is_string($name) || trim($name) === '') {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Name is invalid",
    ], 422);
}

$sql = "SELECT id, restaurant_id, name FROM categories WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([':id' => $id]);
$old_data = $stmt->fetch();

if ($old_data === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Category not found",
        "data" => [],
    ], 404);
}

$sql = "SELECT id FROM restaurants WHERE id = :restaurant_id";
$stmt = $pdo->prepare($sql);
$stmt->execute([':restaurant_id' => $restaurant_id]);

if ($stmt->fetch() === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Restaurant not found",
        "data" => [],
    ], 404);
}

$sql = "UPDATE categories SET restaurant_id = :restaurant_id, name = :name WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
    ':restaurant_id' => $restaurant_id,
    ':name' => $name,
]);
$new_data = [
    'id' => $old_data['id'],
    'restaurant_id' => $restaurant_id,
    'name' => $name,
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Category updated successfully",
    "olddata" => $old_data,
    "newdata" => $new_data,
], 200);
