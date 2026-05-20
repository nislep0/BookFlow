const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const validateRequest = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { changePasswordValidator } = require('../validators/auth.validators');
const { updateProfileValidator } = require('../validators/profile.validators');

router.get('/', authenticate, profileController.getProfile);
router.put('/', authenticate, updateProfileValidator, validateRequest, profileController.updateProfile);
router.put('/password', authenticate, changePasswordValidator, validateRequest, profileController.changePassword);
router.delete('/', authenticate, profileController.deleteProfile);

module.exports = router;
