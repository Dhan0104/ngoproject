import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default async function AdminPage() {
  const session = await getSession()

  if (!session || session.role !== "admin") {
    redirect("/feed")
  }

  return <AdminDashboard />
}
