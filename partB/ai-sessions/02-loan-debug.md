# AI Session 02 — Debug: Loan availableCopies Race Condition

**Огноо:** 2025-01-06  
**Зорилго:** Зээлдүүлэх үйлдлийн найдвартай байдлыг сайжруулах

---

**Нөхцөл байдал:**
Loan POST endpoint-д анх дараалсан await ашигласан байсан:
```javascript
const loan = await Loan.create({...});
await Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } });
```
Хоёрдох await-ийн үед алдаа гарвал inconsistent state үүсэх боломжтой гэдгийг анзаарсан.

---

**Асуулт:**
> "Loan үүсгэх ба availableCopies хасах хоёр үйлдлийг яаж найдвартай хийх вэ? MongoDB transaction ашиглах уу?"

**AI хариу (товч):**
- MongoDB transaction бол хамгийн найдвартай — гэхдээ replica set шаардана
- Local development-д `Promise.all` практик хувилбар
- Production-д `mongoose.startSession()` + `session.withTransaction()` ашиглах санал

**Миний шийдвэр:**
`Promise.all` сонгосон — local MongoDB, энэ масштабт хангалттай:
```javascript
const [loan] = await Promise.all([
  Loan.create({ book: bookId, member: memberId, dueDate }),
  Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } }),
]);
```

**Үр дүн:** ADR-002-д энэ шийдвэрийг баримтжуулсан.
