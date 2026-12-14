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
    $sql = "SELECT id, restaurant_id, name FROM categories WHERE name LIKE :name";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name . '%',
    ]);


    $categories = $stmt->fetchAll();

    if ($categories === []) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "No matching categories found",
            "data" => [],
        ], 404);
    }

    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Matching categories found",
        "data" => $categories,
    ], 200);
} else {


    $sql = "SELECT id, restaurant_id, name FROM categories";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();


    $categories = $stmt->fetchAll();
    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "categories fetched successfully",
        "data" => $categories
    ], 200);
}
