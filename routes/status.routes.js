const express = require('express');
const os = require('os');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.get('/status', authenticate, (req, res) => {
  const memoryUsage = process.memoryUsage();
  const cpuUsage = process.cpuUsage();

  res.json({
    service: 'BookFlow Lab 6',
    status: 'ok',
    uptimeSeconds: Number(process.uptime().toFixed(2)),
    memoryUsage: {
      rss: memoryUsage.rss,
      heapTotal: memoryUsage.heapTotal,
      heapUsed: memoryUsage.heapUsed,
      external: memoryUsage.external,
      arrayBuffers: memoryUsage.arrayBuffers
    },
    cpuUsage,
    platform: process.platform,
    nodeVersion: process.version,
    pid: process.pid,
    loadAverage: os.loadavg(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
  });
});

module.exports = router;
