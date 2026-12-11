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

$sql = "SELECT id, name, email, role FROM users WHERE id = :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':id' => $id,
]);


$user = $stmt->fetch();

if ($user === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "User not found",
        "data" => [],
    ], 404);
} else {
    $oldUser = $user;
    $data = json_decode(file_get_contents("php://input"), true);

    if (!is_array($data)) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "Json invalid",
        ], 400);
    }

    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $role = $data['role'] ?? '';

    if (!is_string($name) || !is_string($email) || !is_string($role)) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "Name, email, and role must be strings",
        ], 422);
    }

    $name = trim($name);
    $email = trim($email);
    $role = trim($role);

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

    if (!is_string($role) || !in_array($role, ['super_admin', 'owner'], true)) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "Role must be super_admin or owner",
        ], 422);
    }

    $sql = "SELECT id FROM users WHERE email = :email AND id <> :id LIMIT 1";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':email' => $email,
        ':id' => $id,
    ]);

    if ($stmt->fetch() !== false) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "This email is already in use",
            "data" => [],
        ], 409);
    }

    $sql = "UPDATE users SET name = :name, email = :email, role = :role WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':role' => $role,
        ':id' => $id,
    ]);

    $user = [
        'id' => $id,
        'name' => $name,
        'email' => $email,
        'role' => $role,
    ];
}
returnJson([
    "type" => "success",
    "status" => true,
    "message" => "User updated successfully",
    "old_data" => $oldUser,
    "new_data" => $user,
], 200);
