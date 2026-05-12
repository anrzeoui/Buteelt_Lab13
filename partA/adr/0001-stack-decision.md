# ADR-001: Stack Сонголт — Node.js + Express + MongoDB

## Status

Accepted

## Date

2025-01-01

## Context

Mini Library System — номын бүртгэл, гишүүн, зээлийн удирдлагын веб апп хийх шаардлагатай болсон. Энэ нь Бие даалт 11-ийн өргөтгөл бөгөөд 3 үндсэн entity (Book, Member, Loan) бүхий REST API + frontend шаардлагатай.

Сонгох stack-ийн шалгуур:
- Хурдан хөгжүүлэлт (2 долоо хоног)
- JavaScript frontend-тэй нийцэл
- Уян хатан data schema (ном өөр өөр attribute-тэй байж болно)
- AI туслалцааны чанар

## Decision

**Node.js 18 + Express 4 + MongoDB 6 + Mongoose 7** сонгосон.

Frontend: Vanilla HTML/CSS/JavaScript (framework-гүй).

## Rationale

### Node.js + Express сонгосон шалтгаан:
- Frontend JavaScript-тэй нэг хэл → context switching байхгүй
- npm ecosystem: express-validator, mongoose, jest бэлэн
- Async I/O — олон хэрэглэгчийн хүсэлтийг хурдан зохицуулна
- Express router бичих хялбар, boilerplate цөөн

### MongoDB сонгосон шалтгаан:
- Номын мэдээлэл тогтмол бус (зарим ном нэмэлт field-тэй)
- Schema migration хэрэггүй — хөгжүүлэлтийн явцад өөрчлөхөд хялбар
- Mongoose ODM: validation, middleware, virtual fields бэлэн
- JavaScript object → BSON шууд хадгална → JSON serialization хялбар

### Vanilla JS Frontend сонгосон шалтгаан:
- React/Vue build step шаардахгүй → тохиргоо хялбар
- Fetch API + DOM manipulation хангалттай энэ хэмжээний апп-д
- Bundle size тэг → хурдан ачаалагдана

## Consequences

**Эерэг:**
- Нэг хэлээр бүх зүйл бичнэ
- MongoDB Atlas-аар cloud deploy хялбар
- Mongoose schema validation нь input validation-ыг хялбарчилна

**Сөрөг:**
- Type safety байхгүй (TypeScript биш)
- MongoDB transaction SQL-ээс нарийн
- FastAPI шиг автомат Swagger docs байхгүй → OpenAPI гараар бичнэ

## Alternatives Considered

- **Python + FastAPI + PostgreSQL** — type safety болон автомат docs сайн, гэхдээ хоёр хэл (Python + JS) ашиглах шаардлагатай болно
- **Python + Flask + SQLite** — хамгийн хялбар, гэхдээ production-д хязгаарлагдмал

## References

- `partA/STACK-COMPARISON.md` — дэлгэрэнгүй харьцуулалт
- `partA/ai-sessions/plan.md` — AI-тай ярилцсан session
