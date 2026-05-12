# /review — Security & Robustness Review

Доорх кодыг дараах чиглэлээр шалгана уу:

## 1. OWASP Top 10 Шалгалт
- [ ] A01 Broken Access Control — зөвшөөрөлгүй хандалт боломжтой юу?
- [ ] A02 Cryptographic Failures — нууц мэдээлэл (password, key) текстээр хадгалагдаж байна уу?
- [ ] A03 Injection — SQL/MongoDB injection боломжтой юу? Input sanitize хийгдсэн үү?
- [ ] A05 Security Misconfiguration — CORS, rate limiting, error message-д stack trace байна уу?
- [ ] A06 Vulnerable Components — package.json-д мэдэгдэж буй эмзэг хувилбар байна уу?

## 2. Input Validation
- Бүх user input validate хийгдсэн эсэх
- Edge case: хоосон string, null, undefined, маш урт утга
- Тоон утгын хязгаар шалгасан эсэх

## 3. Error Handling
- Try/catch бүх async функцид байна уу?
- Error message-д sensitive мэдээлэл (stack trace, DB schema) байна уу?
- HTTP status code зөв ашигласан уу? (400, 404, 500)

## 4. Business Logic
- Race condition боломжтой юу? (availableCopies шинэчлэх гэх мэт)
- Давхардсан бүртгэл боломжтой юу?
- Хязгааргүй loop, recursion байна уу?

## Хариуны формат
Олдсон асуудал бүрд:
- **Асуудал:** тайлбар
- **Файл/мөр:** хаана байна
- **Зөвлөмж:** яаж засах
