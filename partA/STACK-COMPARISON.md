# STACK-COMPARISON.md — 3 Stack Харьцуулалт

## Харьцуулсан Stack-ууд

### Stack 1: Node.js + Express + MongoDB ✅ (Сонгосон)
### Stack 2: Python + FastAPI + PostgreSQL
### Stack 3: Python + Flask + SQLite

---

## Харьцуулалтын хүснэгт

| Шалгуур | Node + Express + MongoDB | Python + FastAPI + PostgreSQL | Python + Flask + SQLite |
|---------|--------------------------|-------------------------------|------------------------|
| **Хялбар байдал** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Хурд** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **JSON нийцэл** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Schema уян хатан** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐ |
| **Автомат API docs** | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| **Production ready** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| **Суралцах хялбар** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## Stack 1: Node.js + Express + MongoDB

**Давуу тал:**
- JavaScript нэг хэлээр frontend + backend хийнэ
- MongoDB-ийн JSON-like document нь ном, гишүүн зэрэг flexible data-д тохиромжтой
- npm ecosystem маш том (express-validator, mongoose, jest гэх мэт)
- Async/await-аар I/O-intensive app сайн ажилладаг

**Сул тал:**
- Callback hell-ийн эрсдэл (async зөв ашиглахгүй бол)
- MongoDB transaction харьцангуй хүндрэлтэй
- Type safety байхгүй (TypeScript ашиглахгүй бол)

---

## Stack 2: Python + FastAPI + PostgreSQL

**Давуу тал:**
- OpenAPI docs автоматаар үүснэ (Swagger UI)
- Type hints + Pydantic validation маш хүчтэй
- PostgreSQL ACID transaction — санхүүгийн апп-д хамгийн найдвартай
- Async support сайн (Python 3.10+)

**Сул тал:**
- Frontend JavaScript, backend Python — хоёр хэл зэрэг ашиглана
- PostgreSQL setup харьцангуй хүндрэлтэй
- Pydantic schema бичих нэмэлт ажил

---

## Stack 3: Python + Flask + SQLite

**Давуу тал:**
- Хамгийн хялбар setup — суулгах зүйл хамгийн цөөн
- SQLite файл дээр ажилладаг — тусдаа DB server хэрэггүй
- Flask маш уян хатан, жижиг апп-д тохиромжтой
- Суралцагчдад хялбар

**Сул тал:**
- SQLite concurrent write дэмжихгүй — олон хэрэглэгч бол асуудалтай
- Flask async дэмжлэг сул
- Production-д ашиглахад хязгаарлагдмал

---

## Шийдвэр: Node.js + Express + MongoDB

### Шалтгаан:

1. **JavaScript нэгдмэл байдал** — Frontend (HTML/JS) болон backend нэг хэлээр бичнэ. Контекст солилт байхгүй.

2. **MongoDB + Library data нийцэл** — Номын мэдээлэл (жанр, зохиогч, олон хувь) flexible schema-д илүү сайн тохирно. Хатуу SQL schema шаардахгүй.

3. **Mongoose ODM** — Schema validation, middleware, virtual fields — код цэвэр болно.

4. **Хурдан хөгжүүлэлт** — Express route бичих хялбар. Бие даалтын хугацаанд бүтэн систем дуусгаж чадна.

5. **AI туслалцаа** — Claude болон Copilot Node.js/Express-ийн кодыг хамгийн сайн үүсгэнэ.

---

## AI-тай харьцуулсан session товч

**Асуулт:** "Mini library system хийхэд Node+Express+MongoDB vs Python+FastAPI+PostgreSQL vs Python+Flask+SQLite-ийг харьцуул"

**Claude-ийн хариу:** FastAPI нь type safety болон автомат docs-ийн хувьд хамгийн хүчтэй, гэхдээ энэ проектод MongoDB-ийн уян хатан schema болон JS нэгдмэл байдал илүү ач тустай гэж үзсэн.

**Шийдвэр:** Node.js + Express + MongoDB сонгосон.

*(Дэлгэрэнгүй: `partA/ai-sessions/plan.md`)*
