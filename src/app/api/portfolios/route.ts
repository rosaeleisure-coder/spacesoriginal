import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();
    
    const portfolios = db.prepare(`
      SELECT p.*, 
        (SELECT image_url FROM portfolio_images WHERE portfolio_id = p.id ORDER BY order_position ASC LIMIT 1) as thumbnail
      FROM portfolios p
      WHERE p.status = 'published'
      ORDER BY p.created_at DESC
    `).all();

    return NextResponse.json(portfolios);
  } catch (error) {
    console.error("Error fetching portfolios:", error);
    return NextResponse.json({ error: "Failed to fetch portfolios" }, { status: 500 });
  }
}
