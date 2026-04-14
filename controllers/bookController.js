const books = [
    { author: "Chinua Achebe", country: "Nigeria", language: "English", pages: 209, title: "Things Fall Apart", year: 1958 },
    { author: "Hans Christian Andersen", country: "Denmark", language: "Danish", pages: 784, title: "Fairy tales", year: 1836 },
    { author: "Dante Alighieri", country: "Italy", language: "Italian", pages: 928, title: "The Divine Comedy", year: 1315 }
];

const getBooks = (req, res) => {
  res.json(books)
}

const addBook = (req, res) => {
  const book = req.body // Viene el objeto completo para añadir con los campos
  console.log(book)
  books.push(book)

  res.status(201).json({
    message: "Libro creado satisfactoriamente", 
    book: book
  })

  console.log(book)
}

module.exports = {
  getBooks,
  addBook
}