import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();
    const sliders = db
      .prepare("SELECT * FROM slider_images WHERE is_active = 1 ORDER BY order_position ASC")
      .all();
    return NextResponse.json(sliders);
  } catch (error) {
    console.error("Error fetching sliders:", error);
    return NextResponse.json({ error: "Failed to fetch sliders" }, { status: 500 });
  }
}
