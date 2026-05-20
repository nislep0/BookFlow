const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Post = sequelize.define('Post', {
  title: {
    type: DataTypes.STRING(180),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Заголовок запису є обов’язковим' },
      len: { args: [3, 180], msg: 'Заголовок має містити від 3 до 180 символів' }
    }
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Текст запису є обов’язковим' },
      len: { args: [5, 5000], msg: 'Текст запису має містити від 5 до 5000 символів' }
    }
  },
  type: {
    type: DataTypes.ENUM('review', 'note', 'recommendation'),
    allowNull: false,
    defaultValue: 'review'
  }
}, {
  tableName: 'posts',
  timestamps: true
});

module.exports = Post;
