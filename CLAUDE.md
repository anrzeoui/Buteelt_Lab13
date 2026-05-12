# CLAUDE.md — Mini Library System

## Build Commands

```bash
cd partB
npm install          # dependencies суулгах
npm run dev          # development server (nodemon)
npm start            # production server
npm test             # Jest тест
npm run test:watch   # watch mode
npm run lint         # ESLint
```

## Project Conventions

### Code Style
- **Language:** JavaScript (ES2022+), async/await зөвхөн
- **Naming:** camelCase (variables, functions), PascalCase (classes, models)
- **Files:** kebab-case (book-routes.js, member-model.js)
- **Indentation:** 2 spaces
- **Quotes:** single quotes ('') зөвхөн
- **Semicolons:** заавал байх

### API Conventions
- REST: `GET /api/books`, `POST /api/books`, `PUT /api/books/:id`, `DELETE /api/books/:id`
- Response format:
  ```json
  { "success": true, "data": {...} }
  { "success": false, "error": "message" }
  ```
- HTTP status codes зөв ашиглах (200, 201, 400, 404, 500)

### Git Conventions
- Conventional Commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`
- AI ашигласан commit-д: `Co-Authored-By: Claude <noreply@anthropic.com>`
- Branch: `main` (direct commit OK for solo project)

### MongoDB / Mongoose
- Schema-д `timestamps: true` заавал
- `_id` → `id` хувиргах: `toJSON` virtual ашиглах
- Index: хайлт хийх field-үүдэд заавал

## Architecture

```
Client (HTML/CSS/JS)
    ↓ fetch API
Express Router (/api/*)
    ↓
Controller Logic (route handler)
    ↓
Mongoose Model
    ↓
MongoDB Database
```

## No-Go Zones 🚫

- `.env` файлыг commit хийж болохгүй — `.gitignore`-д байх ёстой
- `console.log` production кодод байж болохгүй (debug үед OK)
- `eval()` хэрэглэж болохгүй
- Raw MongoDB query ашиглахаас зайлс — Mongoose methods ашиглах
- `*` import хийж болохгүй (`import * as ...` хориотой)
- Synchronous file I/O (`fs.readFileSync`) ашиглаж болохгүй
- Password, API key-г hardcode хийж болохгүй
- User input-ыг validation хийлгүй DB-д оруулж болохгүй

## Testing Rules

- Unit test: model validation, helper functions
- Integration test: API endpoint бүрт ≥1 тест
- Edge case: хоосон оролт, буруу ID, давхардсан бүртгэл
- Test database тусдаа байх: `MONGODB_URI_TEST` env variable

## Security Checklist

- [ ] Input validation (express-validator)
- [ ] MongoDB injection запобігання (Mongoose автоматаар хийнэ)
- [ ] CORS зөв тохиргоотой
- [ ] Error message-д stack trace харуулахгүй (production)
- [ ] Rate limiting (express-rate-limit)
