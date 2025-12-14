import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { client_name, review_text, rating, project_type, is_featured } = body;

    const db = getDb();
    db.prepare(`
      UPDATE reviews
      SET client_name = ?, review_text = ?, rating = ?, project_type = ?, is_featured = ?
      WHERE id = ?
    `).run(client_name, review_text, rating, project_type, is_featured ? 1 : 0, params.id);

    return NextResponse.json({ message: "Review updated" });
  } catch (error) {
    console.error("Error updating review:", error);
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDb();
    db.prepare("DELETE FROM reviews WHERE id = ?").run(params.id);
    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    console.error("Error deleting review:", error);
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
