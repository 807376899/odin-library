const myLibrary = [];

function Book(name, author) {
  // the constructor...
  this.name = name;
  this.author = author;
}
Book.prototype.info = function () {
  console.log(`${this.name} by ${this.author}`);
};

function addBookToLibrary(name, author) {
  // take params, create a book then store it in the array
  const newBook = new Book(name, author);
  myLibrary.push(newBook);
  console.log(`${name} by ${author} added to library.`);
}
