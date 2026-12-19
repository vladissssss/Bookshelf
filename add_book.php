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
$image = "";

if (isset($_FILES["image"]) && $_FILES["image"]["error"] !== UPLOAD_ERR_NO_FILE) {

    if ($_FILES["image"]["error"] !== UPLOAD_ERR_OK) {
        echo json_encode([
            "success" => false,
            "message" => "Помилка завантаження зображення"
        ]);
        exit;
    }

    $imageInfo = getimagesize($_FILES["image"]["tmp_name"]);

    if ($imageInfo === false) {
        echo json_encode([
            "success" => false,
            "message" => "Файл не є зображенням"
        ]);
        exit;
    }

    $allowedTypes = [
        "image/jpeg" => "jpg",
        "image/png" => "png",
        "image/webp" => "webp",
        "image/gif" => "gif"
    ];

    $mime = $imageInfo["mime"];

    if (!isset($allowedTypes[$mime])) {
        echo json_encode([
            "success" => false,
            "message" => "Непідтримуваний формат зображення"
        ]);
        exit;
    }

    $fileName = bin2hex(random_bytes(16)) . "." . $allowedTypes[$mime];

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