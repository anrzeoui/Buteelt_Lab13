const request = require('supertest');
const mongoose = require('mongoose');
const { app, connectDB } = require('../src/app');
const Book = require('../src/models/book-model');

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.MONGODB_URI_TEST = 'mongodb://localhost:27017/mini-library-test';
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

beforeEach(async () => {
  await Book.deleteMany({});
});

describe('Book API', () => {
  // 1. Ном нэмэх — амжилттай
  test('POST /api/books — ном амжилттай нэмнэ', async () => {
    const res = await request(app)
      .post('/api/books')
      .send({ title: 'Жавхлант эрин', author: 'Б. Ринчен', totalCopies: 3 });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Жавхлант эрин');
    expect(res.body.data.availableCopies).toBe(3);
  });

  // 2. Ном нэмэх — нэр дутуу
  test('POST /api/books — нэр байхгүй бол 400', async () => {
    const res = await request(app)
      .post('/api/books')
      .send({ author: 'Зохиогч' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  // 3. Бүх ном авах
  test('GET /api/books — бүх номыг буцаана', async () => {
    await Book.create([
      { title: 'Ном 1', author: 'Зохиогч 1', totalCopies: 1 },
      { title: 'Ном 2', author: 'Зохиогч 2', totalCopies: 2 },
    ]);

    const res = await request(app).get('/api/books');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(2);
  });

  // 4. Ном олдсонгүй — 404
  test('GET /api/books/:id — байхгүй ID-д 404', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/api/books/${fakeId}`);
    expect(res.status).toBe(404);
  });

  // 5. Буруу ID формат
  test('GET /api/books/:id — буруу ID-д 400', async () => {
    const res = await request(app).get('/api/books/invalid-id');
    expect(res.status).toBe(400);
  });

  // 6. Ном засах
  test('PUT /api/books/:id — номыг амжилттай засна', async () => {
    const book = await Book.create({ title: 'Анхны нэр', author: 'Зохиогч', totalCopies: 1 });

    const res = await request(app)
      .put(`/api/books/${book._id}`)
      .send({ title: 'Шинэ нэр', author: 'Зохиогч', totalCopies: 2 });

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Шинэ нэр');
  });

  // 7. Ном устгах — боломжтой
  test('DELETE /api/books/:id — номыг устгана', async () => {
    const book = await Book.create({ title: 'Устгах ном', author: 'Зохиогч', totalCopies: 1 });

    const res = await request(app).delete(`/api/books/${book._id}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // 8. availableCopies автоматаар тохируулагдах
  test('POST /api/books — availableCopies автоматаар totalCopies-тай тэнцүү болно', async () => {
    const res = await request(app)
      .post('/api/books')
      .send({ title: 'Тест ном', author: 'Зохиогч', totalCopies: 5 });

    expect(res.body.data.availableCopies).toBe(5);
  });

  // 9. ISBN давхардсан тохиолдол
  test('POST /api/books — давхардсан ISBN бол 400', async () => {
    await Book.create({ title: 'Ном 1', author: 'Зохиогч', isbn: '978-99929-0-01-1', totalCopies: 1 });

    const res = await request(app)
      .post('/api/books')
      .send({ title: 'Ном 2', author: 'Зохиогч', isbn: '978-99929-0-01-1', totalCopies: 1 });

    expect(res.status).toBe(400);
  });

  // 10. Ширхэг 0 оруулах
  test('POST /api/books — ширхэг 0 бол 400', async () => {
    const res = await request(app)
      .post('/api/books')
      .send({ title: 'Тест', author: 'Зохиогч', totalCopies: 0 });

    expect(res.status).toBe(400);
  });
});
