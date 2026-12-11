<?php
header("Content-Type: application/json");

require_once __DIR__ . "/helper.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Allow: POST");
    returnJson([
        "type" => "failed",
        "status" => false,
        "message" => "Method not allowed",
    ], 405);
}

session_start();
$_SESSION = [];
session_destroy();

if (ini_get('session.use_cookies')) {
    $cookie = session_get_cookie_params();
    setcookie(session_name(), '', 1, $cookie['path'], $cookie['domain']);
}

returnJson([
    "type" => "success",
    "status" => true,
    "message" => "Logged out successfully",
], 200);
