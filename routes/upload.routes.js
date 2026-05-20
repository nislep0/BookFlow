const express = require('express');
const { upload } = require('../middlewares/upload');
const {
  uploadSingle,
  uploadMultiple,
  listFiles,
  downloadFile
} = require('../controllers/uploadController');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

// Для лабораторної endpoint-и захищені JWT, бо це продовження лабораторної №3.
router.post('/upload', authenticate, upload.single('file'), uploadSingle);
router.post('/upload/multiple', authenticate, upload.array('files', 5), uploadMultiple);
router.get('/files', authenticate, listFiles);
router.get('/files/:filename', authenticate, downloadFile);

module.exports = router;
