const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utilities/db-connection');

const Bus = sequelize.define(
  'buses',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    bus_number: { type: DataTypes.STRING, allowNull: false },
    seats: { type: DataTypes.INTEGER, allowNull: false },
    available_seats: { type: DataTypes.INTEGER, allowNull: false }
  },
  { freezeTableName: true }
);

module.exports = Bus;
