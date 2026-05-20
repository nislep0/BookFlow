const multer = require('multer');
const { writeError } = require('../utils/logger');

function errorHandler(err, req, res, next) {
  writeError(err, req);

  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'Файл перевищує дозволений розмір' });
    }

    return res.status(400).json({ message: `Помилка завантаження файлу: ${err.message}` });
  }

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      message: 'Помилка валідації даних',
      errors: err.errors.map((item) => item.message)
    });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Проблема з JWT-токеном' });
  }

  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Внутрішня помилка сервера'
  });
}

module.exports = errorHandler;
