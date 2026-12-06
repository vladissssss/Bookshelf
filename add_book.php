<?php

require "db.php";

header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Неправильний запит"]);
    exit;
}

$title = trim($_POST["title"] ?? "");
$author = trim($_POST["author"] ?? "");
$genre = trim($_POST["genre"] ?? "");
$year = (int) ($_POST["year"] ?? 0);
$image = trim($_POST["image"] ?? "");
$description = trim($_POST["description"] ?? "");

if ($title === "" || $author === "" || $genre === "" || $year <= 0) {
    echo json_encode(["success" => false, "message" => "Заповни обов'язкові поля"]);
    exit;
}

$sql = "INSERT INTO books (title, author, genre, year, image, description)
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $pdo->prepare($sql);

$stmt->execute([
    $title,
    $author,
    $genre,
    $year,
    $image,
    $description
]);

echo json_encode([
    "success" => true,
    "message" => "Книгу успішно додано!"
]);