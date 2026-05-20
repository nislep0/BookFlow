const fs = require('fs');
const path = require('path');
const { logger } = require('../utils/logger');
const { uploadDir } = require('../middlewares/upload');

function mapFile(file) {
  return {
    fieldname: file.fieldname,
    originalname: file.originalname,
    filename: file.filename,
    mimetype: file.mimetype,
    size: file.size,
    path: file.path
  };
}

function uploadSingle(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'Файл не передано' });
  }

  const fileInfo = mapFile(req.file);
  logger.info('file_uploaded', fileInfo);

  return res.status(201).json({
    message: 'Файл успішно завантажено',
    file: fileInfo
  });
}

function uploadMultiple(req, res) {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: 'Файли не передано' });
  }

  const files = req.files.map(mapFile);
  logger.info('files_uploaded', { count: files.length, files });

  return res.status(201).json({
    message: 'Файли успішно завантажено',
    count: files.length,
    files
  });
}

async function listFiles(req, res, next) {
  try {
    const names = await fs.promises.readdir(uploadDir);
    const files = await Promise.all(
      names
        .filter((name) => name !== '.gitkeep')
        .map(async (name) => {
          const filePath = path.join(uploadDir, name);
          const stat = await fs.promises.stat(filePath);
          return {
            filename: name,
            size: stat.size,
            createdAt: stat.birthtime,
            updatedAt: stat.mtime
          };
        })
    );

    res.json({ count: files.length, files });
  } catch (error) {
    next(error);
  }
}

function downloadFile(req, res, next) {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(uploadDir, filename);

  if (!fs.existsSync(filePath)) {
    const error = new Error('Файл не знайдено');
    error.status = 404;
    return next(error);
  }

  return res.download(filePath);
}

module.exports = { uploadSingle, uploadMultiple, listFiles, downloadFile };
