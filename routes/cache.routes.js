const express = require('express');
const router = express.Router();
const cache = require('../utils/cache');
const { authenticate, requireRole } = require('../middlewares/auth');

router.get('/cache/stats', authenticate, requireRole('admin'), (req, res) => {
  res.json({
    message: 'Поточний стан кешу',
    data: cache.stats()
  });
});

router.delete('/cache', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    await cache.flushAll();
    res.json({ message: 'Кеш очищено' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
