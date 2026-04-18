import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const BLOG_PATH = path.join(process.cwd(), "data", "blog_posts.json");

function readBlogs() {
  try {
    if (!fs.existsSync(BLOG_PATH)) {
      const dir = path.dirname(BLOG_PATH);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(BLOG_PATH, "[]");
      return [];
    }
    return JSON.parse(fs.readFileSync(BLOG_PATH, "utf-8"));
  } catch { return []; }
}

export async function GET() {
  return NextResponse.json(readBlogs());
}

export async function POST(req: Request) {
  const body = await req.json();
  const posts = readBlogs();
  const newPost = { 
    ...body, 
    _id: Date.now().toString(), 
    createdAt: new Date().toISOString() 
  };
  posts.unshift(newPost);
  fs.writeFileSync(BLOG_PATH, JSON.stringify(posts, null, 2));
  return NextResponse.json(newPost, { status: 201 });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  let posts = readBlogs();
  posts = posts.filter((p: any) => p._id !== id);
  fs.writeFileSync(BLOG_PATH, JSON.stringify(posts, null, 2));
  return NextResponse.json({ success: true });
}