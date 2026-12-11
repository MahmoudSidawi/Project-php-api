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
    $sql = "SELECT id, owner_id, name, description, is_published FROM restaurants WHERE name LIKE :name";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name . '%',
    ]);


    $restaurant = $stmt->fetchAll();

    if ($restaurant === []) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "No matching restaurants found",
            "data" => [],
        ], 404);
    }

    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Matching restaurants found",
        "data" => $restaurant,
    ], 200);
} else {


    $sql = "SELECT id, owner_id, name, description, is_published FROM restaurants";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();


    $restaurant = $stmt->fetchAll();
    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Restaurants fetched successfully",
        "data" => $restaurant
    ], 200);
}
