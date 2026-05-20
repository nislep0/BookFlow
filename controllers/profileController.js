const bcrypt = require('bcryptjs');

async function getProfile(req, res) {
  res.status(200).json({ user: req.user });
}

async function updateProfile(req, res, next) {
  try {
    const { name, email } = req.body;
    await req.user.update({ name, email });
    res.status(200).json({ message: 'Профіль оновлено', user: req.user });
  } catch (error) {
    next(error);
  }
}

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    const isCurrentValid = await bcrypt.compare(currentPassword, req.user.passwordHash);
    if (!isCurrentValid) return res.status(400).json({ message: 'Поточний пароль неправильний' });

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await req.user.update({ passwordHash, refreshTokenHash: null });
    res.status(200).json({ message: 'Пароль змінено. Потрібно увійти повторно' });
  } catch (error) {
    next(error);
  }
}

async function deleteProfile(req, res, next) {
  try {
    await req.user.destroy();
    res.status(200).json({ message: 'Обліковий запис видалено' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  deleteProfile
};
