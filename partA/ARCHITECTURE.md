# ARCHITECTURE.md — Mini Library System

## System Overview

```mermaid
graph LR
  Browser["🌐 Browser\n(HTML/CSS/JS)"]
  Express["⚙️ Express Server\n(Node.js :3000)"]
  Mongoose["📦 Mongoose ODM"]
  MongoDB[("🗄️ MongoDB")]

  Browser -->|"fetch() REST API"| Express
  Express -->|"Model calls"| Mongoose
  Mongoose -->|"BSON queries"| MongoDB
  MongoDB -->|"Documents"| Mongoose
  Mongoose -->|"JS Objects"| Express
  Express -->|"JSON response"| Browser
```

## Layer Architecture

```mermaid
graph TD
  subgraph Frontend["Frontend (public/)"]
    HTML["index.html\nbooks.html\nmembers.html\nloans.html"]
    CSS["style.css"]
    JS["app.js (fetch API)"]
  end

  subgraph Backend["Backend (src/)"]
    Router["Routes\n/api/books\n/api/members\n/api/loans"]
    Model["Models\nBook\nMember\nLoan"]
  end

  subgraph DB["Database"]
    Mongo[("MongoDB\nCollections")]
  end

  HTML --> JS
  JS -->|HTTP requests| Router
  Router --> Model
  Model --> Mongo
```

## Data Flow — Ном зээлдүүлэх

```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant A as API /api/loans
  participant LM as Loan Model
  participant BM as Book Model
  participant DB as MongoDB

  U->>F: "Зээлдүүлэх" товч дарна
  F->>A: POST /api/loans {bookId, memberId, dueDate}
  A->>BM: Book.findById(bookId)
  BM->>DB: query
  DB-->>BM: Book document
  BM-->>A: book (availableCopies > 0 шалгана)
  A->>LM: Loan.create({...})
  LM->>DB: insert
  A->>BM: book.availableCopies -= 1
  BM->>DB: update
  DB-->>A: updated
  A-->>F: {success: true, data: loan}
  F-->>U: "Амжилттай зээлдүүллээ"
```

## Database Schema

```mermaid
erDiagram
  BOOK {
    ObjectId _id PK
    string title
    string author
    string isbn
    string genre
    int totalCopies
    int availableCopies
    date publishedYear
    date createdAt
    date updatedAt
  }

  MEMBER {
    ObjectId _id PK
    string name
    string email
    string phone
    string membershipId
    date joinDate
    date createdAt
    date updatedAt
  }

  LOAN {
    ObjectId _id PK
    ObjectId bookId FK
    ObjectId memberId FK
    date loanDate
    date dueDate
    date returnDate
    string status
    date createdAt
    date updatedAt
  }

  BOOK ||--o{ LOAN : "зээлдүүлэгдэнэ"
  MEMBER ||--o{ LOAN : "зээлдэнэ"
```

## Module Description

| Module | Файл | Үүрэг |
|--------|------|-------|
| Book Route | `routes/book-routes.js` | Номын CRUD API endpoint |
| Member Route | `routes/member-routes.js` | Гишүүний CRUD API endpoint |
| Loan Route | `routes/loan-routes.js` | Зээлийн удирдлага endpoint |
| Book Model | `models/book-model.js` | Номын MongoDB schema |
| Member Model | `models/member-model.js` | Гишүүний MongoDB schema |
| Loan Model | `models/loan-model.js` | Зээлийн MongoDB schema |
| App | `app.js` | Express setup, middleware |
| Frontend | `public/` | HTML/CSS/JS UI |
