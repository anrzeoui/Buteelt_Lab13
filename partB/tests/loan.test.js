const request = require('supertest');
const mongoose = require('mongoose');
const { app, connectDB } = require('../src/app');
const Member = require('../src/models/member-model');
const Book = require('../src/models/book-model');
const Loan = require('../src/models/loan-model');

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
  await Member.deleteMany({});
  await Book.deleteMany({});
  await Loan.deleteMany({});
});

describe('Member API', () => {
  // 11. Гишүүн нэмэх
  test('POST /api/members — гишүүн амжилттай нэмнэ', async () => {
    const res = await request(app)
      .post('/api/members')
      .send({ name: 'Болд Баатар', email: 'bold@test.mn' });

    expect(res.status).toBe(201);
    expect(res.body.data.membershipId).toMatch(/^LIB-/);
  });

  // 12. Давхардсан и-мэйл
  test('POST /api/members — давхардсан и-мэйл бол 400', async () => {
    await Member.create({ name: 'Ган', email: 'test@test.mn' });

    const res = await request(app)
      .post('/api/members')
      .send({ name: 'Дулам', email: 'test@test.mn' });

    expect(res.status).toBe(400);
  });

  // 13. И-мэйл формат буруу
  test('POST /api/members — и-мэйл формат буруу бол 400', async () => {
    const res = await request(app)
      .post('/api/members')
      .send({ name: 'Тест', email: 'not-an-email' });

    expect(res.status).toBe(400);
  });

  // 14. Бүх гишүүд авах
  test('GET /api/members — бүх гишүүдийг буцаана', async () => {
    await Member.create([
      { name: 'Ган', email: 'gan@test.mn' },
      { name: 'Дулам', email: 'dulam@test.mn' },
    ]);

    const res = await request(app).get('/api/members');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(2);
  });
});

describe('Loan API', () => {
  let book, member;

  beforeEach(async () => {
    book = await Book.create({ title: 'Тест ном', author: 'Зохиогч', totalCopies: 2 });
    member = await Member.create({ name: 'Тест гишүүн', email: 'test@test.mn' });
  });

  const futureDue = () => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString();
  };

  // 15. Ном зээлдүүлэх
  test('POST /api/loans — ном амжилттай зээлдүүлнэ', async () => {
    const res = await request(app)
      .post('/api/loans')
      .send({ book: book._id, member: member._id, dueDate: futureDue() });

    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe('active');

    // Номын ширхэг хасагдсан эсэх
    const updatedBook = await Book.findById(book._id);
    expect(updatedBook.availableCopies).toBe(1);
  });

  // 16. Боломжит ширхэг байхгүй тохиолдол
  test('POST /api/loans — боломжит ширхэг 0 бол 400', async () => {
    await Book.findByIdAndUpdate(book._id, { availableCopies: 0 });

    const res = await request(app)
      .post('/api/loans')
      .send({ book: book._id, member: member._id, dueDate: futureDue() });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain('Боломжит хувь байхгүй');
  });

  // 17. Өнгөрсөн огноо оруулах
  test('POST /api/loans — өнгөрсөн dueDate бол 400', async () => {
    const pastDate = new Date('2020-01-01').toISOString();

    const res = await request(app)
      .post('/api/loans')
      .send({ book: book._id, member: member._id, dueDate: pastDate });

    expect(res.status).toBe(400);
  });

  // 18. Ном буцаах
  test('PUT /api/loans/:id/return — ном амжилттай буцаана', async () => {
    const loanRes = await request(app)
      .post('/api/loans')
      .send({ book: book._id, member: member._id, dueDate: futureDue() });

    const loanId = loanRes.body.data._id;
    const res = await request(app).put(`/api/loans/${loanId}/return`);

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('returned');

    // Номын ширхэг буцаасан эсэх
    const updatedBook = await Book.findById(book._id);
    expect(updatedBook.availableCopies).toBe(2);
  });

  // 19. Аль хэдийн буцаасан зээл дахин буцаах
  test('PUT /api/loans/:id/return — аль буцаасан зээлд 400', async () => {
    const loan = await Loan.create({
      book: book._id, member: member._id,
      dueDate: futureDue(), status: 'returned', returnDate: new Date(),
    });

    const res = await request(app).put(`/api/loans/${loan._id}/return`);
    expect(res.status).toBe(400);
  });

  // 20. Dashboard статистик
  test('GET /api/dashboard — статистик зөв буцаана', async () => {
    const res = await request(app).get('/api/dashboard');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('totalBooks');
    expect(res.body.data).toHaveProperty('totalMembers');
    expect(res.body.data).toHaveProperty('activeLoans');
    expect(res.body.data).toHaveProperty('overdueLoans');
  });
});
