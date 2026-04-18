








import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
 
const FILE_PATH = path.join(process.cwd(), "data", "shoes.json");
 
function readData() {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];
    return JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  } catch { return []; }
}
 
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const items = readData();
  const item = items.find((i: any) => i._id === params.id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}