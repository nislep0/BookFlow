const required = [
  'DB_HOST',
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET'
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error('Missing required environment variables for deployment:');
  for (const key of missing) console.error(`- ${key}`);
  process.exit(1);
}

console.log('Deployment environment check passed.');
