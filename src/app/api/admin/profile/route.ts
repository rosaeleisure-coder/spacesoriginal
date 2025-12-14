import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { getDb } from "@/lib/db/database";
import bcrypt from "bcryptjs";

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { name, currentPassword, newPassword } = body;
        const db = getDb();

        if (newPassword) {
            // If changing password, verify current password
            const user = db.prepare("SELECT password FROM users WHERE email = ?").get(session.user.email) as any;

            const isValid = await bcrypt.compare(currentPassword, user.password);
            if (!isValid) {
                return NextResponse.json({ error: "Incorrect current password" }, { status: 400 });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);
            db.prepare("UPDATE users SET name = ?, password = ?, updated_at = CURRENT_TIMESTAMP WHERE email = ?")
                .run(name, hashedPassword, session.user.email);
        } else {
            // Just update name
            db.prepare("UPDATE users SET name = ?, updated_at = CURRENT_TIMESTAMP WHERE email = ?")
                .run(name, session.user.email);
        }

        return NextResponse.json({ message: "Profile updated" });
    } catch (error) {
        console.error("Profile update error:", error);
        return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
    }
}
