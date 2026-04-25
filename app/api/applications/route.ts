import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb"; // Проверь, что путь и имя файла совпадает!
import mongoose from "mongoose";

// Схема (убедись, что она не конфликтует с другими)
const ApplicationSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  resume: String,
  status: { type: String, default: "new" }
}, { timestamps: true });

// Инициализация модели с проверкой
const Application = mongoose.models.Application || mongoose.model("Application", ApplicationSchema);

export async function GET() {
  try {
    console.log("--- Начинаю запрос GET /api/applications ---");
    
    await connectDB();
    console.log("--- Подключение к БД успешно ---");

    const data = await Application.find({}).sort({ createdAt: -1 });
    console.log(`--- Найдено записей: ${data.length} ---`);

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("ОШИБКА В GET /api/applications:", err);
    
    // Возвращаем текст ошибки прямо в ответ, чтобы ты увидел его в браузере
    return NextResponse.json({ 
      message: "Ошибка на стороне сервера", 
      error: err.message,
      stack: err.stack 
    }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    
    if (!body.name || !body.phone) {
      return NextResponse.json({ error: "Имя и телефон обязательны" }, { status: 400 });
    }

    const newApp = await Application.create(body);
    return NextResponse.json(newApp, { status: 201 });
  } catch (err: any) {
    console.error("ОШИБКА В POST /api/applications:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}