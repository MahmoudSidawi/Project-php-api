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

$sql = "SELECT id, owner_id, name, description, is_published
        FROM restaurants WHERE id = :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);
$restaurant = $stmt->fetch();

if ($restaurant === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Restaurant not found",
        "data" => [],
    ], 404);
}

$oldRestaurant = $restaurant;
$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Json invalid",
    ], 400);
}

$owner_id = trim(($data['owner_id'] ?? ''));
$name = trim($data['name'] ?? '');
$description = trim($data['description'] ?? '');
$is_published = $data['is_published'] ?? null;

if (!ctype_digit($owner_id) || (int)$owner_id <= 0) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "owner_id is invalid",
    ], 422);
}

if (empty($name)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Name is required",
    ], 422);
}

if (empty($description)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Description is required",
    ], 422);
}

if (!is_bool($is_published) && !in_array($is_published, [0, 1], true)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "is_published must be true/false or 0/1",
    ], 422);
}

$is_published = $is_published ? 1 : 0;

$sql = 'SELECT id FROM users WHERE id = :owner_id AND role = :role LIMIT 1';
$stmt = $pdo->prepare($sql);
$stmt->execute([':owner_id' => $owner_id, ':role' => 'owner']);
$owner = $stmt->fetch();
if (!$owner) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Owner not found",
    ], 404);
}

$sql = "UPDATE restaurants
        SET owner_id = :owner_id, name = :name, description = :description,
            is_published = :is_published
        WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':owner_id' => $owner_id,
    ':name' => $name,
    ':description' => $description,
    ':is_published' => $is_published,
    ':id' => $id,
]);

$restaurant = [
    'id' => $oldRestaurant['id'],
    'owner_id' => $owner_id,
    'name' => $name,
    'description' => $description,
    'is_published' => $is_published,
];
returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Restaurant updated successfully",
    "old_data" => $oldRestaurant,
    "new_data" => $restaurant,
], 200);
