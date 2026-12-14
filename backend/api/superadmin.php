<?php
header("Content-Type: application/json");

require_once __DIR__ . "/../database.php";
require_once __DIR__ . "/helper.php";

define('API_ACCESS', true);

$routes = [
    'GET' => __DIR__ . '/superadmin-user/get.php',
    'POST' => __DIR__ . '/superadmin-user/post.php',
    'PUT' => __DIR__ . '/superadmin-user/put.php',
    'DELETE' => __DIR__ . '/superadmin-user/delete.php',
];

$method = $_SERVER['REQUEST_METHOD'];

if (!isset($routes[$method])) {
    header("Allow: GET, POST, PUT, DELETE");
    returnJson([
        "status" => false,
        "message" => "Method not allowed",
    ], 405);
}

try {
    require $routes[$method];
} catch (PDOException $e) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "A database error occurred",
    ], 500);
}
