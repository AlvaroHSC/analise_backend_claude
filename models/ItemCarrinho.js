
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ItemCarrinho = sequelize.define('ItemCarrinho', {
  id_item: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_carrinho: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_produto: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantidade: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'itens_carrinho',
  timestamps: false
});

module.exports = ItemCarrinho;