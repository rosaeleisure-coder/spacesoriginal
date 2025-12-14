import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db/database";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const portfolio = db.prepare(`
      SELECT * FROM portfolios WHERE id = ?
    `).get(params.id);

    if (!portfolio) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    const images = db.prepare(`
      SELECT * FROM portfolio_images WHERE portfolio_id = ? ORDER BY sort_order
    `).all(params.id);

    return NextResponse.json({ ...portfolio, images });
  } catch (error) {
    console.error("Error fetching portfolio:", error);
    return NextResponse.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, category, location, description, area, year, details, images } = body;

    db.prepare(`
      UPDATE portfolios 
      SET title = ?, category = ?, location = ?, description = ?, area = ?, year = ?, details = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, category, location, description, area, year, details, params.id);

    if (images) {
      db.prepare(`DELETE FROM portfolio_images WHERE portfolio_id = ?`).run(params.id);

      const insertImage = db.prepare(`
        INSERT INTO portfolio_images (portfolio_id, image_url, sort_order)
        VALUES (?, ?, ?)
      `);

      images.forEach((url: string, index: number) => {
        insertImage.run(params.id, url, index);
      });
    }

    return NextResponse.json({ message: "Portfolio updated successfully" });
  } catch (error) {
    console.error("Error updating portfolio:", error);
    return NextResponse.json({ error: "Failed to update portfolio" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    db.prepare(`DELETE FROM portfolio_images WHERE portfolio_id = ?`).run(params.id);
    db.prepare(`DELETE FROM portfolios WHERE id = ?`).run(params.id);

    return NextResponse.json({ message: "Portfolio deleted successfully" });
  } catch (error) {
    console.error("Error deleting portfolio:", error);
    return NextResponse.json({ error: "Failed to delete portfolio" }, { status: 500 });
  }
}
