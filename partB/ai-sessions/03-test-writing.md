# AI Session 03 — Test Writing

**Огноо:** 2025-01-09  
**Зорилго:** Unit болон integration тест бичих

---

**Асуулт 1:**
> "Jest + Supertest-ээр Express API тест яаж бичих вэ? beforeAll, afterAll яаж тохируулах вэ?"

**AI хариу (товч):**
```javascript
beforeAll(async () => {
  await connectDB(); // test DB-д холбогдох
});
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});
```
- `NODE_ENV=test` тохируулж тест DB ашиглах
- `--forceExit` flag Jest-т нэм — холболт таслагдахгүй үлдэх асуудлыг шийдэнэ

**AI алдаа анзаарсан:**
AI анх `afterEach`-д `dropDatabase` санал болгосон — хэт удаан. `beforeEach`-д зөвхөн `deleteMany` хангалттай.

---

**Асуулт 2:**
> "Loan-ийн edge case тестүүд юу байх вэ?"

**AI санал болгосон edge case-үүд:**
- availableCopies = 0 байхад зээлдүүлэх → 400
- Өнгөрсөн dueDate → 400
- Аль буцаасан зээлийг дахин буцаах → 400
- Байхгүй ObjectId → 404
- Буруу формат ID → 400

**Өөрөө нэмсэн:**
- `returnDate` field буцаах үед тохируулагдсан эсэх
- availableCopies буцааны дараа нэмэгдсэн эсэх

**Үр дүн:** 20 тест, бүгд pass.
