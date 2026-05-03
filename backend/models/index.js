const User = require('./userSchema');
const { Product, ProductImage } = require('./productSchema');
const Category = require('./categorySchema');
const { Order, OrderItem } = require('./orderSchema');

// Define Relationships

// Category <-> Product
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Product <-> ProductImage
Product.hasMany(ProductImage, { as: 'images', foreignKey: 'ProductId', onDelete: 'CASCADE' });
ProductImage.belongsTo(Product, { foreignKey: 'ProductId' });

// User <-> Order
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order <-> OrderItem
Order.hasMany(OrderItem, { as: 'orderItems', foreignKey: 'OrderId', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'OrderId' });

// Product <-> OrderItem
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

module.exports = {
  User,
  Product,
  ProductImage,
  Category,
  Order,
  OrderItem,
};
