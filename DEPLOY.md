# Деплой BookFlow API

Проєкт підготовлений до запуску локально, у Docker, на Render/Railway або VPS.

## 1. Production-змінні середовища

Створи production-змінні за прикладом `.env.production.example`:

- `NODE_ENV=production`
- `PORT=3000`
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- `JWT_SECRET`, `JWT_REFRESH_SECRET`
- `CORS_ORIGIN`
- `CACHE_TTL_SECONDS`

Перед деплоєм можна перевірити змінні:

```bash
npm run deploy:check
```

## 2. Запуск локально

```bash
npm install
cp .env.example .env
npm run db:sync
npm run db:seed
npm start
```

Після запуску:

- API: `http://localhost:3000/api`
- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/api-docs.json`
- Health-check: `http://localhost:3000/health`

## 3. Запуск через Docker

```bash
docker compose up --build
```

Контейнери:

- `bookflow_api` — Node.js/Express API
- `bookflow_mysql` — MySQL 8
- `bookflow_redis` — Redis cache

## 4. Деплой через Render/Railway

1. Завантажити репозиторій на GitHub.
2. Створити новий Web Service.
3. Підключити репозиторій.
4. Вказати build command: `npm install && npm run swagger:export`.
5. Вказати start command: `npm start`.
6. Додати production-змінні середовища.
7. Вказати health-check path: `/health`.
8. Після запуску перевірити `/api`, `/api-docs`, `/api-docs.json`.

## 5. Перевірка Swagger UI

1. Відкрити `/api-docs`.
2. Виконати `POST /auth/register`.
3. Виконати `POST /auth/login`.
4. Скопіювати `accessToken`.
5. Натиснути `Authorize` і вставити токен у форматі `Bearer <token>`.
6. Перевірити захищені маршрути: `/profile`, `/posts`, `/upload`, `/status`.

## 6. Підсумковий склад API

BookFlow API містить:

- REST API на Node.js + Express;
- MySQL + Sequelize;
- CRUD для користувачів і записів;
- JWT-автентифікацію;
- ролі `user` і `admin`;
- Swagger/OpenAPI документацію;
- завантаження файлів;
- кешування;
- логування;
- моніторинг;
- автоматизовані тести;
- Docker і production/deploy-файли.
