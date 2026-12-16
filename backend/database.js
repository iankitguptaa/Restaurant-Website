const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/biteroute';

function getMongoUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  if (process.env.MONGO_URI) return process.env.MONGO_URI;
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('mongodb')) {
    return process.env.DATABASE_URL;
  }
  return DEFAULT_URI;
}

let cached = global.__mongooseCache;
if (!cached) {
  cached = { conn: null, promise: null };
  global.__mongooseCache = cached;
}

async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const uri = getMongoUri();
    cached.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
      })
      .then((mongooseInstance) => mongooseInstance)
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = { connectDB, mongoose };
