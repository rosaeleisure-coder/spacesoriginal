import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { is_active } = body;

    const db = getDb();
    db.prepare("UPDATE slider_images SET is_active = ? WHERE id = ?").run(
      is_active,
      params.id
    );

    return NextResponse.json({ message: "Slider updated" });
  } catch (error) {
    console.error("Error updating slider:", error);
    return NextResponse.json({ error: "Failed to update slider" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDb();
    db.prepare("DELETE FROM slider_images WHERE id = ?").run(params.id);
    return NextResponse.json({ message: "Slider deleted" });
  } catch (error) {
    console.error("Error deleting slider:", error);
    return NextResponse.json({ error: "Failed to delete slider" }, { status: 500 });
  }
}
