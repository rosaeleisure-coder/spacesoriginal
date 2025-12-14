import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
  try {
    const db = getDb();

    const inquiries = db.prepare(`
      SELECT * FROM inquiries 
      ORDER BY created_at DESC
    `).all();

    return NextResponse.json(inquiries);
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    const db = getDb();

    const result = db.prepare(`
      INSERT INTO inquiries (name, email, phone, message)
      VALUES (?, ?, ?, ?)
    `).run(name, email, phone || null, message);

    return NextResponse.json({ id: result.lastInsertRowid, message: "Inquiry submitted successfully" });
  } catch (error) {
    console.error("Error creating inquiry:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
