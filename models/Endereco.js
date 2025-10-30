const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Endereco = sequelize.define('Endereco', {
  id_endereco: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  rua: {
    type: DataTypes.STRING(120)
  },
  numero: {
    type: DataTypes.STRING(10)
  },
  cidade: {
    type: DataTypes.STRING(80)
  },
  estado: {
    type: DataTypes.STRING(50)
  },
  cep: {
    type: DataTypes.STRING(15)
  }
}, {
  tableName: 'enderecos',
  timestamps: false
});

module.exports = Endereco;
