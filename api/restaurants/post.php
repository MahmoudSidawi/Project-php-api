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

$sql = "INSERT INTO restaurants (owner_id, name, description, is_published) VALUES (:owner_id, :name, :description, :is_published)";
$stmt = $pdo->prepare($sql);
$stmt->execute([':owner_id' => $owner_id, ':name' => $name, ':description' => $description, ':is_published' => $is_published]);
$lastInsertId = $pdo->lastInsertId();
$add_data = [
    'id' => $lastInsertId,
    'owner_id' => (int)$owner_id,
    'name' => $name,
    'description' => $description,
    'is_published' => (bool)$is_published,
];

returnJson([
    "type" => "success",
    "status" => true,
    "data" => $add_data,
    "message" => "Restaurant created successfully",
], 201);

