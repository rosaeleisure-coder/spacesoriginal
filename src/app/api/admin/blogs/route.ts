import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();
    const blogs = db.prepare("SELECT * FROM blogs ORDER BY created_at DESC").all();
    return NextResponse.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      slug,
      excerpt,
      content,
      featured_image,
      published,
    } = body;

    const db = getDb();
    const published_at = published ? new Date().toISOString() : null;

    const result = db.prepare(`
      INSERT INTO blogs (title, slug, excerpt, content, featured_image, published, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      title,
      slug,
      excerpt,
      content,
      featured_image,
      published ? 1 : 0,
      published_at
    );

    return NextResponse.json({ id: result.lastInsertRowid, message: "Blog created" });
  } catch (error) {
    console.error("Error creating blog:", error);
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 });
  }
}
