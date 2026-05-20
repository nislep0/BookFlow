const fs = require('fs');
const path = require('path');
const morgan = require('morgan');
const { logDir } = require('../utils/logger');

const accessLogStream = fs.createWriteStream(
  path.join(logDir, 'access.log'),
  { flags: 'a' }
);

const consoleLogger = morgan('dev');
const fileLogger = morgan('combined', { stream: accessLogStream });

function requestLogger(req, res, next) {
  consoleLogger(req, res, () => {
    fileLogger(req, res, next);
  });
}

module.exports = requestLogger;
