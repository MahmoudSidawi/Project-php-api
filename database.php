<?php
      $servername='localhost';
      $dbName='restaurant';
      $username='root';
      $password= '';

try{
        $readTimeout = ini_get('mysqlnd.net_read_timeout');
        if ($readTimeout !== false) {
            ini_set('mysqlnd.net_read_timeout', '5');
        }
        $pdo = new PDO(
            "mysql:host={$servername};dbname={$dbName};charset=utf8mb4",
            $username,
            $password,
            [PDO::ATTR_TIMEOUT => 5],
        );
        if ($readTimeout !== false) {
            ini_set('mysqlnd.net_read_timeout', $readTimeout);
        }
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);

$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE,PDO::FETCH_ASSOC);


}catch(PDOException $e){

http_response_code(500);
header("Content-Type: application/json");

echo json_encode([
    "type"=>"failed",
    "status"=> false,
    "message"=> "Database connection failed"
]);
exit;
}


