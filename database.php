<?php
      $servername='localhost';
      $dbName='restaurant';
      $username='root';
      $password= '';

try{
        $pdo = new PDO(
            "mysql:host={$servername};dbname={$dbName};charset=utf8mb4",
            $username,
            $password,
        );
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE,PDO::FETCH_ASSOC);


}catch(PDOException $e){

http_response_code(500);
header("Content-Type: application/json");

echo json_encode([
    "type"=>"failed",
    "status"=> false,
    "message"=> "Database connection failed"
]);
}


