import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Payment from "@/models/Payment";
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function GET() {
  try {
    await connectDB();
    const payments = await Payment.find({}).sort({ createdAt: -1 });
    return NextResponse.json(payments);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { email, amount, receiptUrl, items, userId } = body;


    const newPayment = await Payment.create({
      email,
      amount: Number(amount),
      receiptUrl,
      items: items || [],
      status: "pending",
      userId: userId || "guest_" + Date.now(), 
    });

   
   
    if (resend && email) {
      try {
        await resend.emails.send({
          from: 'StreetBeat <onboarding@resend.dev>', 
          to: email, 
          subject: 'Заказ получен! 🔥',
          html: `<h1>Привет!</h1><p>Мы получили твой чек на сумму ${amount} ₽. Проверим его в ближайшее время!</p>`
        });
        console.log("✉️ Письмо о получении заказа отправлено на:", email);
      } catch (mailError) {
        console.error("❌ Ошибка Resend:", mailError);
      }
    } else {
      console.log("⚠️ Письмо не отправлено: проверь RESEND_API_KEY в .env.local");
    }

  
    return NextResponse.json(newPayment, { status: 201 });

  } catch (error: any) {
    console.error("❌ КРИТИЧЕСКАЯ ОШИБКА В POST:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, status } = await req.json();
    const updated = await Payment.findByIdAndUpdate(id, { status }, { new: true });
    
    if (status === "confirmed" && resend && updated?.email) {
      try {
        await resend.emails.send({
          from: 'StreetBeat <onboarding@resend.dev>',
          to: updated.email,
          subject: 'Заказ подтвержден! 🔥',
          html: `<h1>Ура!</h1><p>Твой заказ в StreetBeat на сумму ${updated.amount} ₽ подтвержден и готовится к отправке!</p>`
        });
        console.log("✉️ Письмо о подтверждении отправлено!");
      } catch (e) { 
        console.log("Ошибка почты в PATCH"); 
      }
    }
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}