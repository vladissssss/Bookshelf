<?php

require "db.php";

header("Content-Type: application/json; charset=utf-8");

$stmt = $pdo->query("SELECT * FROM books");

$books = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($books, JSON_UNESCAPED_UNICODE);