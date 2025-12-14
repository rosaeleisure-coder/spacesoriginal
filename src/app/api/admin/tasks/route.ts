import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";
import { logActivity } from "@/lib/logger";

export async function GET() {
    try {
        const db = getDb();
        const tasks = db
            .prepare(`
        SELECT t.*, u.name as assignee_name 
        FROM tasks t 
        LEFT JOIN users u ON t.assigned_to = u.id 
        ORDER BY t.created_at DESC
      `)
            .all();
        return NextResponse.json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title, description, priority, due_date, assigned_to } = body;

        const db = getDb();
        const result = db.prepare(`
      INSERT INTO tasks (title, description, priority, due_date, assigned_to)
      VALUES (?, ?, ?, ?, ?)
    `).run(title, description, priority, due_date, assigned_to || null);

        const taskId = result.lastInsertRowid;

        // Log activity (assuming admin user ID 1 for now if not available in session here, 
        // or we need to extract from session. For now passing 1 as system/admin action)
        await logActivity('Task Created', `Created task: ${title}`, 'task', Number(taskId), 1);

        return NextResponse.json({ id: taskId, message: "Task created" });
    } catch (error) {
        console.error("Error creating task:", error);
        return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
    }
}
