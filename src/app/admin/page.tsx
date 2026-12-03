import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    return redirect("/admin/login");
  }

  const [projects, images] = await Promise.all([
    db.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    db.siteImage.findMany({
      orderBy: [{ section: "asc" }, { label: "asc" }],
    }),
  ]);

  return (
    <AdminDashboard
      initialUser={user}
      initialProjects={projects}
      initialImages={images}
    />
  );
}
