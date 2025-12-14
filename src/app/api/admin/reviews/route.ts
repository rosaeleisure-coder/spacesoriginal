import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db/database";

export async function GET() {
  try {
    const reviews = db.prepare("SELECT * FROM reviews ORDER BY created_at DESC").all();
    return NextResponse.json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { client_name, review_text, rating, project_title, published, sort_order } = body;

    const stmt = db.prepare(`
      INSERT INTO reviews (client_name, review_text, rating, project_title, published, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      client_name,
      review_text,
      rating ?? 5,
      project_title ?? null,
      published ? 1 : 0,
      sort_order ?? 0
    );

    return NextResponse.json({ id: result.lastInsertRowid, message: "Review created" });
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}
