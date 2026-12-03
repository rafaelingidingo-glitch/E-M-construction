import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const images = await db.siteImage.findMany({
      orderBy: [{ section: "asc" }, { label: "asc" }],
    });
    return NextResponse.json({ images });
  } catch (err) {
    console.error("[admin/images GET] error:", err);
    return NextResponse.json(
      { error: "Failed to load site images." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json().catch(() => null);
    const key = typeof body?.key === "string" ? body.key.trim() : "";
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    const alt = typeof body?.alt === "string" ? body.alt.trim() : undefined;

    if (!key || !url) {
      return NextResponse.json(
        { error: "Image key and URL are required." },
        { status: 400 }
      );
    }

    if (
      !url.startsWith("/") &&
      !url.startsWith("https://") &&
      !url.startsWith("http://")
    ) {
      return NextResponse.json(
        { error: "Image URL must start with /, http://, or https://." },
        { status: 400 }
      );
    }

    const existing = await db.siteImage.findUnique({ where: { key } });
    if (!existing) {
      return NextResponse.json(
        { error: "Site image slot not found." },
        { status: 404 }
      );
    }

    const updated = await db.siteImage.update({
      where: { key },
      data: {
        url,
        ...(alt !== undefined && alt ? { alt: alt.slice(0, 200) } : {}),
      },
    });

    return NextResponse.json({ image: updated });
  } catch (err) {
    console.error("[admin/images PATCH] error:", err);
    return NextResponse.json(
      { error: "Failed to update site image." },
      { status: 500 }
    );
  }
}
