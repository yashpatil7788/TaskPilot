const mongoose = require('mongoose');

let pendingConnection;

async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('MongoDB is not configured');
  if (mongoose.connection.readyState === 1) return mongoose;
  if (!pendingConnection) {
    // Reuse one connection per warm function instance; keep the pool small on Atlas Free.
    pendingConnection = mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 30000,
      serverSelectionTimeoutMS: 10000
    }).finally(() => { pendingConnection = undefined; });
  }
  await pendingConnection;
  return mongoose;
}
module.exports = connectDB;
