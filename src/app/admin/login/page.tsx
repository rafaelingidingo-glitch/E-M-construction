import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const user = await getSessionUser();
  if (user && (user.role === "ADMIN" || user.role === "SUPER_ADMIN")) {
    redirect("/admin");
  }

  return <AdminLoginForm />;
}
