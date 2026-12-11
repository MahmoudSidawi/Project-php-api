<?php
header("Content-Type: application/json");

require_once __DIR__ . "/helper.php";
require_once __DIR__ . "/../database.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Allow: POST");
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Method not allowed",
    ], 405);
}

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Json invalid",
    ], 400);
}

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (!is_string($email) || trim($email) === '') {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Email is required",
    ], 422);
}

if (!is_string($password) || trim($password) === '') {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Password is required",
    ], 422);
}

$email = trim($email);
$password = trim($password);


try {
    $sql = "SELECT id, name, email, role, password_hash FROM users WHERE email = :email LIMIT 1";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':email' => $email]);
    $user = $stmt->fetch();
} catch (PDOException $e) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "A database error occurred",
    ], 500);
}

if ($user === false || !password_verify($password, $user['password_hash'])) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Invalid email or password",
    ], 401);
}

session_start();
$session_id_updated = session_regenerate_id(true);
$_SESSION['user_id'] = $user['id'];

$user_data = [
    'id' => $user['id'],
    'name' => $user['name'],
    'email' => $user['email'],
    'role' => $user['role'],
];

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Logged in successfully",
    "data" => $user_data,
], 200);
