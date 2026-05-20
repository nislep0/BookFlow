const { Op } = require('sequelize');
const { User, Post } = require('../models');
const cache = require('../utils/cache');

function normalizePagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 10, 1), 50);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

function buildPostWhere(query) {
  const where = {};

  if (query.type) {
    where.type = query.type;
  }

  if (query.search) {
    where[Op.or] = [
      { title: { [Op.like]: `%${query.search}%` } },
      { content: { [Op.like]: `%${query.search}%` } }
    ];
  }

  return where;
}

async function getAllPosts(req, res, next) {
  try {
    const { page, limit, offset } = normalizePagination(req.query);
    const where = buildPostWhere(req.query);

    const { count, rows } = await Post.findAndCountAll({
      where,
      attributes: ['id', 'title', 'content', 'type', 'userId', 'createdAt', 'updatedAt'],
      include: [{
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'email', 'role']
      }],
      order: [['id', 'ASC']],
      limit,
      offset,
      distinct: true
    });

    res.status(200).json({
      source: res.get('X-Cache') === 'HIT' ? 'cache' : 'database',
      meta: {
        page,
        limit,
        totalItems: count,
        totalPages: Math.ceil(count / limit)
      },
      data: rows
    });
  } catch (error) {
    next(error);
  }
}

async function getPostById(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.id, {
      attributes: ['id', 'title', 'content', 'type', 'userId', 'createdAt', 'updatedAt'],
      include: [{
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'email', 'role']
      }]
    });
    if (!post) return res.status(404).json({ message: 'Запис не знайдено' });
    res.status(200).json({
      source: res.get('X-Cache') === 'HIT' ? 'cache' : 'database',
      data: post
    });
  } catch (error) {
    next(error);
  }
}

async function createPost(req, res, next) {
  try {
    const { title, content, type } = req.body;
    const post = await Post.create({ title, content, type, userId: req.user.id });
    await cache.clearPrefix('posts:');
    res.status(201).json({ message: 'Запис створено авторизованим користувачем', data: post });
  } catch (error) {
    next(error);
  }
}

async function updatePost(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Запис не знайдено' });
    if (post.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Редагувати можна лише власний запис або запис від імені admin' });
    }

    const { title, content, type } = req.body;
    await post.update({ title, content, type });
    await cache.clearPrefix('posts:');
    res.status(200).json({ message: 'Запис оновлено', data: post });
  } catch (error) {
    next(error);
  }
}

async function deletePost(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Запис не знайдено' });
    if (post.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Видаляти можна лише власний запис або запис від імені admin' });
    }

    await post.destroy();
    await cache.clearPrefix('posts:');
    res.status(200).json({ message: 'Запис видалено', data: post });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
