import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  brand:    { type: String, default: "" },
  price:    { type: Number, required: true },
  image:    { type: String, default: "" },
  category: { type: String, default: "Кроссовки" },
  stock:    { type: Number, default: 0 },
  status:   { type: String, default: "active" },
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

export async function GET() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 });
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const product = await Product.create(body);
  return NextResponse.json(product, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  await connectDB();
  const { id } = await req.json();
  await Product.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}