<?php
if (!defined('API_ACCESS')) {
    http_response_code(403);
    exit;
}

$limit = 10;
$pageInput = $_GET['page'] ?? '1';
$pageInput = is_string($pageInput) ? ltrim($pageInput, '0') : '';
$page = (int) $pageInput;

if ($page < 1 || (string) $page !== $pageInput) {
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Page must be a positive integer",
        "data" => [],
    ], 400);
}

// Search products by name.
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

    $searchName = $name . '%';
    $stmt = $pdo->prepare('SELECT COUNT(*) FROM products WHERE name LIKE :name');
    $stmt->execute([':name' => $searchName]);
    $total = (int) $stmt->fetchColumn();
    $pagination = [
        "page" => $page,
        "limit" => $limit,
        "total" => $total,
    ];

    if ($total === 0) {
        returnJson([
            "type" => "failed",
            "status" => false,
            "message" => "No matching products found",
            "data" => [],
            "pagination" => $pagination,
        ], 404);
    }

    $products = [];
    if ($page <= (int) ceil($total / $limit)) {
        $offset = ($page - 1) * $limit;
        $stmt = $pdo->prepare(
            'SELECT id, category_id, name, price, is_available
             FROM products
             WHERE name LIKE :name
             ORDER BY id
             LIMIT :limit OFFSET :offset'
        );
        $stmt->execute([
            ':name' => $searchName,
            ':limit' => $limit,
            ':offset' => $offset,
        ]);
        $products = $stmt->fetchAll();
    }

    returnJson([
        "type" => "success",
        "status" => true,
        "message" => "Matching products found",
        "data" => $products,
        "pagination" => $pagination,
    ], 200);
}

// Fetch all products, one page at a time.
$stmt = $pdo->query('SELECT COUNT(*) FROM products');
$total = (int) $stmt->fetchColumn();
$products = [];
if ($page <= (int) ceil($total / $limit)) {
    $offset = ($page - 1) * $limit;
    $stmt = $pdo->prepare(
        'SELECT id, category_id, name, price, is_available
         FROM products
         ORDER BY id
         LIMIT :limit OFFSET :offset'
    );
    $stmt->execute([
        ':limit' => $limit,
        ':offset' => $offset,
    ]);
    $products = $stmt->fetchAll();
}

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "products fetched successfully",
    "data" => $products,
    "pagination" => [
        "page" => $page,
        "limit" => $limit,
        "total" => $total,
    ],
], 200);
