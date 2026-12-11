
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
    $sql = "SELECT id, category_id, name, price, is_available  FROM products WHERE name LIKE :name";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name . '%',
    ]);


    $products = $stmt->fetchAll();

    if ($products === []) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "No matching products found",
            "data" => [],
        ], 404);
    }

    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Matching products found",
        "data" => $products,
    ], 200);
} else {


    $sql = "SELECT id, category_id, name, price, is_available FROM products";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();


    $products = $stmt->fetchAll();
    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "products fetched successfully",
        "data" => $products
    ], 200);
}
