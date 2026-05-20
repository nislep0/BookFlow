const mysql = require('mysql2/promise');
require('dotenv').config();

async function runDemo() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'bookflow'
  });

  try {
    const [insertResult] = await connection.execute(
      'INSERT INTO users (name, email, passwordHash, role, emailVerified, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      ['Марія Тестова', 'maria.test@bookflow.local', 'temporary_hash', 'user', true]
    );
    console.log('INSERT id:', insertResult.insertId);

    const [rows] = await connection.execute('SELECT id, name, email, role FROM users WHERE id = ?', [insertResult.insertId]);
    console.log('SELECT:', rows);

    await connection.execute('UPDATE users SET role = ?, updatedAt = NOW() WHERE id = ?', ['admin', insertResult.insertId]);
    console.log('UPDATE виконано');

    await connection.execute('DELETE FROM users WHERE id = ?', [insertResult.insertId]);
    console.log('DELETE виконано');
  } finally {
    await connection.end();
  }
}

runDemo().catch((error) => {
  console.error('mysql2 demo error:', error.message);
});
