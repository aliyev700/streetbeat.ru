import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
  userId: { type: String }, // Теперь не обязательное, как ты и хотел
  email: { type: String, required: true },
  amount: { type: Number, required: true },
  receiptUrl: { type: String, required: true },
  items: { type: Array, default: [] }, // ДОБАВИЛИ ЭТО ПОЛЕ
  status: { 
    type: String, 
    enum: ["pending", "confirmed", "rejected"], 
    default: "pending" 
  },
  createdAt: { type: Date, default: Date.now },
});

// ВАЖНО: Мы используем существующую модель или создаем новую
export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema, "orders");