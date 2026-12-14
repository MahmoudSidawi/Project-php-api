<?php
header("Content-Type: application/json");

require_once __DIR__ . "/helper.php";
require_once __DIR__ . "/../database.php";

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header("Allow: GET");
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Method not allowed",
    ], 405);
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
if (!is_string($id)) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Id must be a number",
        "data" => [],
    ], 400);
}
$sql = "SELECT id, owner_id, name, description, is_published FROM restaurants WHERE id = :id LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([':id' => $id]);
$restaurant = $stmt->fetch();

if ($restaurant === false) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Restaurant not found",
        "data" => [],
    ], 404);
}

$sql = "SELECT c.id AS category_id, c.name AS category_name,
               p.id AS product_id, p.name AS product_name, p.price, p.is_available
        FROM categories c
        LEFT JOIN products p ON p.category_id = c.id
        WHERE c.restaurant_id = :restaurant_id
        ORDER BY c.id, p.id";
        
$stmt = $pdo->prepare($sql);
$stmt->execute([':restaurant_id' => $restaurant['id']]);

$categories = [];
foreach ($stmt->fetchAll() as $row) {
    $category_id = $row['category_id'];

    if (!isset($categories[$category_id])) {
        $categories[$category_id] = [
            'id' => $category_id,
            'name' => $row['category_name'],
            'products' => [],
        ];
    }

    if ($row['product_id'] !== null) {
        $categories[$category_id]['products'][] = [
            'id' => $row['product_id'],
            'name' => $row['product_name'],
            'price' => $row['price'],
            'is_available' => $row['is_available'],
        ];
    }
}

$restaurant['categories'] = array_values($categories);

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Menu fetched successfully",
    "data" => $restaurant,
], 200);
