import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    // Создаем или берем модель заказа
    const Order = mongoose.models.Order || mongoose.model("Order", new mongoose.Schema({
      customerEmail: String,
      totalAmount: Number,
      receiptUrl: String,
      items: Array,
      status: { type: String, default: "pending" },
      createdAt: { type: Date, default: Date.now }
    }));

    const newOrder = await Order.create({
      customerEmail: body.email,
      totalAmount: Number(body.amount),
      receiptUrl: body.receiptUrl,
      items: body.items || [], // Сохраняем и товары тоже
    });

    return NextResponse.json({ success: true, id: newOrder._id });
  } catch (error: any) {
    console.error("CRITICAL DATABASE ERROR:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}