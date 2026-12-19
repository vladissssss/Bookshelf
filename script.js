let books = [];

console.log("Книги будуть завантажені з бази даних");

const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");
const clearButton = document.querySelector("#clearSearch");
const sortButton = document.querySelector("#sortBooks");
const booksContainer = document.querySelector(".books-container");
const genreFilter = document.querySelector("#genreFilter");
const bookModal = document.querySelector("#bookModal");
const closeModal = document.querySelector("#closeModal");
const addBookModal = document.querySelector("#addBookModal");
const addBookButton = document.querySelector("#addBookButton");
const closeAddBookModal = document.querySelector("#closeAddBookModal");
const addBookForm = document.querySelector("#addBookForm");
const editBookModal = document.getElementById("editBookModal");
const editBookForm = document.getElementById("editBookForm");
const closeEditBookModal = document.getElementById("closeEditBookModal");
closeEditBookModal.addEventListener("click", function() {
    editBookModal.style.display = "none";
});


const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const modalAuthor = document.querySelector("#modalAuthor");
const modalGenre = document.querySelector("#modalGenre");
const modalYear = document.querySelector("#modalYear");
const modalDescription = document.querySelector("#modalDescription");
booksContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("details-button")) {
        const bookCard = event.target.closest(".book-card");

        modalImage.src = bookCard.querySelector("img").src;
        modalTitle.textContent = bookCard.querySelector("h3").textContent;
        modalAuthor.textContent = bookCard.querySelectorAll("p")[0].textContent;
        modalGenre.textContent = bookCard.querySelectorAll("p")[1].textContent;
        modalYear.textContent = bookCard.querySelectorAll("p")[2].textContent;
        modalDescription.textContent = bookCard.dataset.description;

        bookModal.style.display = "flex";
    }
        if (event.target.classList.contains("edit-button")) {
        const bookCard = event.target.closest(".book-card");

        editBookModal.style.display = "flex";

        editBookForm.dataset.id = bookCard.dataset.id;

        editBookForm.elements["title"].value =
            bookCard.querySelector("h3").textContent;

        editBookForm.elements["author"].value =
            bookCard.querySelectorAll("p")[0].textContent.replace("Автор: ", "");

        editBookForm.elements["genre"].value =
            bookCard.querySelectorAll("p")[1].textContent.replace("Жанр: ", "");

        editBookForm.elements["year"].value =
            bookCard.querySelectorAll("p")[2].textContent.replace("Рік: ", "");

        editBookForm.elements["image"].value =
            bookCard.querySelector("img").src;

        editBookForm.elements["description"].value =
            bookCard.dataset.description;
    }
});

function filterBooks() {
    const searchText = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    let visibleCount = 0;

    books.forEach(function(book) {
        const bookText = book.textContent.toLowerCase();

        const matchesSearch = bookText.includes(searchText);

        const matchesGenre =
            selectedGenre === "all" ||
            bookText.includes(selectedGenre.toLowerCase());

        if (matchesSearch && matchesGenre) {
            book.style.display = "block";
            visibleCount++;
        } else {
            book.style.display = "none";
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterBooks);

genreFilter.addEventListener("change", filterBooks);

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    genreFilter.value = "all";

    filterBooks();
});
let sortAscending = true;

sortButton.addEventListener("click", function() {
    const sortedBooks = Array.from(books).sort(function(a, b) {
        const yearA = Number(a.textContent.match(/\d{4}/)[0]);
        const yearB = Number(b.textContent.match(/\d{4}/)[0]);

        return sortAscending ? yearA - yearB : yearB - yearA;
    });

    sortedBooks.forEach(function(book) {
        booksContainer.appendChild(book);
    });

    sortAscending = !sortAscending;
    if (sortAscending) {
    sortButton.textContent = "Сортувати: від старих до нових";
} else {
    sortButton.textContent = "Сортувати: від нових до старих";
}
});


closeModal.addEventListener("click", function() {
    bookModal.style.display = "none";
});
bookModal.addEventListener("click", function(event) {
    if (event.target === bookModal) {
        bookModal.style.display = "none";
    }
});
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        bookModal.style.display = "none";
    }
});


const favoritesList = document.querySelector("#favoritesList");
const emptyFavorites = document.querySelector("#emptyFavorites");
const favoritesCount = document.querySelector("#favoritesCount");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavorites() {
    favoritesList.innerHTML = "";
    favoritesCount.textContent = favorites.length;

    emptyFavorites.style.display = favorites.length === 0 ? "block" : "none";

    favorites.forEach(function(title) {
        const li = document.createElement("li");

        const bookName = document.createElement("span");
        bookName.textContent = title;

        const removeButton = document.createElement("button");
        removeButton.textContent = "✕";

        li.appendChild(bookName);
        li.appendChild(removeButton);

        favoritesList.appendChild(li);
    });
}

function updateFavoriteButtons() {
    booksContainer.querySelectorAll(".book-card").forEach(function(book) {
        const title = book.querySelector("h3").textContent;
        const button = book.querySelector(".favorite-button");

        button.textContent = favorites.includes(title) ? "★" : "☆";
    });
}

booksContainer.addEventListener("click", function(event) {
    if (!event.target.classList.contains("favorite-button")) return;

    const book = event.target.closest(".book-card");
    const title = book.querySelector("h3").textContent;

    if (favorites.includes(title)) {
        favorites = favorites.filter(function(item) {
            return item !== title;
        });
    } else {
        favorites.push(title);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    updateFavoriteButtons();
    renderFavorites();
});

favoritesList.addEventListener("click", function(event) {
    if (event.target.tagName !== "BUTTON") return;

    const title = event.target.parentElement.querySelector("span").textContent;

    favorites = favorites.filter(function(item) {
        return item !== title;
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));

    updateFavoriteButtons();
    renderFavorites();
});

renderFavorites();
    
addBookButton.addEventListener("click", function() {
    addBookModal.style.display = "flex";
});

closeAddBookModal.addEventListener("click", function() {
    addBookModal.style.display = "none";
});

addBookModal.addEventListener("click", function(event) {
    if (event.target === addBookModal) {
        addBookModal.style.display = "none";
    }
});
addBookForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(addBookForm);

    try {
        const response = await fetch("add_book.php", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            alert("Книгу успішно додано!");

            addBookForm.reset();
            addBookModal.style.display = "none";

            loadBooks();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Помилка:", error);
        alert("Не вдалося додати книгу");
    }
});
async function loadBooks() {
    try {
        const response = await fetch("get_books.php");
        const data = await response.json();

        booksContainer.innerHTML = "";

        data.forEach(function(book) {
            const bookCard = document.createElement("div");

            bookCard.classList.add("book-card");
            bookCard.dataset.id = book.id;
            bookCard.dataset.description = book.description || "";

            bookCard.innerHTML = `
                <img src="${book.image}" alt="Обкладинка книги">

                <h3>${book.title}</h3>

                <p>Автор: ${book.author}</p>
                <p>Жанр: ${book.genre}</p>
                <p>Рік: ${book.year}</p>
                <div class="rating" data-id="${book.id}">
    ${[1, 2, 3, 4, 5].map(star => `
        <button
            type="button"
            class="rating-star"
            data-rating="${star}"
        >${star <= Number(book.rating) ? "★" : "☆"}</button>
    `).join("")}
</div>

                <button class="details-button">Детальніше</button>
                <button class="delete-button">Видалити</button>
                <button class="edit-button">Редагувати</button>
                <button class="favorite-button">☆</button>
            `;

            booksContainer.appendChild(bookCard);
        });

        books = document.querySelectorAll(".book-card");
        updateFavoriteButtons();

    } catch (error) {
        console.error("Помилка завантаження книг:", error);
    }
}
loadBooks();
booksContainer.addEventListener("click", async function(event) {

    if (!event.target.classList.contains("rating-star")) return;

    const bookCard = event.target.closest(".book-card");
    const id = bookCard.dataset.id;
    const rating = event.target.dataset.rating;

    const formData = new FormData();
    formData.append("id", id);
    formData.append("rating", rating);

    try {
        const response = await fetch("rate_book.php", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            loadBooks();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Помилка рейтингу:", error);
        alert("Не вдалося зберегти оцінку");
    }
});
booksContainer.addEventListener("click", async function(event) {
    if (!event.target.classList.contains("delete-button")) return;

    const bookCard = event.target.closest(".book-card");
    const id = bookCard.dataset.id;

    const response = await fetch(`delete_book.php?id=${id}`, {
        method: "DELETE"
    });

    const text = await response.text();
console.log("Відповідь сервера:", text);

const result = JSON.parse(text);

    if (result.success) {
        alert("Книгу видалено!");
        loadBooks();
    } else {
        alert(result.message);
    }
});
editBookForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = editBookForm.dataset.id;
    const formData = new FormData(editBookForm);

    try {
        const response = await fetch(`update_book.php?id=${id}`, {
    method: "POST",
    body: formData
});

        const result = await response.json();

        if (result.success) {
            alert("Книгу успішно оновлено!");

            editBookModal.style.display = "none";
            editBookForm.reset();

            loadBooks();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Помилка:", error);
        alert("Не вдалося оновити книгу");
    }
});