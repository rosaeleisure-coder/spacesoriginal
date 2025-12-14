import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDb();
    
    const portfolio = db
      .prepare("SELECT * FROM portfolios WHERE id = ? AND status = 'published'")
      .get(params.id);

    if (!portfolio) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    const images = db
      .prepare("SELECT * FROM portfolio_images WHERE portfolio_id = ? ORDER BY order_position ASC")
      .all(params.id);

    return NextResponse.json({ ...portfolio, images });
  } catch (error) {
    console.error("Error fetching portfolio:", error);
    return NextResponse.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}
