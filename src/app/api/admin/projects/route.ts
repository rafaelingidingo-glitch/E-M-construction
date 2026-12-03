import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const ALLOWED_CATEGORIES = ["Residential", "Commercial", "Civil Works"];

function toSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
  return `${base || "project"}-${Date.now().toString(36)}`;
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const projects = await db.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ projects });
  } catch (err) {
    console.error("[admin/projects GET] error:", err);
    return NextResponse.json(
      { error: "Failed to load projects." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const location =
      typeof body?.location === "string" && body.location.trim()
        ? body.location.trim()
        : "Tanzania";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const note = typeof body?.note === "string" ? body.note.trim() : "";
    const image =
      typeof body?.image === "string" && body.image.trim()
        ? body.image.trim()
        : null;
    const video =
      typeof body?.video === "string" && body.video.trim()
        ? body.video.trim()
        : null;
    const published =
      typeof body?.published === "boolean" ? body.published : true;

    if (!name || name.length > 140) {
      return NextResponse.json(
        { error: "Project title is required (max 140 characters)." },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { error: "Please select a valid category (Residential, Commercial, or Civil Works)." },
        { status: 400 }
      );
    }

    if (!note || note.length > 2000) {
      return NextResponse.json(
        { error: "Project description is required (max 2000 characters)." },
        { status: 400 }
      );
    }

    if (!image && !video) {
      return NextResponse.json(
        { error: "Please upload an image or video for the project." },
        { status: 400 }
      );
    }

    const minOrder = await db.project.aggregate({
      _min: { sortOrder: true },
    });
    const nextOrder = (minOrder._min.sortOrder ?? 1) - 1;

    const project = await db.project.create({
      data: {
        slug: toSlug(name),
        name,
        location: location.slice(0, 120),
        category,
        image,
        video,
        note,
        published,
        sortOrder: nextOrder,
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error("[admin/projects POST] error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
