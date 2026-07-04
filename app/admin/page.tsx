import { getSession, getAllUsers } from "@/lib/simple-auth"
import { redirect } from "next/navigation"
import UserManagement from "@/components/user-management"

export default async function AdminPage() {
  const user = await getSession()

  if (!user || user.role !== "super_admin") {
    redirect("/")
  }

  const users = await getAllUsers()

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-wider">ADMIN CONTROL CENTER</h1>
          <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-blue-400"></div>
        </div>

        <UserManagement initialUsers={users} currentUser={user} />
      </div>
    </div>
  )
}
