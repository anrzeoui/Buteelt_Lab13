# AI Planning Session — Хэсэг А

**Огноо:** 2025-01-01  
**Хэрэгсэл:** Claude (claude.ai)  
**Зорилго:** Stack сонголт, архитектур, folder бүтэц тогтоох

---

## Session 1: Stack Харьцуулалт

**Миний асуулт:**
> "Mini library system хийхэд Node.js+Express+MongoDB vs Python+FastAPI+PostgreSQL vs Python+Flask+SQLite-ийн давуу болон сул талуудыг харьцуул. Frontend нь HTML/CSS/JS байна."

**Claude-ийн хариу (товч):**
- FastAPI нь type safety болон Swagger автоматаар үүсгэдэг хамгийн хүчтэй
- Node.js нь frontend JS-тэй нэг хэл болохоор context switching байхгүй
- Flask+SQLite хамгийн хялбар ч production-д хязгаарлагдмал
- MongoDB flexible schema нь library data-д тохиромжтой гэж үзсэн

**Миний шийдвэр:** Node.js + Express + MongoDB — JS нэгдмэл байдал болон MongoDB-ийн уян хатан байдлаас болж.

---

## Session 2: Архитектур Зохиомж

**Миний асуулт:**
> "Mini library system-ийн Express + MongoDB архитектурыг зур. Book, Member, Loan entity бий. Mermaid diagram-аар харуул."

**Claude-ийн хариу (товч):**
- 3 давхарга: Frontend → Express Router → Mongoose → MongoDB
- Loan entity нь Book болон Member-ийн хооронд холбоос болно
- availableCopies field номд шаардлагатай — зээлдүүлэх/буцаахад update хийнэ
- Sequence diagram: зээлдүүлэх үйлдлийг задлан харуулсан

**Ашигтай зөвлөгөө:** "Loan status-ийг `active`, `returned`, `overdue` гэж 3 утгатай болго. Тэгвэл хоцорсон зээлийг шүүхэд хялбар."

---

## Session 3: Folder Бүтэц

**Миний асуулт:**
> "Express + MongoDB project-ийн folder бүтцийг санал болго. Routes, models, public-ийг хэрхэн зохион байгуулах вэ?"

**Claude-ийн хариу (товч):**
```
partB/src/
├── app.js
├── models/
├── routes/
└── public/
```
- Controllers-ийг тусдаа folder болгох санал болгосон ч энэ хэмжээний апп-д routes дотор inline байлгахад хангалттай гэж тохирсон
- `public/` folder-т HTML/CSS/JS хамт байлгах нь Express static файл serve хийхэд хялбар

**Hallucination анзаарсан:** Claude `express-mongoose-sanitize` package санал болгосон — энэ package npm-д **байхгүй**. Зөв package нь `express-mongo-sanitize`. Шалгаж зассан.

---

## Session 4: CLAUDE.md Үүсгэх

**Миний асуулт:**
> "CLAUDE.md файл үүсгэхэд юу оруулах ёстой вэ? Энэ project-ийн no-go zones юу байх вэ?"

**Claude-ийн хариу (товч):**
- Build commands, test commands заавал
- Code conventions: naming, formatting
- No-go zones: .env commit, eval(), hardcoded credentials
- Security checklist нэмэх санал болгосон

**Ашигтай байсан:** Security checklist-ийн санал маш хэрэгтэй байсан. Input validation, CORS, rate limiting-ийг эхнээс нь тооцолж CLAUDE.md-д оруулсан.
