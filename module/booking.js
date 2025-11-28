const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utilities/db-connection');

const Booking = sequelize.define(
  'booking',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    bus_id: { type: DataTypes.INTEGER, allowNull: false }
  },
  { freezeTableName: true }
);

module.exports = Booking;
