const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Carrinho = sequelize.define('Carrinho', {
  id_carrinho: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  data_criacao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'carrinhos',
  timestamps: false
});

module.exports = Carrinho;
