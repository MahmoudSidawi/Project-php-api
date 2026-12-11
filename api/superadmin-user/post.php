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

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');
$role = trim($data['role'] ?? '');

if (empty($name)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Name is required",
    ], 422);
}

if (empty($email)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Email is required",
    ], 422);
}

if (empty($password)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Password is required",
    ], 422);
}

if (!is_string($role) || !in_array($role, ['super_admin', 'owner'], true)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Role must be super_admin or owner",
    ], 422);
}

$sql = "SELECT email FROM users WHERE email = :email LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([':email' => $email]);

if ($stmt->fetch() !== false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "This email is already in use",
    ], 409);
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$sql = "INSERT INTO users (name, email, password_hash, role)
        VALUES (:name, :email, :password_hash, :role)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':name' => $name,
    ':email' => $email,
    ':password_hash' => $hashedPassword,
    ':role' => $role,
]);

$lastid = $pdo->lastInsertId();
$add_data = [
    'id' => $lastid,
    'name' => $name,
    'email' => $email,
    'role' => $role,
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "User created successfully",
    "data" => $add_data,

], 201);
