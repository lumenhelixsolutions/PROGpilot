import { redirect } from "next/navigation"
import { getSession } from "@/lib/simple-auth"
import TopNav from "@/components/top-nav"
import AboutClient from "@/components/about-client"

export const dynamic = "force-dynamic"

export default async function AboutPage() {
  const session = await getSession()
  if (!session) redirect("/auth")

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Static grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>

      <TopNav />

      <main className="relative z-10 mx-auto max-w-6xl p-6">
        <AboutClient />
      </main>
    </div>
  )
}
