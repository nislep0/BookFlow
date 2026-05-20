const bcrypt = require('bcryptjs');
const { sequelize, User, Post } = require('../models');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });

    const admin = await User.create({
      name: 'Адміністратор BookFlow',
      email: 'admin@bookflow.local',
      passwordHash: await bcrypt.hash('admin123', 10),
      role: 'admin',
      emailVerified: true
    });

    const user = await User.create({
      name: 'Іван Читач',
      email: 'reader@bookflow.local',
      passwordHash: await bcrypt.hash('reader123', 10),
      role: 'user',
      emailVerified: true
    });

    await Post.bulkCreate([
      {
        title: 'Рекомендована книга тижня',
        content: 'Для читання рекомендовано книгу з основ програмування на JavaScript.',
        type: 'recommendation',
        userId: admin.id
      },
      {
        title: 'Відгук про книгу Node.js Guide',
        content: 'Книга добре пояснює створення серверних застосунків і REST API.',
        type: 'review',
        userId: user.id
      }
    ]);

    console.log('Початкові дані для ЛР №3 додано');
    console.log('Admin: admin@bookflow.local / admin123');
    console.log('User:  reader@bookflow.local / reader123');
  } catch (error) {
    console.error('Помилка seed:', error.message);
  } finally {
    await sequelize.close();
  }
}

seed();
