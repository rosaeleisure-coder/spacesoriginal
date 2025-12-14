import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";

export async function GET() {
    try {
        const db = getDb();

        // Join with users table to get user names
        const logs = db.prepare(`
      SELECT 
        l.id, 
        l.action, 
        l.details, 
        l.entity_type, 
        l.created_at,
        u.name as user_name
      FROM activity_logs l
      LEFT JOIN users u ON l.user_id = u.id
      ORDER BY l.created_at DESC
      LIMIT 100
    `).all();

        return NextResponse.json(logs);
    } catch (error) {
        console.error("Error fetching logs:", error);
        return NextResponse.json({ error: "Failed to fetch logs" }, { status: 500 });
    }
}
