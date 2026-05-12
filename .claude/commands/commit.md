# /commit — Conventional Commit Message Generator

Доорх өөрчлөлтүүдэд Conventional Commits стандартаар commit message бич.

## Формат
```
<type>(<scope>): <description>

[body — яагаад, юу өөрчлөгдсөн]

[footer — Co-Authored-By гэх мэт]
```

## Type-үүд
| Type | Хэрэглэх нөхцөл |
|------|----------------|
| `feat` | Шинэ feature нэмэх |
| `fix` | Bug засах |
| `docs` | Зөвхөн документ |
| `test` | Тест нэмэх/засах |
| `refactor` | Код сайжруулах (feature/bug биш) |
| `chore` | Build, config өөрчлөлт |
| `style` | Formatting (логик өөрчлөлтгүй) |

## Scope-үүд (энэ проектод)
`books`, `members`, `loans`, `dashboard`, `models`, `routes`, `frontend`, `tests`, `config`

## Жишээ
```
feat(loans): add overdue status auto-update

Automatically update loan status to 'overdue' when
dueDate has passed. Called on GET /api/loans request.

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Дүрмүүд
- Description нь 72 тэмдэгтээс богино
- Одоогийн цагт бич ("add" биш "added")
- AI ашигласан бол footer-д Co-Authored-By нэм
