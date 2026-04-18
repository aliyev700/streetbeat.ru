import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI не определен");
}

let cached = (global as any).mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 15000, // Увеличиваем до 15 секунд
      family: 4, // ПРИНУДИТЕЛЬНО IPv4 (это решает 90% проблем в Баку)
    };

    console.log("=> Попытка установить соединение с IPv4...");
    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((m) => {
      console.log("=> УСПЕХ: База StreetBeat подключена!");
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}