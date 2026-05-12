# AI Usage Report — Mini Library System

**Бие даалт 13 | F.CSM311 | Хэсэг В**

---

## 1. Юуг AI хийсэн, юуг өөрөө хийсэн?

### AI хийсэн зүйлс

**Хэсэг А (Төлөвлөлт):**
- Stack харьцуулалтын хүснэгтийг үндсэн бүтцийг AI санал болгосон. Гурван stack-ийн давуу, сул талуудыг жагсааж өгсөн ч эцсийн шийдвэрийг би өөрөө гаргасан.
- Mermaid диаграмын синтаксийг AI зааж өгсөн — ER диаграм, sequence диаграмын код.
- ADR-001-ийн форматыг AI санал болгосон. Агуулгыг хамтран бичсэн.
- CLAUDE.md-ийн бүтцийг AI зааварчилсан, no-go zones жишээ өгсөн.

**Хэсэг Б (Хэрэгжилт):**
- Mongoose schema-нуудын validation дүрмүүдийг (maxlength, match, min/max) AI санал болгосон.
- Express route handler-уудын үндсэн бүтцийг AI үүсгэсэн, би review хийж, error handling нэмсэн.
- `express-validator`-ийн ашиглалтын жишээ AI зааж өгсөн.
- Unit тестийн жишээ кодыг AI бичсэн, би edge case-үүдийг нэмсэн.
- OpenAPI 3.0 spec-ийн YAML бүтцийг AI дагуулж бичсэн.

### Өөрөө хийсэн зүйлс

- **Бизнесийн логик шийдвэрүүд:** availableCopies хасах/нэмэх үйлдлийг `Promise.all`-аар хийх нь race condition бууруулна гэж өөрөө бодсон.
- **Зээл буцаах үед гишүүн идэвхтэй зээлтэй байгааг шалгах** — энэ логикийг AI анх оруулаагүй, өөрөө нэмсэн.
- **Frontend-ийн debounce хайлт** — `searchBooks()`, `searchMembers()` функцид 400ms delay нэмсэн нь AI санал болгоогүй.
- **Bug засалт:** loan model-д дуусах огноо зээлийн огноогоос өмнө байж болохгүй гэх шалгалтыг тест бичихдээ олж нэмсэн.
- **Git workflow бүхэлдээ** — commit-уудыг өөрөө бичсэн.
- **Тестийн assert-ийн мэдэгдэл** — `expect(updatedBook.availableCopies).toBe(1)` гэх мэт зөв тоог тооцож би шийдсэн.

---

## 2. Hallucination 2+ жишээ

### Hallucination #1: Байхгүй npm package

**Нөхцөл:** Stack сонголтын session-д AI-аас MongoDB injection хамгааллын package асуухад:

**AI санал болгосон:**
```
npm install express-mongoose-sanitize
```

**Асуудал:** `express-mongoose-sanitize` гэдэг package **npm дээр огт байхгүй**. npm registry дээр шалгахад 404 алдаа өгсөн.

**Яаж олсон:** `npm install express-mongoose-sanitize` ажиллуулахад `npm error 404 Not Found` алдаа гарсан. npm search хийж зөв package нэрийг олсон.

**Зөв package:** `express-mongo-sanitize` (зөвхөн `mongoose` гэдэг үг байхгүй)

**Сургамж:** AI-аас package нэр авахдаа заавал `npm search` эсвэл npmjs.com дээр нягтлах хэрэгтэй.

---

### Hallucination #2: Буруу Mongoose метод

**Нөхцөл:** Ном устгахын өмнө идэвхтэй зээл байгааг шалгах кодыг AI-аас хүсэхэд:

**AI санал болгосон:**
```javascript
await Book.findByIdAndRemove(req.params.id);
```

**Асуудал:** `findByIdAndRemove` нь Mongoose 7-д **deprecated** болсон. Mongoose 8-д огт ажилладаггүй, `TypeError` өгнө.

**Яаж олсон:** Кодыг ажиллуулахад runtime error гарсан. Mongoose 8-ийн docs шалгахад зөвхөн `findByIdAndDelete` ашиглах ёстой гэж бичсэн байсан.

**Зассан код:**
```javascript
await book.deleteOne(); // эсвэл findByIdAndDelete
```

**Сургамж:** AI нь хуучин хувилбарын API санал болгож болно. Ашиглаж буй library-ийн хувилбарт тохирсон docs-ийг нягтлах шаардлагатай.

---

## 3. Security/License анхаарал

### Security жишээ: Error response-д stack trace

**Нөхцөл:** AI эхэндээ энгийн error handler санал болгосон:

```javascript
// AI-ийн анхны санал
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});
```

**Аюул:** `err.stack` нь server-ийн файл зам, кодын мөр гэх мэт дотоод мэдээллийг клиентэд задруулна. Энэ нь OWASP A05 (Security Misconfiguration)-ийн жишээ.

**Яаж олсон:** CLAUDE.md-ийн no-go zones хэсгийг бичихдээ OWASP дагуу шалгаж, stack trace буцаах нь аюулгүй байдлын эрсдэл гэдгийг тодорхойлсон.

**Зассан:**
```javascript
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Серверийн алдаа' : err.message,
  });
});
```

Production-д stack trace нуугдана, development-д харагдана.

---

## 4. AI-аар хурдан хийсэн зүйлс

**Хамгийн их ашиг:** Mongoose schema validation дүрмүүд.

Хэрэв би өөрөө бичсэн бол regex pattern, maxlength, enum утгуудыг docs-оос хайж нэг нэгээр нэмэх байлаа. AI нэг prompt-аар бүрэн validation бүхий schema үүсгэж өгсөн:
```javascript
match: [/^\S+@\S+\.\S+$/, 'И-мэйл формат буруу'],
min: [1000, 'Хэвлэгдсэн он буруу'],
```
Ойролцоогоор 2-3 цагийн ажлыг 20 минутад хийж дуусгав.

**Бусад хурдан зүйлс:**
- OpenAPI 3.0 YAML бүтэц — format маш нарийн, AI-гүй бол маш удаан бичнэ
- Mermaid диаграм синтакс — хэд хэдэн диаграм хэлбэрийг хурдан туршиж болсон

---

## 5. AI-аар удаан хийсэн зүйлс

**Хамгийн их бэрхшээл:** Business logic-ийн нарийн хэсгүүдийг AI-д тайлбарлах.

`Promise.all`-аар loan үүсгэх ба availableCopies хасах үйлдлийг зэрэг хийх хэрэгтэй байсан. AI эхний хувилбарт дараалсан await ашигласан:
```javascript
// AI-ийн анхны санал (буруу)
const loan = await Loan.create({...});
await Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } });
```
Энэ нь хооронд алдаа гарвал inconsistent state үүсгэж болно. Зэрэг хийх хэрэгтэй гэдгийг AI-д тайлбарлаж, зөв хувилбар гаргуулахад хэд хэдэн prompt шаардсан.

**Бусад бэрхшээлүүд:**
- Test-ийн `beforeAll`/`afterAll` hook-ийг зөв тохируулах — AI хэд хэдэн буруу хувилбар санал болгосон
- MongoDB text index-ийн хайлт ажиллахгүй байсан — `$text` query-г index-тэй хамтад нь тохируулах тайлбар хэд хэдэн солилцоо шаардсан

---

## 6. Skill Atrophy Эрсдэл — Яаж зохицуулсан

AI-аар хийлгэсэн код бүрийг **мөр бүрийг уншиж ойлгосон** гэдгийг хянаж байлаа. Дараах аргуудыг ашигласан:

**"AI-гүй" цаг:** Тест бичих үед AI хаасан. Жишээлбэл, `loan.test.js`-ийн 15-20-р тестүүдийг өөрөө бичсэн. Ингэснээр supertest, Jest-ийн ашиглалтыг жинхэнэ ойлгосон.

**Кодыг тайлбарлах дасгал:** Хэсэг бүрийг дуусгасны дараа кодоо ангидаа тайлбарлаж чадах эсэхийг шалгасан. Mongoose-ийн `pre('save')` hook яаж ажилладгийг тайлбарлаж чадсан.

**Хэцүү хэсгийг өөрөө засах:** Hallucination болон bug-уудыг AI-д засуулахгүйгээр docs шалгаж өөрөө засах хичээлсэн.

**Дүгнэлт:** Skill atrophy бодит эрсдэл. "AI бичих → copy paste" pattern-аас зайлсхийж, "AI санал болгох → ойлгох → шалгах → нэгтгэх" workflow баримталсан.

---

*Нийт үг: ~1600*
