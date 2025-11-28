const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utilities/db-connection');

const User = sequelize.define(
  'users',            
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false }
  },
  { freezeTableName: true } 
);

module.exports = User;
