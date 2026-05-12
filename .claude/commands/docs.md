# /docs — Documentation Generator

Доорх кодод JSDoc comment болон README хэсэг үүсгэнэ үү.

## JSDoc формат (JavaScript функц бүрд)

```javascript
/**
 * [Функцийн зорилгыг нэг өгүүлбэрт тайлбарла]
 *
 * @param {Type} paramName - тайлбар
 * @returns {Promise<Type>} - буцаах утга
 * @throws {Error} - ямар нөхцөлд алдаа гарна
 * @example
 * // Хэрхэн ашиглах жишээ
 */
```

## API Endpoint-ийн README формат

```markdown
### METHOD /api/endpoint

Тайлбар

**Request Body:**
| Талбар | Төрөл | Заавал | Тайлбар |
|--------|-------|--------|---------|

**Response (200):**
```json
{ "success": true, "data": {...} }
```

**Алдааны хариу:**
- `400` — validation алдаа
- `404` — олдсонгүй
```

## Mongoose Schema-ийн тайлбар
- Field бүрийн зориулалт
- Validation дүрмүүд
- Index-ийн шалтгаан
- Hook/middleware тайлбар
