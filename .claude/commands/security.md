# /security — OWASP Security Audit

Доорх кодыг OWASP Top 10 (2021)-ийн дагуу шалгана уу.

## Шалгах зүйлс

### A03: Injection
- MongoDB query-д user input шууд оруулж байна уу?
- `express-mongo-sanitize` ашигласан уу?
- `$where`, `$regex`-г user input-аас үүсгэж байна уу?

### A05: Security Misconfiguration
- CORS `origin: '*'` байна уу? (production-д аюултай)
- Error response-д `err.stack` буцаагдаж байна уу?
- `.env` файл `.gitignore`-д байна уу?
- Rate limiting тохируулсан уу?

### A01: Broken Access Control
- Admin-only action-ууд хамгаалагдсан уу?
- ObjectId-г бусдын мэдээлэл авахад ашиглаж болох уу?

### A02: Cryptographic Failures
- Sensitive мэдээлэл plaintext хадгалагдаж байна уу?
- MongoDB URI кодод hardcode байна уу?

### Dependency Check
- `npm audit` ажиллуулж, critical vulnerability байна уу?
- Хуучин package хувилбар ашиглаж байна уу?

## Хариуны формат
Асуудал бүрд:
- **OWASP категори:** A0X
- **Severity:** Critical / High / Medium / Low
- **Тайлбар:** яагаад аюулгүй байдлын эрсдэл вэ
- **Засах арга:** тодорхой жишээтэй
