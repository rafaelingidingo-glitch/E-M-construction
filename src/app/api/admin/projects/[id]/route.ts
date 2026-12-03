import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const ALLOWED_CATEGORIES = ["Residential", "Commercial", "Civil Works"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const body = await request.json().catch(() => null);
    const data: Record<string, unknown> = {};

    if (typeof body?.name === "string") {
      const name = body.name.trim();
      if (!name || name.length > 140) {
        return NextResponse.json(
          { error: "Project title is required (max 140 characters)." },
          { status: 400 }
        );
      }
      data.name = name;
    }

    if (typeof body?.location === "string") {
      data.location = body.location.trim().slice(0, 120) || "Tanzania";
    }

    if (typeof body?.category === "string") {
      if (!ALLOWED_CATEGORIES.includes(body.category.trim())) {
        return NextResponse.json(
          { error: "Invalid project category." },
          { status: 400 }
        );
      }
      data.category = body.category.trim();
    }

    if (typeof body?.note === "string") {
      const note = body.note.trim();
      if (!note || note.length > 2000) {
        return NextResponse.json(
          { error: "Project description is required (max 2000 characters)." },
          { status: 400 }
        );
      }
      data.note = note;
    }

    if (body?.image !== undefined) {
      data.image =
        typeof body.image === "string" && body.image.trim()
          ? body.image.trim()
          : null;
    }

    if (body?.video !== undefined) {
      data.video =
        typeof body.video === "string" && body.video.trim()
          ? body.video.trim()
          : null;
    }

    if (typeof body?.published === "boolean") {
      data.published = body.published;
    }

    if (typeof body?.sortOrder === "number" && Number.isFinite(body.sortOrder)) {
      data.sortOrder = Math.trunc(body.sortOrder);
    }

    const project = await db.project.update({
      where: { id },
      data,
    });

    return NextResponse.json({ project });
  } catch (err) {
    console.error("[admin/projects PATCH] error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    await db.project.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin/projects DELETE] error:", err);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
