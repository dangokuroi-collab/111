const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pinCode: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  paymentMethod: {
    type: DataTypes.ENUM('COD', 'Online'),
    defaultValue: 'COD',
  },
  paidAt: {
    type: DataTypes.DATE,
  },
  paymentId: {
    type: DataTypes.STRING,
  },
  paymentStatus: {
    type: DataTypes.STRING,
  },
  itemsPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  taxPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  shippingCharges: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  orderStatus: {
    type: DataTypes.ENUM('Preparing', 'Shipped', 'Delivered'),
    defaultValue: 'Preparing',
  },
  deliveredAt: {
    type: DataTypes.DATE,
  },
  userId: {
    type: DataTypes.UUID,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  OrderId: {
    type: DataTypes.UUID,
  },
  productId: {
    type: DataTypes.UUID,
  }
});

module.exports = { Order, OrderItem };
