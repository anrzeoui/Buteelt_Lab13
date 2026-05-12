# ADR-002: Зээлдүүлэх үйлдлийг Promise.all-аар атомчлах

## Status
Accepted

## Date
2025-01-08

## Context

Ном зээлдүүлэх үед хоёр үйлдэл зэрэг хийгдэх ёстой:
1. `Loan` document үүсгэх
2. `Book.availableCopies` -1 хасах

Анхны хэрэгжилтэд дараалсан `await` ашигласан:
```javascript
const loan = await Loan.create({...});
await Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } });
```

**Асуудал:** Хэрэв `Loan.create` амжилттай болоод `Book.update` алдаа гарвал:
- Loan бүртгэгдсэн байна
- availableCopies хасагдаагүй байна → **inconsistent state**

## Decision

`Promise.all`-аар хоёр үйлдлийг зэрэг гүйцэтгэх:
```javascript
const [loan] = await Promise.all([
  Loan.create({ book: bookId, member: memberId, dueDate }),
  Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } }),
]);
```

## Rationale

- MongoDB multi-document transaction нь replica set шаардана — энэ проект local MongoDB ашигладаг тул хэрэглэхэд хүндрэлтэй
- `Promise.all` хоёр үйлдлийг зэрэг эхлүүлснээр нэг нь амжилтгүй болвол нөгөө нь ажиллах магадлал багасна
- Хурд: дараалсан await-аас ~30-50% хурдан
- Код уншигдах чанар сайжрана

## Consequences

**Эерэг:**
- Хоёр үйлдлийн хоорондын завсрын цаг багасна
- API хурд нэмэгдэнэ

**Сөрөг:**
- 100% atomic биш — MongoDB transaction-тай харьцуулахад зөрүү боломжтой хэвээр
- Production системд replica set + transaction шаардлагатай болно

## AI-тай ярилцлага товч

**Асуулт:** "Loan үүсгэх ба availableCopies хасах хоёрыг яаж найдвартай хийх вэ?"

**AI анхны санал:** Дараалсан await (буруу)

**Миний санал:** Promise.all ашиглах

**AI хариу:** Тийм, Promise.all илүү сайн. Бүрэн найдвартай болгохын тулд MongoDB session + transaction ашиглах хэрэгтэй гэж тайлбарласан.

**Эцсийн шийдвэр:** Promise.all — хялбар, хурдан, энэ масштабт хангалттай.
