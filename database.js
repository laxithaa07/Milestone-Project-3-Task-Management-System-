const mongoose = require('mongoose');

async function openDatabase() {
  const connection = process.env.MONGO_URI;
  if (!connection) throw new Error('MONGO_URI is missing from the .env file');
  await mongoose.connect(connection);
  console.log('Database connection established');
}

module.exports = openDatabase;
