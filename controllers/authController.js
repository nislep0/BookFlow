const bcrypt = require('bcryptjs');
const { User } = require('../models');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  randomToken
} = require('../utils/tokens');
const { revokeAccessToken } = require('../utils/tokenBlacklist');
const {
  assertNotLocked,
  registerFailedLogin,
  clearLoginAttempts
} = require('../utils/loginAttempts');

async function issueTokens(user) {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  await user.update({ refreshTokenHash: hashToken(refreshToken) });
  return { accessToken, refreshToken };
}

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const exists = await User.scope('withSecrets').findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: 'Користувач з таким email вже існує' });

    const passwordHash = await bcrypt.hash(password, 10);
    const emailVerificationToken = randomToken();

    const user = await User.create({
      name,
      email,
      passwordHash,
      role: 'user',
      emailVerificationToken
    });

    res.status(201).json({
      message: 'Користувача зареєстровано',
      user,
      emailVerificationToken
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  const { email, password } = req.body;
  try {
    assertNotLocked(req, email);

    const user = await User.scope('withSecrets').findOne({ where: { email } });
    if (!user) {
      registerFailedLogin(req, email);
      return res.status(400).json({ message: 'Невірний email або пароль' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      registerFailedLogin(req, email);
      return res.status(400).json({ message: 'Невірний email або пароль' });
    }

    clearLoginAttempts(req, email);
    const tokens = await issueTokens(user);
    res.status(200).json({ message: 'Авторизація успішна', user, ...tokens });
  } catch (error) {
    next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    const payload = verifyRefreshToken(refreshToken);
    if (payload.type !== 'refresh') return res.status(401).json({ message: 'Некоректний тип токена' });

    const user = await User.scope('withSecrets').findByPk(payload.id);
    if (!user || !user.refreshTokenHash) return res.status(401).json({ message: 'Refresh token не знайдено' });
    if (user.refreshTokenHash !== hashToken(refreshToken)) return res.status(401).json({ message: 'Refresh token не збігається' });

    const tokens = await issueTokens(user);
    res.status(200).json({ message: 'Токени оновлено', ...tokens });
  } catch (error) {
    error.status = 401;
    next(error);
  }
}

async function logout(req, res, next) {
  try {
    revokeAccessToken(req.accessToken);
    await req.user.update({ refreshTokenHash: null });
    res.status(200).json({ message: 'Вихід виконано. Access token відкликано, refresh token очищено' });
  } catch (error) {
    next(error);
  }
}

async function verifyEmail(req, res, next) {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ message: 'Потрібно передати token' });

    const user = await User.scope('withSecrets').findOne({ where: { emailVerificationToken: token } });
    if (!user) return res.status(404).json({ message: 'Токен підтвердження email не знайдено' });

    await user.update({ emailVerified: true, emailVerificationToken: null });
    res.status(200).json({ message: 'Email підтверджено', user });
  } catch (error) {
    next(error);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email є обов’язковим' });

    const user = await User.scope('withSecrets').findOne({ where: { email } });
    if (!user) return res.status(200).json({ message: 'Якщо email існує, токен відновлення буде створено' });

    const resetToken = randomToken();
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    await user.update({ passwordResetToken: resetToken, passwordResetExpiresAt: expiresAt });

    res.status(200).json({
      message: 'Токен відновлення пароля створено для демонстрації лабораторної роботи',
      resetToken,
      expiresAt
    });
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const { resetToken, newPassword } = req.body;
    const user = await User.scope('withSecrets').findOne({ where: { passwordResetToken: resetToken } });
    if (!user) return res.status(404).json({ message: 'Токен відновлення не знайдено' });
    if (!user.passwordResetExpiresAt || user.passwordResetExpiresAt < new Date()) {
      return res.status(400).json({ message: 'Токен відновлення прострочено' });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await user.update({
      passwordHash,
      passwordResetToken: null,
      passwordResetExpiresAt: null,
      refreshTokenHash: null
    });

    res.status(200).json({ message: 'Пароль успішно змінено' });
  } catch (error) {
    next(error);
  }
}

async function googleLoginDemo(req, res, next) {
  try {
    const { email, name, googleId } = req.body;
    if (!email || !name || !googleId) {
      return res.status(400).json({ message: 'Для demo Google login потрібні email, name та googleId' });
    }

    let user = await User.scope('withSecrets').findOne({ where: { email } });
    if (!user) {
      const passwordHash = await bcrypt.hash(randomToken(), 10);
      user = await User.create({ name, email, passwordHash, role: 'user', emailVerified: true });
    }

    const tokens = await issueTokens(user);
    res.status(200).json({ message: 'Demo Google login виконано', user, ...tokens });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  refresh,
  logout,
  verifyEmail,
  forgotPassword,
  resetPassword,
  googleLoginDemo
};
