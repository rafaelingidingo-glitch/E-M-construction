import { db } from "@/lib/db";
import { IMAGES, PROJECTS, type Project } from "@/lib/site-data";
import { SiteShell } from "@/components/site/site-shell";

export const dynamic = "force-dynamic";

export default async function Page() {
  let projects: Project[] = PROJECTS;
  let images: Record<string, string> = { ...IMAGES };

  try {
    const [dbProjects, dbImages] = await Promise.all([
      db.project.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      }),
      db.siteImage.findMany(),
    ]);

    if (dbProjects.length > 0) {
      projects = dbProjects.map((p) => ({
        id: p.id,
        name: p.name,
        location: p.location,
        category: p.category,
        image: p.image ?? undefined,
        video: p.video ?? undefined,
        note: p.note,
      }));
    }

    if (dbImages.length > 0) {
      const merged: Record<string, string> = { ...IMAGES };
      for (const img of dbImages) {
        merged[img.key] = img.url;
      }
      images = merged;
    }
  } catch (err) {
    console.error("[home] failed to load CMS data, falling back to defaults:", err);
  }

  return <SiteShell initialProjects={projects} initialImages={images} />;
}
