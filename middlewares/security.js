const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000),
  max: Number(process.env.RATE_LIMIT_MAX || 100),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Перевищено ліміт запитів. Спробуйте пізніше.'
  }
});

const authLimiter = rateLimit({
  windowMs: Number(process.env.AUTH_RATE_LIMIT_WINDOW_MS || 15 * 60_000),
  max: Number(process.env.AUTH_RATE_LIMIT_MAX || 5),
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    message: 'Забагато спроб входу або реєстрації. Спробуйте пізніше.'
  }
});

function notFoundRateLimitBypass(req) {
  return req.path.startsWith('/css/') || req.path.startsWith('/js/') || req.path.startsWith('/assets/');
}

module.exports = {
  apiLimiter,
  authLimiter,
  notFoundRateLimitBypass
};
