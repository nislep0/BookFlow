module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  verbose: true,
  collectCoverageFrom: [
    'server.js',
    'middlewares/**/*.js',
    'routes/**/*.js',
    'controllers/**/*.js',
    '!controllers/**/uploadController.js'
  ]
};
