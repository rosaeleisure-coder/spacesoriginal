import { getDb } from "./db/database";

export async function logActivity(
    action: string,
    details: string,
    entityType?: string,
    entityId?: number,
    userId?: number // Optional, if we can grab session user
) {
    try {
        const db = getDb();

        // Check if activity_logs table exists to avoid errors during migration/init
        // (Ideally this is handled by database init, but good for safety)

        db.prepare(`
      INSERT INTO activity_logs (user_id, action, details, entity_type, entity_id, created_at)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).run(userId || null, action, details, entityType || null, entityId || null);

    } catch (error) {
        console.error("Failed to log activity:", error);
        // Don't throw, we don't want logging to break the main flow
    }
}
