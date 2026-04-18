import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb"; // Импортируем именно connectDB
import mongoose from "mongoose";

export async function POST(req: Request) {
  try {
    // 1. Подключаемся к базе
    await connectDB();

    const body = await req.json();

    // 2. Создаем временную схему/модель, если у тебя нет файла модели Order
    // Это позволит сохранить данные прямо сейчас без ошибок импорта
    const PaymentSchema = mongoose.models.Payment || mongoose.model("Payment", new mongoose.Schema({
      userId: String,
      email: String,
      amount: Number,
      receiptUrl: String,
      status: { type: String, default: "pending" },
      createdAt: { type: Date, default: Date.now }
    }));

    // 3. Сохраняем данные
    const newPayment = await PaymentSchema.create({
      userId: body.userId,
      email: body.email,
      amount: body.amount,
      receiptUrl: body.receiptUrl,
    });

    return NextResponse.json({ success: true, data: newPayment });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "Ошибка сервера при сохранении" },
      { status: 500 }
    );
  }
}