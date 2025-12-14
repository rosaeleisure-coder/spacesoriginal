import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db/database";

export async function GET() {
  try {
    const sliders = db
      .prepare("SELECT * FROM slider_images ORDER BY sort_order ASC")
      .all();
    return NextResponse.json(sliders);
  } catch (error) {
    console.error("Error fetching sliders:", error);
    return NextResponse.json({ error: "Failed to fetch sliders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image_url, title, caption } = body;

    const maxOrder = db
      .prepare("SELECT MAX(sort_order) as max FROM slider_images")
      .get() as { max: number | null };
    const nextOrder = (maxOrder?.max || 0) + 1;

    const result = db.prepare(`
      INSERT INTO slider_images (image_url, title, caption, sort_order)
      VALUES (?, ?, ?, ?)
    `).run(image_url, title || "", caption || "", nextOrder);

    return NextResponse.json({ id: result.lastInsertRowid, message: "Slider created" });
  } catch (error) {
    console.error("Error creating slider:", error);
    return NextResponse.json({ error: "Failed to create slider" }, { status: 500 });
  }
}
