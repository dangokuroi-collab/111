const { sequelize } = require('./db/db');
const { User, Product, ProductImage, Category, Order, OrderItem } = require('./models/index');

async function syncDB() {
  try {
    await sequelize.authenticate();
    console.log('Database connection authenticated.');
    await sequelize.sync({ force: true }); // Use force: true for development reset
    console.log('Database models synchronized.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to sync database:', error);
    process.exit(1);
  }
}

syncDB();
