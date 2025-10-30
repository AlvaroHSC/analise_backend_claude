const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProdutoFornecedor = sequelize.define('ProdutoFornecedor', {
  id_produto: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  id_fornecedor: {
    type: DataTypes.INTEGER,
    primaryKey: true
  }
}, {
  tableName: 'produtos_fornecedores',
  timestamps: false
});

module.exports = ProdutoFornecedor;