<?php

require "db.php";

header("Content-Type: application/json; charset=utf-8");
if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    echo json_encode([
        "success" => false,
        "message" => "Неправильний метод запиту"
    ]);
    exit;
}
$id = (int) ($_GET["id"] ?? 0);

if ($id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Неправильний ID книги"
    ]);
    exit;
}
$sql = "DELETE FROM books WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$id]);
if ($stmt->rowCount() > 0) {
    echo json_encode([
        "success" => true,
        "message" => "Книгу успішно видалено!"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Книгу не знайдено"
    ]);
}