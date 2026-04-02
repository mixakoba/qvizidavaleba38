const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
    }

    res.status(200).json(book);
});

app.post('/books', (req, res) => {
    const { title, author } = req.body;

    const newBook = {
        id: books.length ? books[books.length - 1].id + 1 : 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});


app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
    }

    books.splice(index, 1);

    res.status(200).json({ message: "წიგნი წარმატებით წაიშალა" });
});

app.listen(PORT, () => {
    console.log(`Books API უსმენს პორტს: ${PORT}`);
});