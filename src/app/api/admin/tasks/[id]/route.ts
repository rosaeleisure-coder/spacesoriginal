import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/database";
import { logActivity } from "@/lib/logger";

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { title, description, status, priority, due_date, assigned_to } = body;

        const db = getDb();

        // Build dynamic update query
        const updates: string[] = [];
        const values: any[] = [];

        if (title !== undefined) { updates.push("title = ?"); values.push(title); }
        if (description !== undefined) { updates.push("description = ?"); values.push(description); }
        if (status !== undefined) { updates.push("status = ?"); values.push(status); }
        if (priority !== undefined) { updates.push("priority = ?"); values.push(priority); }
        if (due_date !== undefined) { updates.push("due_date = ?"); values.push(due_date); }
        if (assigned_to !== undefined) { updates.push("assigned_to = ?"); values.push(assigned_to); }

        values.push(id);

        if (updates.length === 0) {
            return NextResponse.json({ message: "No changes provided" });
        }

        db.prepare(`
      UPDATE tasks 
      SET ${updates.join(", ")}, updated_at = CURRENT_TIMESTAMP 
      WHERE id = ?
    `).run(...values);

        await logActivity('Task Updated', `Updated task ID ${id}`, 'task', Number(id), 1);

        return NextResponse.json({ message: "Task updated" });
    } catch (error) {
        console.error("Error updating task:", error);
        return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const db = getDb();
        db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
        return NextResponse.json({ message: "Task deleted" });
    } catch (error) {
        console.error("Error deleting task:", error);
        return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
    }
}
