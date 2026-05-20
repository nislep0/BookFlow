const { body } = require('express-validator');

const postValidator = [
  body('title').trim().isLength({ min: 3, max: 180 }).withMessage('Заголовок має містити від 3 до 180 символів'),
  body('content').trim().isLength({ min: 5, max: 5000 }).withMessage('Текст має містити від 5 до 5000 символів'),
  body('type').optional().isIn(['review', 'note', 'recommendation']).withMessage('Некоректний тип запису')
];

module.exports = { postValidator };
