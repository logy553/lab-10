const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function call(path, method = 'GET', body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export const getBooks = () => call('/books');
export const addBook = (book) => call('/books', 'POST', book);
export const borrowBook = (id) => call(`/books/${id}/borrow`, 'PATCH');
export const returnBook = (id) => call(`/books/${id}/return`, 'PATCH');
export const deleteBook = (id) => call(`/books/${id}`, 'DELETE');
