const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Ім’я користувача не може бути порожнім' },
      len: { args: [2, 120], msg: 'Ім’я має містити від 2 до 120 символів' }
    }
  },
  email: {
    type: DataTypes.STRING(180),
    allowNull: false,
    unique: { msg: 'Користувач з таким email вже існує' },
    validate: {
      isEmail: { msg: 'Некоректний формат email' },
      notEmpty: { msg: 'Email є обов’язковим' }
    }
  },
  passwordHash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    allowNull: false,
    defaultValue: 'user'
  },
  refreshTokenHash: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  emailVerified: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  emailVerificationToken: {
    type: DataTypes.STRING(120),
    allowNull: true
  },
  passwordResetToken: {
    type: DataTypes.STRING(120),
    allowNull: true
  },
  passwordResetExpiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'users',
  timestamps: true,
  defaultScope: {
    attributes: {
      exclude: [
        'passwordHash',
        'refreshTokenHash',
        'emailVerificationToken',
        'passwordResetToken',
        'passwordResetExpiresAt'
      ]
    }
  },
  scopes: {
    withSecrets: {
      attributes: {}
    }
  }
});

User.prototype.toJSON = function toJSON() {
  const values = { ...this.get() };
  delete values.passwordHash;
  delete values.refreshTokenHash;
  delete values.emailVerificationToken;
  delete values.passwordResetToken;
  delete values.passwordResetExpiresAt;
  return values;
};

module.exports = User;
