const bcrypt = require('bcryptjs');
const { User, Post } = require('../models');

async function getAllUsers(req, res, next) {
  try {
    const users = await User.findAll({
      include: [{ model: Post, as: 'posts' }],
      order: [['id', 'ASC']]
    });
    res.status(200).json({ count: users.length, data: users });
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id, { include: [{ model: Post, as: 'posts' }] });
    if (!user) return res.status(404).json({ message: 'Користувача не знайдено' });
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const { name, email, password, role = 'user' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Поля name, email та password є обов’язковими' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash, role });
    res.status(201).json({ message: 'Користувача створено адміністратором', data: user });
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const user = await User.scope('withSecrets').findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Користувача не знайдено' });

    const { name, email, role, password } = req.body;
    const payload = { name, email, role };
    if (password) payload.passwordHash = await bcrypt.hash(password, 10);

    await user.update(payload);
    res.status(200).json({ message: 'Користувача оновлено адміністратором', data: user });
  } catch (error) {
    next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Користувача не знайдено' });

    await user.destroy();
    res.status(200).json({ message: 'Користувача видалено адміністратором', data: user });
  } catch (error) {
    next(error);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Роль має бути user або admin' });

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Користувача не знайдено' });

    await user.update({ role });
    res.status(200).json({ message: 'Роль користувача оновлено', data: user });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  updateUserRole
};
