const { body } = require('express-validator');

const updateProfileValidator = [
  body('name').optional().trim().isLength({ min: 2, max: 120 }).withMessage('Ім’я має містити від 2 до 120 символів'),
  body('email').optional().trim().isEmail().withMessage('Потрібно передати коректний email')
];

module.exports = { updateProfileValidator };
