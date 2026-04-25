import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI не определен");
}

let cached = (global as any).mongoose || { conn: null, promise: null };

// Имя функции должно совпадать с тем, что ты импортируешь!
export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 15000,
      family: 4, 
    };

    console.log("=> Подключение к MongoDB...");
    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((m) => {
      console.log("=> База подключена!");
      return m;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}