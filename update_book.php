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

$id = (int)($_GET["id"] ?? 0);

if ($id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Неправильний ID книги"
    ]);
    exit;
}

$stmt = $pdo->prepare("SELECT image FROM books WHERE id = ?");
$stmt->execute([$id]);

$book = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$book) {
    echo json_encode([
        "success" => false,
        "message" => "Книгу не знайдено"
    ]);
    exit;
}
$title = trim($_POST["title"] ?? "");
$author = trim($_POST["author"] ?? "");
$genre = trim($_POST["genre"] ?? "");
$year = (int)($_POST["year"] ?? 0);
$description = trim($_POST["description"] ?? "");

$image = $book["image"];

if ($title === "" || $author === "" || $genre === "" || $year <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Заповни обов'язкові поля"
    ]);
    exit;
}

if (isset($_FILES["image"]) && $_FILES["image"]["error"] !== UPLOAD_ERR_NO_FILE) {

    if ($_FILES["image"]["error"] !== UPLOAD_ERR_OK) {
        echo json_encode([
            "success" => false,
            "message" => "Помилка завантаження зображення"
        ]);
        exit;
    }

    if ($_FILES["image"]["size"] > 5 * 1024 * 1024) {
        echo json_encode([
            "success" => false,
            "message" => "Зображення завелике. Максимум 5 МБ"
        ]);
        exit;
    }

    $imageInfo = getimagesize($_FILES["image"]["tmp_name"]);

    $allowedTypes = [
        "image/jpeg" => "jpg",
        "image/png" => "png",
        "image/webp" => "webp",
        "image/gif" => "gif"
    ];

    if ($imageInfo === false || !isset($allowedTypes[$imageInfo["mime"]])) {
        echo json_encode([
            "success" => false,
            "message" => "Непідтримуваний формат зображення"
        ]);
        exit;
    }

    $fileName = bin2hex(random_bytes(16)) . "." . $allowedTypes[$imageInfo["mime"]];

    $uploadPath = __DIR__ . "/uploads/" . $fileName;

    if (!move_uploaded_file($_FILES["image"]["tmp_name"], $uploadPath)) {
        echo json_encode([
            "success" => false,
            "message" => "Не вдалося зберегти зображення"
        ]);
        exit;
    }

    $image = "uploads/" . $fileName;
}

$sql = "UPDATE books
        SET title = ?, author = ?, genre = ?, year = ?, image = ?, description = ?
        WHERE id = ?";

$stmt = $pdo->prepare($sql);

$stmt->execute([
    $title,
    $author,
    $genre,
    $year,
    $image,
    $description,
    $id
]);

echo json_encode([
    "success" => true,
    "message" => "Книгу успішно оновлено!"
]);
