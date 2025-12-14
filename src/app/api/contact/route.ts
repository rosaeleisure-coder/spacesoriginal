import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";
import { logActivity } from "@/lib/logger";
import { sendEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, inquiry_type, source } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const db = getDb();
    const result = db.prepare(`
      INSERT INTO inquiries (name, email, phone, message, inquiry_type, status, source)
      VALUES (?, ?, ?, ?, ?, 'new', ?)
    `).run(name, email, phone || null, message, inquiry_type || 'general', source || 'Direct');

    const inquiryId = result.lastInsertRowid;

    await logActivity('New Inquiry', `New inquiry from ${name} (${inquiry_type})`, 'inquiry', Number(inquiryId));

    return NextResponse.json({
      success: true,
      id: inquiryId
    });
  } catch (error) {
    console.error("Error submitting inquiry:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry: " + (error as Error).message },
      { status: 500 }
    );
  }
}