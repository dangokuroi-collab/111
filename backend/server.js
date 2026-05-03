require('dotenv').config({ path: './data/config.env' });
const app = require('./app');
const { db } = require('./db/db');
const fs = require('fs');
const path = require('path');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

db();

const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
  console.log(
    `server running on port ${port} in ${process.env.NODE_ENV || 'development'}Mode.`
  );
});

// for handling promise rejection
process.on('unhandledRejection', (err) => {
  console.log(`Error: ${err.message}`);
  console.log('shutting down the server due to unhandled promise rejection');
  server.close(() => {
    process.exit(1);
  });
});
