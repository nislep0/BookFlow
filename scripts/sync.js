const { sequelize } = require('../models');

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Таблиці users та posts синхронізовано з MySQL для ЛР №3');
  } catch (error) {
    console.error('Помилка синхронізації:', error.message);
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
