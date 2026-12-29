const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Only the deployed frontend may call the API from a browser
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: Number,
  available: { type: Boolean, default: true },
});

const Book = mongoose.model('Book', bookSchema);


const badId = (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: 'Invalid book id' });
    return true;
  }
  return false;
};


app.get('/books', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get('/books/:id', async (req, res) => {
  if (badId(req.params.id, res)) return;
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post('/books', async (req, res) => {
  const { title, author, year } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  try {
    const newBook = await Book.create({ title, author, year });
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put('/books/:id', async (req, res) => {
  if (badId(req.params.id, res)) return;

  const { title, author, year } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, year },
      { returnDocument: 'after', runValidators: true }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.patch('/books/:id/borrow', async (req, res) => {
  if (badId(req.params.id, res)) return;
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { available: false },
      { returnDocument: 'after' }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.patch('/books/:id/return', async (req, res) => {
  if (badId(req.params.id, res)) return;
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { available: true },
      { returnDocument: 'after' }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/books/:id', async (req, res) => {
  if (badId(req.params.id, res)) return;
  try {
    const removed = await Book.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Book not found' });
    res.json(removed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = app;
