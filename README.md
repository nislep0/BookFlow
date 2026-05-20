# BookFlow

BookFlow — backend-проєкт з дисципліни «WEB-орієнтовані технології. Backend розробки».

Проєкт  містить адаптивний frontend, REST API, MySQL/Sequelize, JWT-автентифікацію, ролі, логування, завантаження файлів, кешування, тестування, Swagger/OpenAPI документацію та deploy-конфігурацію.

## Основні URL

- Frontend: `http://localhost:3000/`
- API info: `http://localhost:3000/api`
- Health-check: `http://localhost:3000/health`
- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/api-docs.json`

## Встановлення

```bash
npm install
cp .env.example .env
docker compose up --build
docker compose exec app npm run db:sync
docker compose exec app npm run db:seed
docker compose exec app npm start
```

## Основні маршрути

| Метод | Endpoint | Опис |
|---|---|---|
| GET | `/api` | Перевірка API |
| GET | `/health` | Health-check для деплою |
| GET | `/api-docs` | Swagger UI |
| GET | `/api-docs.json` | OpenAPI JSON |
| POST | `/auth/register` | Реєстрація |
| POST | `/auth/login` | Авторизація |
| POST | `/auth/refresh` | Оновлення токена |
| POST | `/auth/logout` | Вихід |
| GET | `/profile` | Захищений профіль |
| GET | `/users` | Admin-only список користувачів |
| GET | `/posts` | Список записів із пагінацією і кешем |
| POST | `/posts` | Створення запису |
| POST | `/upload` | Завантаження одного файлу |
| POST | `/upload/multiple` | Завантаження кількох файлів |
| GET | `/status` | Моніторинг сервера |
| GET | `/cache/stats` | Статистика кешу |

## Swagger-перевірка

```bash
npm run swagger:export
```

Команда створить файл `docs/openapi.json`.

## Тести

```bash
npm test
```

## Перевірка синтаксису

```bash
npm run check
```

## Деплой

Інструкції наведено у файлі `DEPLOY.md`. Проєкт містить:

- `Dockerfile`;
- `docker-compose.yml`;
- `render.yaml`;
- `Procfile`;
- `.env.production.example`;
- `/health` endpoint.
