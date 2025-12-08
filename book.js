const myLibrary = [];

function Book(id, name, author) {
  // the constructor...
  this.id = id;
  this.name = name;
  this.author = author;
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
addBookToLibrary("The Hobbit", "J.R.R. Tolkien");
addBookToLibrary("1984", "George Orwell");
addBookToLibrary("To Kill a Mockingbird", "Harper Lee");

// Display books as cards in the document body
for (let book of myLibrary) {
  let card = document.createElement("div");
  card.classList.add("book-card");
  card.innerHTML = `<h3>${book.name}</h3><p>by ${book.author}</p>`;
  document.body.appendChild(card);
}
