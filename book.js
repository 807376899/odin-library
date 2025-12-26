class Book {
  constructor(id, name, author, read) {
    // the constructor...
    this.id = id;
    this.name = name;
    this.author = author;
    this.read = read;
  }
}
class Library {
  constructor() {
    this.books = [];
  }

  addBook(name, author, read) {
    const book = new Book(crypto.randomUUID(), name, author, read);
    this.books.push(book);
    console.log(`${book.name} by ${book.author} added to library.`);
  }

  removeBook(id) {
    const index = this.books.findIndex((book) => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      console.log(`Book with id ${id} removed from library.`);
    } else {
      console.log(`Book with id ${id} not found in library.`);
    }
  }
}

/*
function addBookToLibrary(name, author, read) {
  // take params, create a book then store it in the array
  const newid = crypto.randomUUID();
  const newBook = new Book(newid, name, author, read);
  myLibrary.push(newBook);
  console.log(`${name} by ${author} added to library.`);
  return newBook;
}

function removeBookFromLibrary(id) {
  // find book by id and remove it from the array
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    console.log(`Book with id ${id} removed from library.`);
  } else {
    console.log(`Book with id ${id} not found in library.`);
  }
}
*/
function addBookFromInput(book) {
  const card = document.createElement("div");
  card.classList.add("book-card");
  card.id = book.id;
  card.innerHTML = `<h3>${book.name}</h3><p>by ${book.author}</p>`;
  const booklist = document.querySelector("#book-list");
  const readbtn = document.createElement("input");
  readbtn.setAttribute("type", "checkbox");
  readbtn.checked = book.read;
  const readlabel = document.createElement("label");
  readlabel.innerHTML = "Read ";
  readlabel.appendChild(readbtn);
  //delete button
  const deletebtn = document.createElement("button");
  deletebtn.classList.add("delete-book-btn");
  deletebtn.textContent = "Delete";

  booklist.appendChild(card);
  //card.appendChild(readbtn);
  card.appendChild(readlabel);
  card.appendChild(deletebtn);
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", true);
addBookToLibrary("1984", "George Orwell", true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", false);

// Display books as cards in the document body
const booklist = document.querySelector("#book-list");
const newbookbtn = document.querySelector("#new-book-btn");
const newbookdialog = document.querySelector("#new-book-dialog");
const addbook = document.querySelector("#submit-book");

for (let book of myLibrary) {
  addBookFromInput(book);
}
if (typeof newbookdialog.showModal !== "function") {
  newbookdialog.hidden = true;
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
  const nameinput = document.querySelector("#book-title");
  const authorinput = document.querySelector("#book-author");
  const readinput = document.querySelector("#book-read");
  const name = nameinput.value;
  const author = authorinput.value;
  const read = readinput.checked;
  const newbook = addBookToLibrary(name, author, read);
  addBookFromInput(newbook);
  nameinput.value = "";
  authorinput.value = "";
  readinput.checked = false;
  newbookdialog.close();
}

const deletebookbtn = document.querySelectorAll(".delete-book-btn");
booklist.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete-book-btn")) return;
  const bookCard = e.target.closest(".book-card");
  removeBookFromLibrary(bookCard.id);
  booklist.removeChild(bookCard);
});
booklist.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    const card = e.target.closest(".book-card");
    const book = myLibrary.find((b) => b.id === card.id);
    if (book) book.read = e.target.checked;
  }
});
