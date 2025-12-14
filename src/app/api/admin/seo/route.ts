import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();
    const settings = db.prepare("SELECT * FROM seo_settings").all();
    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error fetching SEO settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch SEO settings" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      page_name,
      meta_title,
      meta_description,
      keywords,
      og_title,
      og_description,
      og_image,
    } = body;

    const db = getDb();
    
    const existing = db
      .prepare("SELECT id FROM seo_settings WHERE page_name = ?")
      .get(page_name);

    if (existing) {
      db.prepare(`
        UPDATE seo_settings
        SET meta_title = ?, meta_description = ?, keywords = ?,
            og_title = ?, og_description = ?, og_image = ?
        WHERE page_name = ?
      `).run(
        meta_title,
        meta_description,
        keywords,
        og_title,
        og_description,
        og_image,
        page_name
      );
    } else {
      db.prepare(`
        INSERT INTO seo_settings (page_name, meta_title, meta_description, keywords, og_title, og_description, og_image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        page_name,
        meta_title,
        meta_description,
        keywords,
        og_title,
        og_description,
        og_image
      );
    }

    return NextResponse.json({ message: "SEO settings saved" });
  } catch (error) {
    console.error("Error saving SEO settings:", error);
    return NextResponse.json(
      { error: "Failed to save SEO settings" },
      { status: 500 }
    );
  }
}
