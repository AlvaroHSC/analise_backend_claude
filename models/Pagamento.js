const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Pagamento = sequelize.define('Pagamento', {
  id_pagamento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_pedido: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  valor: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  metodo: {
    type: DataTypes.ENUM('Cartao', 'Pix', 'Boleto'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Pendente', 'Aprovado', 'Recusado'),
    defaultValue: 'Pendente'
  },
  data_pagamento: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'pagamentos',
  timestamps: false
});

module.exports = Pagamento;
