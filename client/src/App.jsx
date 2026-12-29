import { useEffect, useState } from 'react';
import { getBooks, addBook, borrowBook, returnBook, deleteBook } from './api';

const empty = { title: '', author: '', year: '' };

export default function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  // Run an action, then reload the list
  const run = async (action) => {
    try {
      if (action) await action();
      setBooks(await getBooks());
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  useEffect(() => {
    run();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const book = { ...form, year: form.year ? Number(form.year) : undefined };
    if (await run(() => addBook(book))) setForm(empty);
  };

  return (
    <main>
      <h1>Library</h1>
      <form onSubmit={submit}>
        <input name="title" aria-label="Title" placeholder="Title" value={form.title} onChange={change} required />
        <input name="author" aria-label="Author" placeholder="Author" value={form.author} onChange={change} required />
        <input name="year" aria-label="Year" placeholder="Year" type="number" value={form.year} onChange={change} />
        <button>Add book</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {books.map((b) => (
          <li key={b._id}>
            <span>
              <strong>{b.title}</strong> by {b.author} {b.year && `(${b.year})`}
            </span>
            <button onClick={() => run(() => (b.available ? borrowBook(b._id) : returnBook(b._id)))}>
              {b.available ? 'Borrow' : 'Return'}
            </button>
            <button onClick={() => run(() => deleteBook(b._id))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
