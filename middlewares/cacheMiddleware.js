const cache = require('../utils/cache');
const { logger } = require('../utils/logger');

function defaultKeyBuilder(req) {
  return `${req.method}:${req.originalUrl}`;
}

function cacheResponse(keyBuilder = defaultKeyBuilder, ttlSeconds = Number(process.env.CACHE_TTL_SECONDS || 60)) {
  return async function cacheMiddleware(req, res, next) {
    if (req.method !== 'GET') return next();

    const key = typeof keyBuilder === 'function' ? keyBuilder(req) : keyBuilder;

    try {
      const cached = await cache.getJSON(key);
      if (cached) {
        res.set('X-Cache', 'HIT');
        return res.status(cached.status || 200).json(cached.body);
      }

      res.set('X-Cache', 'MISS');
      const originalJson = res.json.bind(res);

      res.json = function patchedJson(body) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          cache.setJSON(key, { status: res.statusCode, body }, ttlSeconds).catch((error) => {
            logger.warn('cache_set_failed', { key, message: error.message });
          });
        }

        return originalJson(body);
      };

      next();
    } catch (error) {
      logger.warn('cache_get_failed_continue_without_cache', { key, message: error.message });
      next();
    }
  };
}

module.exports = cacheResponse;
