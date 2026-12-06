<?php

$host = "127.0.1.31";
$port = "3306";
$dbname = "bookshelf";
$username = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
   

   

} catch (PDOException $e) {
    die("Помилка підключення: " . $e->getMessage());
}