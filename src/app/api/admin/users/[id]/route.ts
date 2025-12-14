import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";
import bcrypt from "bcryptjs";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { name, email, password, role } = body;

    const db = getDb();

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      db.prepare(`
        UPDATE users
        SET name = ?, email = ?, password = ?, role = ?
        WHERE id = ?
      `).run(name, email, hashedPassword, role, params.id);
    } else {
      db.prepare(`
        UPDATE users
        SET name = ?, email = ?, role = ?
        WHERE id = ?
      `).run(name, email, role, params.id);
    }

    return NextResponse.json({ message: "User updated" });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDb();
    db.prepare("DELETE FROM users WHERE id = ?").run(params.id);
    return NextResponse.json({ message: "User deleted" });
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
