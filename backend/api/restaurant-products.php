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

session_start();
$user_id = $_SESSION['user_id'] ?? null;

if ($user_id === null) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "You are not logged in",
    ], 401);
}

$restaurant_id = $_GET['restaurant_id'] ?? '';
if (!is_string($restaurant_id) || !ctype_digit($restaurant_id) || (int) $restaurant_id < 1) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Restaurant ID must be a positive integer",
    ], 400);
}

try {
    $sql = "SELECT p.id, p.name, p.price, p.is_available,
                   c.id AS categoryId, c.name AS categoryName
            FROM products p
            JOIN categories c ON c.id = p.category_id
            JOIN restaurants r ON r.id = c.restaurant_id
            JOIN users u ON u.id = r.owner_id
            WHERE r.id = :restaurant_id AND u.id = :user_id AND u.role = 'owner'
            ORDER BY c.id, p.id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':restaurant_id' => $restaurant_id,
        ':user_id' => $user_id,
    ]);
    $products = $stmt->fetchAll();
} catch (PDOException $e) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "A database error occurred",
    ], 500);
}

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Products fetched successfully",
    "data" => $products,
], 200);
