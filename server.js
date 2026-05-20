const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const { sequelize } = require('./models');
const authRoutes = require('./routes/auth.routes');
const profileRoutes = require('./routes/profile.routes');
const userRoutes = require('./routes/users.routes');
const postRoutes = require('./routes/posts.routes');
const studentRoutes = require('./routes/students.routes');
const uploadRoutes = require('./routes/upload.routes');
const statusRoutes = require('./routes/status.routes');
const cacheRoutes = require('./routes/cache.routes');
const swaggerSpec = require('./docs/swagger');
const requestLogger = require('./middlewares/requestLogger');
const performanceLogger = require('./middlewares/performanceLogger');
const errorHandler = require('./middlewares/errorHandler');
const { apiLimiter, authLimiter } = require('./middlewares/security');
const { logger } = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: false
}));
app.use(compression());
app.use(express.json({ limit: process.env.JSON_LIMIT || '1mb' }));
app.use(express.urlencoded({ extended: true, limit: process.env.URLENCODED_LIMIT || '1mb' }));
app.use(requestLogger);
app.use(performanceLogger);

// Статичний frontend з лабораторної роботи №1.
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.json({
    message: 'BookFlow API працює',
    database: 'MySQL + Sequelize',
    security: 'Helmet + rate-limit + JWT + validation',
    performance: 'compression + pagination + caching',
    cache: process.env.REDIS_URL ? 'Redis with memory fallback' : 'NodeCache in-memory',
    testing: 'Jest + Supertest + Artillery',
    swagger: '/api-docs',
    openapiJson: '/api-docs.json',
    deployment: 'Render/Railway/VPS/Docker ready',
    version: '6.0.0'
  });
});

app.get('/api-docs.json', (req, res) => {
  res.json(swaggerSpec);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'BookFlow API',
    version: '6.0.0',
    timestamp: new Date().toISOString()
  });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customSiteTitle: 'BookFlow API Docs',
  swaggerOptions: { persistAuthorization: true }
}));

// REST API з попередніх лабораторних робіт.
app.use('/students', studentRoutes);

// Захист API лабораторної роботи №5.
app.use('/auth/login', authLimiter);
app.use('/auth/register', authLimiter);
app.use('/posts', apiLimiter, postRoutes);
app.use('/users', apiLimiter, userRoutes);
app.use('/profile', apiLimiter, profileRoutes);
app.use('/cache', apiLimiter);
app.use('/', cacheRoutes);

// API лабораторної роботи №3.
app.use('/auth', authRoutes);

// API лабораторної роботи №4.
app.use('/', uploadRoutes);
app.use('/', statusRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не знайдено' });
});

app.use(errorHandler);

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    logger.info('database_connected', { dialect: 'mysql' });
    app.listen(PORT, () => {
      logger.info('server_started', { url: `http://localhost:${PORT}`, port: PORT });
      console.log(`BookFlow started on http://localhost:${PORT}`);
      console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    logger.error('database_connection_failed', { message: error.message });
    console.error('Не вдалося підключитися до MySQL:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
