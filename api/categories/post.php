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

$sql = "INSERT INTO categories (restaurant_id, name) VALUES (:restaurant_id, :name)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':restaurant_id' => $restaurant_id,
    ':name' => $name,
]);
$lastInsertId = $pdo->lastInsertId();

$add_data = [
    'id' => (int)$lastInsertId,
    'restaurant_id' => $restaurant_id,
    'name' => $name,
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Category created successfully",
    "data" => $add_data,
], 201);
