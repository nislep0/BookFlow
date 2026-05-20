const NodeCache = require('node-cache');
const { logger } = require('./logger');

const memoryCache = new NodeCache({
  stdTTL: Number(process.env.CACHE_TTL_SECONDS || 60),
  checkperiod: 30,
  useClones: false
});

let redisClient = null;
let redisAvailable = false;

if (process.env.REDIS_URL) {
  try {
    const Redis = require('ioredis');
    redisClient = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      enableReadyCheck: false,
      lazyConnect: true
    });

    redisClient.on('connect', () => {
      redisAvailable = true;
      logger.info('redis_connected', { url: process.env.REDIS_URL });
    });

    redisClient.on('error', (error) => {
      redisAvailable = false;
      logger.warn('redis_error_memory_cache_fallback', { message: error.message });
    });

    redisClient.connect().catch((error) => {
      redisAvailable = false;
      logger.warn('redis_initial_connect_failed_memory_cache_fallback', { message: error.message });
    });
  } catch (error) {
    logger.warn('redis_module_unavailable_memory_cache_fallback', { message: error.message });
  }
}

async function getJSON(key) {
  if (redisClient && redisAvailable) {
    const value = await redisClient.get(key);
    return value ? JSON.parse(value) : null;
  }

  return memoryCache.get(key) || null;
}

async function setJSON(key, value, ttlSeconds = Number(process.env.CACHE_TTL_SECONDS || 60)) {
  if (redisClient && redisAvailable) {
    await redisClient.set(key, JSON.stringify(value), 'EX', ttlSeconds);
    return;
  }

  memoryCache.set(key, value, ttlSeconds);
}

async function del(key) {
  if (redisClient && redisAvailable) {
    await redisClient.del(key);
    return;
  }

  memoryCache.del(key);
}

async function clearPrefix(prefix) {
  if (redisClient && redisAvailable) {
    const stream = redisClient.scanStream({ match: `${prefix}*`, count: 100 });
    const pipeline = redisClient.pipeline();
    let keysCount = 0;

    return new Promise((resolve, reject) => {
      stream.on('data', (keys) => {
        keys.forEach((key) => {
          keysCount += 1;
          pipeline.del(key);
        });
      });
      stream.on('end', async () => {
        if (keysCount > 0) await pipeline.exec();
        resolve(keysCount);
      });
      stream.on('error', reject);
    });
  }

  const keys = memoryCache.keys().filter((key) => key.startsWith(prefix));
  memoryCache.del(keys);
  return keys.length;
}

async function flushAll() {
  if (redisClient && redisAvailable) {
    await redisClient.flushdb();
    return;
  }

  memoryCache.flushAll();
}

function stats() {
  return {
    provider: redisClient && redisAvailable ? 'redis' : 'node-cache',
    keys: memoryCache.keys().length,
    memoryStats: memoryCache.getStats(),
    redisConfigured: Boolean(process.env.REDIS_URL),
    redisAvailable
  };
}

module.exports = {
  getJSON,
  setJSON,
  del,
  clearPrefix,
  flushAll,
  stats
};
