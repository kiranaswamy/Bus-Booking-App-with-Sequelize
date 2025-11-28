const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utilities/db-connection');

const Payment = sequelize.define(
  'payment',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.FLOAT, allowNull: false }
  },
  { freezeTableName: true }
);

module.exports = Payment;
