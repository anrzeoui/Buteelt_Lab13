# AI Session 01 — Feature: Book CRUD

**Огноо:** 2025-01-03  
**Зорилго:** Book model, routes хэрэгжүүлэх

---

**Асуулт 1:**
> "Mongoose Book schema үүсгэ. title, author, isbn, genre, publishedYear, totalCopies, availableCopies field-тэй байх. Validation дүрмүүд нэм."

**AI хариу (товч):**
- ISBN-д regex validation: `/^[\d-]{10,17}$/`
- `sparse: true` — ISBN null байж болохыг зөвшөөрнө
- `pre('save')` hook-аар availableCopies автоматаар тохируулах санал болгосон

**Миний review:**
- `publishedYear`-ийн max-д `new Date().getFullYear()` динамик утга ашиглах санал нэмсэн ✓
- AI `findByIdAndRemove` санал болгосон → `findByIdAndDelete` болгож засав (Mongoose 8)

---

**Асуулт 2:**
> "Book routes бич. GET, POST, PUT, DELETE. express-validator ашиглах."

**AI хариу (товч):**
- `handleValidation` middleware тусдаа функцэд гаргах санал — код давхардахаас зайлсхийнэ
- Хайлтанд `$text` query, `$search` ашиглах

**Hallucination анзаарсан:**
AI `express-mongoose-sanitize` package санал болгосон — npm дээр байхгүй. Зөв нэр: `express-mongo-sanitize`. npmjs.com дээр шалгаж засав.

**Зассан:** `npm install express-mongo-sanitize`
