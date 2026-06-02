"use-strict";

let myLibrary = [];

function Book(autor, title, pageNumber) {
  if (!new.target) {
    throw Error("You must use 'new' to create new instance of Book");
  }
  this.author = autor;
  this.title = title;
  this.pageNumber = pageNumber;
  this._id = this.setBookId();
}

Book.prototype.setBookId = function () {
  return crypto.randomUUID();
};

Book.prototype.addBookToLibrary = function () {
  myLibrary.push(this);
};

const inputAuthorEl = document.getElementById("author");
const inputTitleEl = document.getElementById("title");
const inputPageNumberEl = document.getElementById("page-number");
const submitButtonEl = document.querySelector(".submit-button");
const formEl = document.querySelector("form");
const bookContainerEl = document.querySelector(".book-container");
const removeButtonEl = document.querySelector(".remove-btn");
const readButtonEl = document.querySelectorAll(".read-btn");

const disableSubmitButton = () => {
  if (inputAuthorEl.value === "" || inputTitleEl.value === "") {
    submitButtonEl.disabled = true;
  } else {
    submitButtonEl.disabled = false;
  }
};

submitButtonEl.disabled = true;
bookContainerEl.innerHTML = "";

const createBookCard = (bookItem) => {
  return `
        <div class="book-item" data-id="${bookItem._id}">
            <div class="item-title">${bookItem.title}</div>
            <div class="item-author">${bookItem.author}</div>
            <div class="item-pages">${bookItem.pageNumber}</div>
            <button type="button" class="remove-btn">Remove</button>
            <button type="button" class="read-btn">Unread</button>
        </div>`;
};

const showBook = () => {
  const book = myLibrary.at(-1);
  bookContainerEl.insertAdjacentHTML("beforeend", createBookCard(book));
};

const filterBook = (filteredId) => {
  myLibrary = myLibrary.filter((book) => book._id !== filteredId);
  bookContainerEl.innerHTML = "";
  myLibrary.forEach((book) => {
    bookContainerEl.insertAdjacentHTML("beforeend", createBookCard(book));
  });
};

formEl.addEventListener("input", () => {
  disableSubmitButton();
});

submitButtonEl.addEventListener("click", (e) => {
  e.preventDefault();

  const author = inputAuthorEl.value.trim();
  const title = inputTitleEl.value.trim();
  const pageNumber = inputPageNumberEl.value.trim();

  const myBook = new Book(author, title, pageNumber);
  myBook.addBookToLibrary();

  inputAuthorEl.value = "";
  inputTitleEl.value = "";
  inputPageNumberEl.value = "1";
  disableSubmitButton();
  showBook();
});

bookContainerEl.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    const cardId = e.target.closest(".book-item").dataset.id;
    filterBook(cardId);
  }
  if (e.target.classList.contains("read-btn")) {
    e.target.classList.toggle("read");
    e.target.textContent = e.target.classList.contains("read")
      ? "Read"
      : "Unread";
  }
});
