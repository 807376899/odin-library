const myLibrary = [];

function Book(id, name, author, read) {
  // the constructor...
  this.id = id;
  this.name = name;
  this.author = author;
  this.read = read || false;
}
Book.prototype.info = function () {
  console.log(`${this.name} by ${this.author}`);
};

function addBookToLibrary(name, author) {
  // take params, create a book then store it in the array
  const newid = crypto.randomUUID();
  const newBook = new Book(newid, name, author);
  myLibrary.push(newBook);
  console.log(`${name} by ${author} added to library.`);
}
function addBookFromInput(name, author) {
  let card = document.createElement("div");
  card.classList.add("book-card");
  card.innerHTML = `<h3>${name}</h3><p>by ${author}</p>`;
  const booklist = document.querySelector("#book-list");
  booklist.appendChild(card);
}
addBookToLibrary("The Hobbit", "J.R.R. Tolkien");
addBookToLibrary("1984", "George Orwell");
addBookToLibrary("To Kill a Mockingbird", "Harper Lee");

// Display books as cards in the document body
const booklist = document.querySelector("#book-list");
const newbookbtn = document.querySelector("#new-book-btn");
const newbookdialog = document.querySelector("#new-book-dialog");
const addbook = document.querySelector("#submit-book");
for (let book of myLibrary) {
  addBookFromInput(book.name, book.author);
}
if (typeof newbookdialog.showModal !== "function") {
  newbookdialog.hiddon = true;
}
newbookbtn.addEventListener("click", () => {
  if (typeof newbookdialog.showModal === "function") {
    newbookdialog.showModal();
  } else {
    alert("The dialog API is not supported by this browser");
  }
});
addbook.addEventListener("click", submitBook, false);
function submitBook(event) {
  event.preventDefault();
  const nameinput = document.querySelector("#book-name");
  const authorinput = document.querySelector("#book-author");
  const readinput = document.querySelector("#book-read");
  const name = nameinput.value;
  const author = authorinput.value;
  const read = readinput.checked;
  addBookToLibrary(name, author);
  addBookFromInput(name, author);
  nameinput.value = "";
  authorinput.value = "";
  newbookdialog.close();
}
