import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db/database";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const blog = db.prepare("SELECT * FROM blogs WHERE id = ?").get(params.id);
    return NextResponse.json(blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Handle publish/unpublish via 'published' boolean
    if (typeof body.published === "boolean") {
      const published_at = body.published ? new Date().toISOString() : null;
      db.prepare("UPDATE blogs SET published = ?, published_at = ? WHERE id = ?")
        .run(body.published ? 1 : 0, published_at, params.id);
      return NextResponse.json({ message: "Blog publication status updated" });
    }

    const {
      title,
      slug,
      excerpt,
      content,
      featured_image,
      published,
      author_id,
    } = body;

    const published_at = published ? new Date().toISOString() : null;

    db.prepare(`
      UPDATE blogs
      SET title = ?, slug = ?, excerpt = ?, content = ?, featured_image = ?,
          published = ?, published_at = ?, author_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title,
      slug,
      excerpt,
      content,
      featured_image ?? null,
      published ? 1 : 0,
      published_at,
      author_id ?? null,
      params.id
    );

    return NextResponse.json({ message: "Blog updated" });
  } catch (error) {
    console.error("Error updating blog:", error);
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    db.prepare("DELETE FROM blogs WHERE id = ?").run(params.id);
    return NextResponse.json({ message: "Blog deleted" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 });
  }
}
