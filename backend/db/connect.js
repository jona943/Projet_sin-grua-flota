const mongoose = require('mongoose');

const globalCache = global.__mongooseCache || { conn: null, promise: null };
global.__mongooseCache = globalCache;

async function connectDB() {
  if (globalCache.conn && mongoose.connection.readyState === 1) {
    return globalCache.conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Falta configurar la variable de entorno MONGODB_URI');
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(uri, { bufferCommands: false })
      .then((m) => m)
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}

module.exports = { connectDB };
