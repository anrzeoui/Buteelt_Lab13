# Mini Library — Part B: Build

## Шаардлага

- Node.js 18+
- MongoDB 6+ (local эсвэл Atlas)
- npm 9+

## Суулгах

```bash
cd partB
npm install
cp .env.example .env
```

`.env` файлд MongoDB URI тохируул:
```
MONGODB_URI=mongodb://localhost:27017/mini-library
MONGODB_URI_TEST=mongodb://localhost:27017/mini-library-test
PORT=3000
```

## Ажиллуулах

```bash
npm run dev     # Development (nodemon, auto-restart)
npm start       # Production
```

Браузерт нээ: **http://localhost:3000**

## Тест

```bash
npm test                 # Бүх тест (20 тест)
npm run test:coverage    # Coverage report
npm run test:watch       # Watch mode
```

> ⚠️ Тест ажиллуулахын өмнө MongoDB ажиллаж байх ёстой.

## Folder бүтэц

```
partB/
├── src/
│   ├── app.js                    # Express entry point
│   ├── models/
│   │   ├── book-model.js         # Номын Mongoose schema
│   │   ├── member-model.js       # Гишүүний schema
│   │   └── loan-model.js         # Зээлийн schema
│   ├── routes/
│   │   ├── book-routes.js        # GET/POST/PUT/DELETE /api/books
│   │   ├── member-routes.js      # GET/POST/PUT/DELETE /api/members
│   │   ├── loan-routes.js        # POST /api/loans, PUT /api/loans/:id/return
│   │   └── dashboard-routes.js   # GET /api/dashboard
│   └── public/
│       ├── index.html            # SPA — нэг хуудас
│       ├── css/style.css
│       └── js/app.js             # Frontend логик
├── tests/
│   ├── book.test.js              # 10 тест
│   └── loan.test.js              # 10 тест
├── ai-sessions/
│   ├── 01-book-crud.md
│   ├── 02-loan-debug.md
│   └── 03-test-writing.md
├── openapi.yaml                  # OpenAPI 3.0 spec
├── .env.example
└── package.json
```

## Features

| # | Feature | Endpoint |
|---|---------|---------|
| 1 | Номын CRUD | `/api/books` |
| 2 | Гишүүний CRUD | `/api/members` |
| 3 | Зээлдүүлэх / Буцаах | `/api/loans` |
| 4 | Хайлт (ном, гишүүн) | `?search=...` |
| 5 | Dashboard статистик | `/api/dashboard` |

## API Docs

`partB/openapi.yaml` файлыг [editor.swagger.io](https://editor.swagger.io) дээр оруулж харна уу.

## Slash Commands

`.claude/commands/` дотор:

| Команд | Зориулалт |
|--------|----------|
| `/review` | Security + robustness шалгалт |
| `/test` | Edge case-тэй тест үүсгэх |
| `/docs` | JSDoc + README үүсгэх |
| `/commit` | Conventional commit message |
| `/security` | OWASP Top 10 шалгалт |
