# 📚 Mini Library System — Бие даалт 13

> F.CSM311 Программ хангамжийн бүтээлт | AI-Assisted Software Construction

Номын сан удирдлагын систем — ном, гишүүн, зээлийн бүртгэл хийх веб апп.

## Stack

- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose ODM)
- **Frontend:** HTML/CSS/Vanilla JS
- **Testing:** Jest + Supertest
- **API Docs:** OpenAPI 3.0

## Features

1. 📖 Номын бүртгэл (CRUD) — нэмэх, харах, засах, устгах
2. 👤 Гишүүний бүртгэл (CRUD)
3. 📋 Зээлийн удирдлага — ном зээлдүүлэх, буцаах
4. 🔍 Хайлт — ном, гишүүнийг нэрээр хайх
5. 📊 Dashboard — статистик, хоцорсон зээл

## Build & Run

```bash
cd partB
npm install
cp .env.example .env   # MONGODB_URI тохируул
npm run dev            # localhost:3000
```

## Test

```bash
npm test               # бүх тест
npm run test:coverage  # coverage report
```

## Structure

```
partB/src/
├── routes/     # Express router-ууд
├── models/     # Mongoose schema-нууд
├── public/     # HTML/CSS/JS frontend
└── app.js      # Express app
```
## Old repo screenchot
<img width="894" height="288" alt="Screenshot 2026-05-12 111835" src="https://github.com/user-attachments/assets/f22fb7cf-cd56-402f-b593-20a72f9756d0" />
