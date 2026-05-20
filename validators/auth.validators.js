const { body } = require('express-validator');

const registerValidator = [
  body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Ім’я має містити від 2 до 120 символів'),
  body('email').trim().isEmail().withMessage('Потрібно передати коректний email'),
  body('password').isLength({ min: 6 }).withMessage('Пароль має містити мінімум 6 символів'),
  body('confirmPassword').custom((value, { req }) => value === req.body.password).withMessage('Підтвердження пароля не збігається')
];

const loginValidator = [
  body('email').trim().isEmail().withMessage('Потрібно передати коректний email'),
  body('password').notEmpty().withMessage('Пароль є обов’язковим')
];

const refreshValidator = [
  body('refreshToken').notEmpty().withMessage('refreshToken є обов’язковим')
];

const changePasswordValidator = [
  body('currentPassword').notEmpty().withMessage('Поточний пароль є обов’язковим'),
  body('newPassword').isLength({ min: 6 }).withMessage('Новий пароль має містити мінімум 6 символів'),
  body('confirmPassword').custom((value, { req }) => value === req.body.newPassword).withMessage('Підтвердження нового пароля не збігається')
];

const resetPasswordValidator = [
  body('resetToken').notEmpty().withMessage('resetToken є обов’язковим'),
  body('newPassword').isLength({ min: 6 }).withMessage('Новий пароль має містити мінімум 6 символів'),
  body('confirmPassword').custom((value, { req }) => value === req.body.newPassword).withMessage('Підтвердження нового пароля не збігається')
];

module.exports = {
  registerValidator,
  loginValidator,
  refreshValidator,
  changePasswordValidator,
  resetPasswordValidator
};
