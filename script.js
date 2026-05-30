"use-strict";

const myLibrary = [];

function Book(autor, title) {
  this.author = autor;
  this.title = title;
  this._id = this.setBookId();
}

Book.prototype.setBookId = function () {
  return crypto.randomUUID();
};

Book.prototype.addBookToLibrary = function () {
  myLibrary.push(this);
};

const myBook = new Book("Karl", "here I am");
console.log(myBook._id);

myBook.addBookToLibrary();
console.log(myLibrary);

document.querySelector("");
