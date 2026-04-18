import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  email: { type: String, required: true },
  amount: { type: Number, required: true },
  receiptUrl: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["pending", "confirmed", "rejected"], 
    default: "pending" 
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);