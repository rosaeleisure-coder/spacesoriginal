import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";
import { logActivity } from "@/lib/logger";
import { sendEmail } from "@/lib/email";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status } = body;

    const db = getDb();

    db.prepare(`
      UPDATE inquiries 
      SET status = ?
      WHERE id = ?
    `).run(status, params.id);

    await logActivity('Inquiry Updated', `Updated inquiry ID ${params.id} to ${status}`, 'inquiry', Number(params.id), 1);

    // Send notification email if status is "contacted" or "meeting"
    if (status === 'contacted') {
      // Need to fetch email first - this is a bit expensive but okay for low volume
      const db = getDb();
      const inquiry = db.prepare('SELECT email, name FROM inquiries WHERE id = ?').get(params.id) as { email: string, name: string };

      if (inquiry) {
        await sendEmail({
          to: inquiry.email,
          subject: 'Update from Spaces & Stories',
          html: `<p>Hi ${inquiry.name},</p><p>Thanks for reaching out! Our team has received your inquiry and will be in touch shortly.</p>`
        });
      }
    }

    return NextResponse.json({ message: "Inquiry updated successfully" });
  } catch (error) {
    console.error("Error updating inquiry:", error);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}
