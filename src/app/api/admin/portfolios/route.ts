import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();

    const portfolios = db.prepare(`
      SELECT 
        p.*,
        (SELECT image_url FROM portfolio_images WHERE portfolio_id = p.id ORDER BY sort_order LIMIT 1) as featured_image,
        (SELECT COUNT(*) FROM portfolio_images WHERE portfolio_id = p.id) as image_count
      FROM portfolios p
      ORDER BY p.created_at DESC
    `).all();

    return NextResponse.json(portfolios);
  } catch (error) {
    console.error("Error fetching portfolios:", error);
    return NextResponse.json({ error: "Failed to fetch portfolios" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, category, location, description, area, year, details, images, youtube_url } = body;

    const db = getDb();

    const result = db.prepare(`
      INSERT INTO portfolios (title, category, location, description, area, year, details, youtube_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, category, location, description, area, year, details, youtube_url);

    const portfolioId = result.lastInsertRowid;

    if (images && images.length > 0) {
      const insertImage = db.prepare(`
        INSERT INTO portfolio_images (portfolio_id, image_url, sort_order)
        VALUES (?, ?, ?)
      `);

      images.forEach((image_url: string, index: number) => {
        insertImage.run(portfolioId, image_url, index);
      });
    }

    return NextResponse.json({ id: portfolioId, message: "Portfolio created successfully" });
  } catch (error) {
    console.error("Error creating portfolio:", error);
    return NextResponse.json({ error: "Failed to create portfolio" }, { status: 500 });
  }
}
