import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [projects, siteImages] = await Promise.all([
      db.project.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      }),
      db.siteImage.findMany(),
    ]);

    const images: Record<string, string> = {};
    for (const img of siteImages) {
      images[img.key] = img.url;
    }

    return NextResponse.json({ projects, images });
  } catch (err) {
    console.error("[cms GET] error:", err);
    return NextResponse.json(
      { error: "Failed to load CMS content." },
      { status: 500 }
    );
  }
}
