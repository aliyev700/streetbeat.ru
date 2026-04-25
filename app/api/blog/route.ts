import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Blog from "@/models/blog";

async function dbConnect() {
  if (mongoose.connection.readyState >= 1) return;
  const uri = process.env.MONGODB_URI || process.env.MONGODB || "";
  if (!uri) throw new Error("MONGODB_URI is not defined");
  await mongoose.connect(uri);
}

export async function GET() {
  await dbConnect();
  const posts = await Blog.find({}).sort({ createdAt: -1 });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    
    const newPost = await Blog.create(body);
    return NextResponse.json(newPost);
  } catch (err: any) {
    console.error("Ошибка API:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await dbConnect();
    const { id } = await req.json();
    await Blog.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Ошибка удаления" }, { status: 500 });
  }
}