const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
  const res = await request(app).get('/api/health');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

test('POST /books without a title returns 400', async () => {
  const res = await request(app).post('/books').send({ author: 'Someone' });
  expect(res.statusCode).toBe(400);
});

test('GET /books/:id with a bad id returns 400', async () => {
  const res = await request(app).get('/books/not-an-id');
  expect(res.statusCode).toBe(400);
});
