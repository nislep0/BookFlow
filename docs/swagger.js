const swaggerJsdoc = require('swagger-jsdoc');

const definition = {
  openapi: '3.0.0',
  info: {
    title: 'BookFlow REST API',
    version: '6.0.0',
    description: 'Підсумкова OpenAPI/Swagger-документація REST API бібліотечної системи BookFlow. Проєкт об’єднує Node.js, Express, MySQL, Sequelize, JWT, ролі, файлове завантаження, кешування, моніторинг, тестування і production/deploy-конфігурацію.',
    contact: {
      name: 'BookFlow project',
      url: 'https://github.com/example/bookflow-api'
    }
  },
  servers: [
    { url: 'http://localhost:3000', description: 'Local development server' },
    { url: 'https://bookflow-api.onrender.com', description: 'Production example URL' }
  ],
  tags: [
    { name: 'System', description: 'Службові маршрути, health-check і документація' },
    { name: 'Auth', description: 'Реєстрація, авторизація, refresh token, logout і відновлення доступу' },
    { name: 'Profile', description: 'Захищені дії поточного користувача' },
    { name: 'Users', description: 'Адміністрування користувачів' },
    { name: 'Posts', description: 'CRUD записів/відгуків BookFlow у MySQL' },
    { name: 'Students', description: 'Маршрути з частини 2 лабораторної №1' },
    { name: 'Files', description: 'Завантаження та перегляд файлів' },
    { name: 'Cache', description: 'Керування кешем' },
    { name: 'Monitoring', description: 'Моніторинг стану сервера' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Введіть access token у форматі: Bearer <token>'
      }
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Помилка валідації' },
          errors: { type: 'array', items: { type: 'object' } }
        }
      },
      ApiInfoResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'BookFlow API працює' },
          database: { type: 'string', example: 'MySQL + Sequelize' },
          swagger: { type: 'string', example: '/api-docs' },
          openapiJson: { type: 'string', example: '/api-docs.json' },
          version: { type: 'string', example: '6.0.0' }
        }
      },
      RegisterRequest: {
        type: 'object',
        required: ['name', 'email', 'password', 'confirmPassword'],
        properties: {
          name: { type: 'string', minLength: 2, example: 'Ivan Petrenko' },
          email: { type: 'string', format: 'email', example: 'ivan@example.com' },
          password: { type: 'string', minLength: 6, example: 'Password123!' },
          confirmPassword: { type: 'string', example: 'Password123!' },
          role: { type: 'string', enum: ['user', 'admin'], example: 'user' }
        }
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'ivan@example.com' },
          password: { type: 'string', example: 'Password123!' }
        }
      },
      TokenResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Авторизація успішна' },
          accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          refreshToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          user: { $ref: '#/components/schemas/User' }
        }
      },
      RefreshRequest: {
        type: 'object',
        required: ['refreshToken'],
        properties: { refreshToken: { type: 'string', example: 'refresh.jwt.token' } }
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Ivan Petrenko' },
          email: { type: 'string', format: 'email', example: 'ivan@example.com' },
          role: { type: 'string', enum: ['user', 'admin'], example: 'user' },
          emailVerified: { type: 'boolean', example: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' }
        }
      },
      UpdateProfileRequest: {
        type: 'object',
        properties: {
          name: { type: 'string', example: 'Ivan Updated' },
          email: { type: 'string', format: 'email', example: 'ivan.updated@example.com' }
        }
      },
      ChangePasswordRequest: {
        type: 'object',
        required: ['oldPassword', 'newPassword', 'confirmPassword'],
        properties: {
          oldPassword: { type: 'string', example: 'Password123!' },
          newPassword: { type: 'string', example: 'NewPassword123!' },
          confirmPassword: { type: 'string', example: 'NewPassword123!' }
        }
      },
      Post: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          title: { type: 'string', example: 'Відгук про книгу' },
          content: { type: 'string', example: 'Корисна книга з практичними прикладами.' },
          type: { type: 'string', example: 'review' },
          userId: { type: 'integer', example: 1 },
          user: { $ref: '#/components/schemas/User' },
          createdAt: { type: 'string', format: 'date-time' }
        }
      },
      PostRequest: {
        type: 'object',
        required: ['title', 'content'],
        properties: {
          title: { type: 'string', minLength: 3, example: 'Новий відгук про книгу' },
          content: { type: 'string', minLength: 10, example: 'Книга має корисний практичний зміст.' },
          type: { type: 'string', example: 'review' }
        }
      },
      Student: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Іван Петренко' },
          group: { type: 'string', example: 'ІС-31' }
        }
      },
      StudentRequest: {
        type: 'object',
        required: ['name', 'group'],
        properties: {
          name: { type: 'string', example: 'Анна Мельник' },
          group: { type: 'string', example: 'ІС-34' }
        }
      },
      FileInfo: {
        type: 'object',
        properties: {
          originalname: { type: 'string', example: 'document.pdf' },
          filename: { type: 'string', example: '1710000000000-document.pdf' },
          mimetype: { type: 'string', example: 'application/pdf' },
          size: { type: 'integer', example: 12000 },
          path: { type: 'string', example: 'uploads/1710000000000-document.pdf' }
        }
      },
      StatusResponse: {
        type: 'object',
        properties: {
          service: { type: 'string', example: 'BookFlow Lab 6' },
          status: { type: 'string', example: 'ok' },
          uptimeSeconds: { type: 'number', example: 120.5 },
          memoryUsage: { type: 'object' },
          cpuUsage: { type: 'object' },
          nodeVersion: { type: 'string', example: 'v20.11.0' }
        }
      },
      CacheStats: {
        type: 'object',
        properties: {
          type: { type: 'string', example: 'memory' },
          keys: { type: 'integer', example: 3 },
          ttlSeconds: { type: 'integer', example: 90 }
        }
      }
    },
    parameters: {
      IdParam: {
        name: 'id',
        in: 'path',
        required: true,
        schema: { type: 'integer' },
        example: 1
      },
      PageParam: { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, example: 1 } },
      LimitParam: { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, example: 10 } },
      SearchParam: { name: 'search', in: 'query', schema: { type: 'string', example: 'Node' } }
    },
    responses: {
      Unauthorized: { description: 'Немає або некоректний JWT-токен', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
      Forbidden: { description: 'Недостатньо прав доступу', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
      NotFound: { description: 'Ресурс не знайдено', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
      ValidationError: { description: 'Помилка валідації', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
    }
  },
  paths: {
    '/api': {
      get: {
        tags: ['System'],
        summary: 'Перевірити загальний стан API',
        responses: { '200': { description: 'API працює', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiInfoResponse' } } } } }
      }
    },
    '/health': {
      get: { tags: ['System'], summary: 'Health-check для хмарного сервісу', responses: { '200': { description: 'Сервіс доступний' } } }
    },
    '/api-docs.json': {
      get: { tags: ['System'], summary: 'Отримати OpenAPI JSON', responses: { '200': { description: 'OpenAPI specification' } } }
    },
    '/auth/register': {
      post: {
        tags: ['Auth'], summary: 'Зареєструвати нового користувача',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } } },
        responses: { '201': { description: 'Користувача створено' }, '400': { $ref: '#/components/responses/ValidationError' } }
      }
    },
    '/auth/login': {
      post: {
        tags: ['Auth'], summary: 'Авторизувати користувача та отримати JWT',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } } },
        responses: { '200': { description: 'JWT-токени створено', content: { 'application/json': { schema: { $ref: '#/components/schemas/TokenResponse' } } } }, '401': { $ref: '#/components/responses/Unauthorized' } }
      }
    },
    '/auth/refresh': {
      post: {
        tags: ['Auth'], summary: 'Оновити access token за refresh token',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshRequest' } } } },
        responses: { '200': { description: 'Access token оновлено' }, '401': { $ref: '#/components/responses/Unauthorized' } }
      }
    },
    '/auth/logout': {
      post: { tags: ['Auth'], summary: 'Вийти з системи', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Вихід виконано' }, '401': { $ref: '#/components/responses/Unauthorized' } } }
    },
    '/auth/verify-email': {
      post: { tags: ['Auth'], summary: 'Підтвердити email користувача', requestBody: { required: false, content: { 'application/json': { schema: { type: 'object', properties: { token: { type: 'string', example: 'demo-token' } } } } } }, responses: { '200': { description: 'Email підтверджено' } } }
    },
    '/auth/forgot-password': {
      post: { tags: ['Auth'], summary: 'Запросити відновлення пароля', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['email'], properties: { email: { type: 'string', format: 'email', example: 'ivan@example.com' } } } } } }, responses: { '200': { description: 'Інструкцію сформовано' } } }
    },
    '/auth/reset-password': {
      post: { tags: ['Auth'], summary: 'Скинути пароль', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['token', 'password', 'confirmPassword'], properties: { token: { type: 'string', example: 'reset-token' }, password: { type: 'string', example: 'NewPassword123!' }, confirmPassword: { type: 'string', example: 'NewPassword123!' } } } } } }, responses: { '200': { description: 'Пароль оновлено' }, '400': { $ref: '#/components/responses/ValidationError' } } }
    },
    '/auth/google': {
      post: { tags: ['Auth'], summary: 'Навчальна mock-реалізація Google login', responses: { '200': { description: 'Демо-авторизація виконана' } } }
    },
    '/profile': {
      get: { tags: ['Profile'], summary: 'Отримати профіль поточного користувача', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Профіль користувача', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } }, '401': { $ref: '#/components/responses/Unauthorized' } } },
      put: { tags: ['Profile'], summary: 'Оновити профіль', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateProfileRequest' } } } }, responses: { '200': { description: 'Профіль оновлено' }, '400': { $ref: '#/components/responses/ValidationError' } } },
      delete: { tags: ['Profile'], summary: 'Видалити власний профіль', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Профіль видалено' }, '401': { $ref: '#/components/responses/Unauthorized' } } }
    },
    '/profile/password': {
      put: { tags: ['Profile'], summary: 'Змінити пароль', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ChangePasswordRequest' } } } }, responses: { '200': { description: 'Пароль змінено' }, '400': { $ref: '#/components/responses/ValidationError' } } }
    },
    '/users': {
      get: { tags: ['Users'], summary: 'Отримати список користувачів', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Список користувачів' }, '403': { $ref: '#/components/responses/Forbidden' } } },
      post: { tags: ['Users'], summary: 'Створити користувача адміністратором', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } } }, responses: { '201': { description: 'Користувача створено' }, '403': { $ref: '#/components/responses/Forbidden' } } }
    },
    '/users/{id}': {
      get: { tags: ['Users'], summary: 'Отримати користувача за id', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Користувач' }, '404': { $ref: '#/components/responses/NotFound' } } },
      put: { tags: ['Users'], summary: 'Оновити користувача', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Користувача оновлено' } } },
      delete: { tags: ['Users'], summary: 'Видалити користувача', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Користувача видалено' } } }
    },
    '/users/{id}/role': {
      patch: { tags: ['Users'], summary: 'Змінити роль користувача', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['role'], properties: { role: { type: 'string', enum: ['user', 'admin'], example: 'admin' } } } } } }, responses: { '200': { description: 'Роль оновлено' } } }
    },
    '/posts': {
      get: { tags: ['Posts'], summary: 'Отримати записи з пагінацією, пошуком і кешуванням', parameters: [{ $ref: '#/components/parameters/PageParam' }, { $ref: '#/components/parameters/LimitParam' }, { $ref: '#/components/parameters/SearchParam' }, { name: 'type', in: 'query', schema: { type: 'string', example: 'review' } }], responses: { '200': { description: 'Список записів', content: { 'application/json': { schema: { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Post' } }, pagination: { type: 'object' }, source: { type: 'string', example: 'database' } } } } } } } },
      post: { tags: ['Posts'], summary: 'Створити запис', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/PostRequest' } } } }, responses: { '201': { description: 'Запис створено' }, '401': { $ref: '#/components/responses/Unauthorized' } } }
    },
    '/posts/{id}': {
      get: { tags: ['Posts'], summary: 'Отримати запис за id', parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Запис' }, '404': { $ref: '#/components/responses/NotFound' } } },
      put: { tags: ['Posts'], summary: 'Оновити запис', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/PostRequest' } } } }, responses: { '200': { description: 'Запис оновлено' } } },
      delete: { tags: ['Posts'], summary: 'Видалити запис', security: [{ bearerAuth: [] }], parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Запис видалено' } } }
    },
    '/students': {
      get: { tags: ['Students'], summary: 'Отримати всіх студентів', responses: { '200': { description: 'Список студентів' } } },
      post: { tags: ['Students'], summary: 'Додати студента', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/StudentRequest' } } } }, responses: { '201': { description: 'Студента додано' } } }
    },
    '/students/{id}': {
      get: { tags: ['Students'], summary: 'Отримати студента за id', parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Студент' }, '404': { $ref: '#/components/responses/NotFound' } } },
      put: { tags: ['Students'], summary: 'Оновити студента', parameters: [{ $ref: '#/components/parameters/IdParam' }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/StudentRequest' } } } }, responses: { '200': { description: 'Студента оновлено' } } },
      delete: { tags: ['Students'], summary: 'Видалити студента', parameters: [{ $ref: '#/components/parameters/IdParam' }], responses: { '200': { description: 'Студента видалено' } } }
    },
    '/upload': {
      post: { tags: ['Files'], summary: 'Завантажити один файл', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'multipart/form-data': { schema: { type: 'object', required: ['file'], properties: { file: { type: 'string', format: 'binary' } } } } } }, responses: { '201': { description: 'Файл завантажено' }, '400': { $ref: '#/components/responses/ValidationError' } } }
    },
    '/upload/multiple': {
      post: { tags: ['Files'], summary: 'Завантажити кілька файлів', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'multipart/form-data': { schema: { type: 'object', required: ['files'], properties: { files: { type: 'array', items: { type: 'string', format: 'binary' } } } } } } }, responses: { '201': { description: 'Файли завантажено' } } }
    },
    '/files': {
      get: { tags: ['Files'], summary: 'Отримати список завантажених файлів', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Список файлів' } } }
    },
    '/files/{filename}': {
      get: { tags: ['Files'], summary: 'Завантажити файл за назвою', security: [{ bearerAuth: [] }], parameters: [{ name: 'filename', in: 'path', required: true, schema: { type: 'string' }, example: '1710000000000-document.pdf' }], responses: { '200': { description: 'Файл' }, '404': { $ref: '#/components/responses/NotFound' } } }
    },
    '/status': {
      get: { tags: ['Monitoring'], summary: 'Отримати метрики сервера', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Метрики сервера', content: { 'application/json': { schema: { $ref: '#/components/schemas/StatusResponse' } } } }, '401': { $ref: '#/components/responses/Unauthorized' } } }
    },
    '/cache/stats': {
      get: { tags: ['Cache'], summary: 'Переглянути стан кешу', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Статистика кешу', content: { 'application/json': { schema: { $ref: '#/components/schemas/CacheStats' } } } }, '403': { $ref: '#/components/responses/Forbidden' } } }
    },
    '/cache': {
      delete: { tags: ['Cache'], summary: 'Очистити кеш', security: [{ bearerAuth: [] }], responses: { '200': { description: 'Кеш очищено' }, '403': { $ref: '#/components/responses/Forbidden' } } }
    }
  }
};

const options = {
  definition,
  apis: ['./routes/*.js', './docs/*.js']
};

module.exports = swaggerJsdoc(options);
module.exports.definition = definition;
