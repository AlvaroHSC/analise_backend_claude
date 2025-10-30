
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Fornecedor = sequelize.define('Fornecedor', {
  id_fornecedor: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  contato: {
    type: DataTypes.STRING(100)
  }
}, {
  tableName: 'fornecedores',
  timestamps: false
});

module.exports = Fornecedor;