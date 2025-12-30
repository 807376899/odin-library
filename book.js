class Book {
  constructor(id, name, author, read = false) {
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
    this.bookListElement = document.querySelector("#book-list");
    this.initEvenListeners();
    this.renderInitialBooks();
  }

  addBook(name, author, read) {
    const book = new Book(crypto.randomUUID(), name, author, read);
    this.books.push(book);
    this.renderBooks(book);
    console.log(`${book.name} by ${book.author} added to library.`);
  }

  removeBook(id) {
    const index = this.books.findIndex((book) => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      console.log(`Book with id ${id} removed from library.`);
      const card = document.getElementById(id);
      if (card) this.bookListElement.removeChild(card);
    } else {
      console.log(`Book with id ${id} not found in library.`);
    }
  }
  renderBooks(book) {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.id = book.id;
    card.innerHTML = `<h3>${book.name}</h3><p>by ${book.author}</p>`;

    const readlabel = document.createElement("label");
    readlabel.innerHTML = "Read ";
    const readbtn = document.createElement("input");
    readbtn.setAttribute("type", "checkbox");
    readbtn.checked = book.read;

    const deletebtn = document.createElement("button");
    deletebtn.classList.add("delete-book-btn");
    deletebtn.textContent = "Delete";

    this.bookListElement.appendChild(card);
    card.appendChild(readlabel);
    readlabel.appendChild(readbtn);
    card.appendChild(deletebtn);
  }

  renderInitialBooks() {
    this.addBook("The Hobbit", "J.R.R. Tolkien", true);
    this.addBook("1984", "George Orwell", true);
    this.addBook("To Kill a Mockingbird", "Harper Lee", false);
  }
  initEvenListeners() {
    // 删除书籍（事件委托）
    this.bookListElement.addEventListener("click", (e) => {
      if (e.target.classList.contains("delete-book-btn")) {
        const card = e.target.closest(".book-card");
        if (card) this.removeBook(card.id);
      }
    });

    // 切换阅读状态（事件委托）
    this.bookListElement.addEventListener("change", (e) => {
      if (e.target.type === "checkbox") {
        const card = e.target.closest(".book-card");
        if (card) {
          const book = this.books.find((b) => b.id === card.id);
          if (book) book.read = e.target.checked;
        }
      }
    });

    // 新增书籍对话框
    const newbookbtn = document.querySelector("#new-book-btn");
    const newbookdialog = document.querySelector("#new-book-dialog");
    const submitBtn = document.querySelector("#submit-book");
    const cancelBtn = document.querySelector(".close");

    if (newbookbtn && newbookdialog) {
      newbookbtn.addEventListener("click", () => {
        if (typeof newbookdialog.showModal === "function") {
          newbookdialog.showModal();
        } else {
          alert("The dialog API is not supported by this browser");
        }
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", (event) => {
        event.preventDefault();
        const nameInput = document.querySelector("#book-title");
        const authorInput = document.querySelector("#book-author");
        const readInput = document.querySelector("#book-read");
        const name = nameInput.value;
        const author = authorInput.value;
        const read = readInput.checked;
        if (name && author) {
          this.addBook(name, author, read);

          // 清空表单
          nameInput.value = "";
          authorInput.value = "";
          readInput.checked = false;

          newbookdialog.close();
        }
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        newbookdialog.close();
      });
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
*/
// Display books as cards in the document body
const myLibrary = new Library();
