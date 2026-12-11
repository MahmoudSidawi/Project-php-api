<?php
if (!defined('API_ACCESS')) {
    http_response_code(403);
    exit;
}

if (isset($_GET['name'])) {

    $name = $_GET['name'];
    if (!is_string($name)) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "Name must be a string",
            "data" => [],
        ], 400);
    }

    $name = trim($name);
    if ($name === '') {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "Name must be a non-empty string",
            "data" => [],
        ], 400);
    }

    $sql = "SELECT id, name, email, role FROM users WHERE name LIKE :name ";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name . '%',
    ]);


    $users = $stmt->fetchAll();

    if ($users === []) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "No matching users found",
            "data" => [],
        ], 404);
    }

    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Matching users found",
        "data" => $users,
    ], 200);
} else {


    $sql = "SELECT id, name, email, role FROM users";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();


    $users = $stmt->fetchAll();
    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "User fetch successfully",
        "data" => $users
    ], 200);
}
