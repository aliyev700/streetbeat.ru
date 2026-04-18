import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
 
const FILE_PATH = path.join(process.cwd(), "data", "applications.json");
 
function readData() {
  try {
    if (!fs.existsSync(FILE_PATH)) {
      const dir = path.dirname(FILE_PATH);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(FILE_PATH, "[]");
      return [];
    }
    return JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  } catch { return []; }
}
 
export async function GET() {
  return NextResponse.json(readData());
}
 
export async function POST(req: Request) {
  const body = await req.json();
  const items = readData();
  const newItem = {
    ...body,
    _id: Date.now().toString(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  items.unshift(newItem);
  fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2));
  return NextResponse.json(newItem, { status: 201 });
}
 
export async function DELETE(req: Request) {
  const { id } = await req.json();
  let items = readData();
  items = items.filter((i: any) => i._id !== id);
  fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2));
  return NextResponse.json({ success: true });
}