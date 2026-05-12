# /test — Test Generation

Доорх кодод Testing Pyramid-ийн зарчмаар тест бич.

## Тестийн бүтэц

### Unit Test — тусдаа функц/метод
- Happy path: хэвийн ажиллагаа
- Edge case: хоосон, null, хязгаарын утга
- Error case: буруу оролт

### Integration Test — API endpoint
- Амжилттай хариу (201/200)
- Validation алдаа (400)
- Not found (404)
- Database-тэй харилцаа зөв эсэх

## Шаардлага
- Jest + Supertest ашиглах
- `beforeEach`-д database цэвэрлэх
- Test бүрт тодорхой описание: "юу хийхэд юу болох"
- Assert: status code, body.success, body.data-ын чухал field-үүд

## Edge Case-үүд (заавал)
- Байхгүй ObjectId
- Формат буруу ID (invalid-id)
- Давхардсан unique field
- Бизнесийн дүрэм зөрчих (жишээ: ширхэг 0 байхад зээлдүүлэх)
- Өнгөрсөн огноо оруулах

## Гаргах формат
```javascript
describe('Feature нэр', () => {
  test('нөхцөл — хүлээгдэх үр дүн', async () => {
    // arrange
    // act  
    // assert
  });
});
```
