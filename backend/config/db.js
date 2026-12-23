const mongoose = require('mongoose');

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 15000,
    maxPoolSize: 10
  });
  console.log('MongoDB connected');
}

module.exports = connectDB;
