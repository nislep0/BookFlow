const { User } = require('../models');
const { verifyAccessToken } = require('../utils/tokens');
const { isAccessTokenRevoked } = require('../utils/tokenBlacklist');

function getBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim();
}

async function authenticate(req, res, next) {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ message: 'Немає JWT-токена доступу' });
    if (isAccessTokenRevoked(token)) return res.status(401).json({ message: 'Токен відкликано' });

    const payload = verifyAccessToken(token);
    const user = await User.scope('withSecrets').findByPk(payload.id);
    if (!user) return res.status(401).json({ message: 'Користувача токена не знайдено' });

    req.user = user;
    req.accessToken = token;
    next();
  } catch (error) {
    error.status = 401;
    error.message = 'Недійсний або прострочений JWT-токен';
    next(error);
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Потрібна авторизація' });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Недостатньо прав доступу' });
    }
    next();
  };
}

module.exports = { authenticate, requireRole };
