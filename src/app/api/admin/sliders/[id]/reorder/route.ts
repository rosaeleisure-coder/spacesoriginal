import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { direction } = body;

    const db = getDb();
    const current = db
      .prepare("SELECT order_position FROM slider_images WHERE id = ?")
      .get(params.id) as { order_position: number };

    if (!current) {
      return NextResponse.json({ error: "Slider not found" }, { status: 404 });
    }

    const targetPosition =
      direction === "up"
        ? current.order_position - 1
        : current.order_position + 1;

    const target = db
      .prepare("SELECT id FROM slider_images WHERE order_position = ?")
      .get(targetPosition) as { id: number } | undefined;

    if (target) {
      db.prepare("UPDATE slider_images SET order_position = ? WHERE id = ?").run(
        targetPosition,
        params.id
      );
      db.prepare("UPDATE slider_images SET order_position = ? WHERE id = ?").run(
        current.order_position,
        target.id
      );
    }

    return NextResponse.json({ message: "Order updated" });
  } catch (error) {
    console.error("Error reordering slider:", error);
    return NextResponse.json({ error: "Failed to reorder slider" }, { status: 500 });
  }
}
