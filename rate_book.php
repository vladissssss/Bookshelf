
<?php

require "db.php";

header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "success" => false,
        "message" => "Неправильний метод запиту"
    ]);
    exit;
}

$id = (int)($_POST["id"] ?? 0);
$rating = (int)($_POST["rating"] ?? 0);

if ($id <= 0 || $rating < 1 || $rating > 5) {
    echo json_encode([
        "success" => false,
        "message" => "Неправильна оцінка або ID книги"
    ]);
    exit;
}

$stmt = $pdo->prepare(
    "UPDATE books SET rating = ? WHERE id = ?"
);

$stmt->execute([$rating, $id]);

echo json_encode([
    "success" => true,
    "message" => "Оцінку збережено!"
]);
