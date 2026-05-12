# Mini Library System

Номын сангийн удирдлагын систем — ном, гишүүн, зээлийн бүртгэл.

## Шаардлага

- Node.js 18+
- MongoDB 6+ (local эсвэл Atlas)

## Суулгах

```bash
git clone https://github.com/YOUR_USERNAME/bie-daalt-13
cd bie-daalt-13/partB
npm install
cp .env.example .env
# .env дотор MONGODB_URI тохируул
```

## Ажиллуулах

```bash
npm run dev      # Development (nodemon, auto-restart)
npm start        # Production
```

Браузерт нээ: http://localhost:3000

## Тест

```bash
npm test                  # Бүх тест
npm run test:coverage     # Coverage report
npm run test:watch        # Watch mode
```

## API Endpoints

| Method | Endpoint | Тайлбар |
|--------|----------|---------|
| GET | /api/books | Бүх ном |
| POST | /api/books | Ном нэмэх |
| PUT | /api/books/:id | Ном засах |
| DELETE | /api/books/:id | Ном устгах |
| GET | /api/members | Бүх гишүүн |
| POST | /api/members | Гишүүн нэмэх |
| GET | /api/loans | Бүх зээл |
| POST | /api/loans | Зээлдүүлэх |
| PUT | /api/loans/:id/return | Буцаах |
| GET | /api/dashboard | Статистик |

## Folder бүтэц

```
partB/
├── src/
│   ├── app.js              # Express entry point
│   ├── models/
│   │   ├── book-model.js
│   │   ├── member-model.js
│   │   └── loan-model.js
│   ├── routes/
│   │   ├── book-routes.js
│   │   ├── member-routes.js
│   │   └── loan-routes.js
│   └── public/
│       ├── index.html
│       ├── css/style.css
│       └── js/app.js
├── tests/
│   ├── book.test.js
│   ├── member.test.js
│   └── loan.test.js
├── .env.example
└── package.json
```
