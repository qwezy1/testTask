
## Установка

1. Клонируйте репозиторий:

```bash
git clone <repo-url>
cd nest-bookings
```

2. Установите зависимости:

```bash
npm install
```

3. Настройте базу данных PostgreSQL в `.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

4. Выполните миграции Prisma:

```bash
npx prisma migrate dev
```

---

## Запуск

```bash
npm run start:dev
```

Сервер запустится на `http://localhost:3000`.

---

## Эндпоинты

### 1. POST `/api/bookings/reserve`

Создаёт бронирование:

**Body (JSON):**

```json
{
  "event_id": 1,
  "user_id": "user123"
}
```

**Ответы:**

- 200 OK — бронирование успешно  
- 400 — нет свободных мест  
- 404 — событие не найдено  
- 409 — пользователь уже бронировал  

---

### 2. GET `/api/bookings`

Возвращает все бронирования.  

**Опционально:** фильтрация по пользователю через query `user_id`:

```
/api/bookings?user_id=user123
```

---

## Тестирование в Postman

1. Создайте новую коллекцию `Bookings API`.
2. Для POST `/api/bookings/reserve`:
   - Метод: **POST**  
   - URL: `http://localhost:3000/api/bookings/reserve`  
   - Body → raw → JSON:  

```json
{
  "event_id": 1,
  "user_id": "user123"
}
```

3. Для GET `/api/bookings`:
   - Метод: **GET**  
   - URL: `http://localhost:3000/api/bookings`  

4. Для фильтрации по пользователю:
   - GET `http://localhost:3000/api/bookings?user_id=user123`  

---

## Структура проекта

- `src/bookings` — контроллеры, сервисы, DTO  
- `src/prisma` — PrismaService  
- `prisma/schema.prisma` — схема базы данных  
