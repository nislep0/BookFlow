const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validateRequest = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const {
  registerValidator,
  loginValidator,
  refreshValidator,
  resetPasswordValidator
} = require('../validators/auth.validators');

router.post('/register', registerValidator, validateRequest, authController.register);
router.post('/login', loginValidator, validateRequest, authController.login);
router.post('/refresh', refreshValidator, validateRequest, authController.refresh);
router.post('/logout', authenticate, authController.logout);
router.post('/verify-email', authController.verifyEmail);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', resetPasswordValidator, validateRequest, authController.resetPassword);
router.post('/google', authController.googleLoginDemo);

module.exports = router;
