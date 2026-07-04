import { redirect } from "next/navigation"
import { getSession } from "@/lib/simple-auth"
import TopNav from "@/components/top-nav"
import DashboardClient from "@/components/dashboard-client"
import { isDbConfigured, safeDbOperation, getDb } from "@/lib/db"
import { getDemoUser, getAppMode } from "@/lib/demo"
import { ensureTablesExist } from "@/lib/db-init"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const session = await getSession()
  if (!session) redirect("/auth")

  const mode = getAppMode()
  const isDemo = mode === "demo"

  let serverData = {
    identities: 0,
    stances: 0,
    progs: 0,
    missions: 0,
    targets: 0,
    running: 0,
    connections: 0,
    recentActivity: [],
  }

  if (!isDemo && isDbConfigured()) {
    const user = getDemoUser()

    serverData = await safeDbOperation(async () => {
      await ensureTablesExist()
      const sql = getDb()

      const [identities, stances, progs, missions, targets, connections, recentActivity] = await Promise.all([
        sql<any[]>`SELECT COUNT(*) as count FROM identities WHERE user_id = ${user.userId}`,
        sql<any[]>`SELECT COUNT(*) as count FROM stances WHERE user_id = ${user.userId}`,
        sql<any[]>`SELECT COUNT(*) as count FROM progs WHERE user_id = ${user.userId}`,
        sql<any[]>`SELECT COUNT(*) as count FROM missions WHERE user_id = ${user.userId}`,
        sql<any[]>`SELECT COUNT(*) as count FROM target_entities WHERE user_id = ${user.userId}`,
        sql<any[]>`SELECT COUNT(*) as count FROM social_connections WHERE user_id = ${user.userId}`,
        sql<any[]>`
          SELECT m.name as mission_name, p.name as prog_name, m.status, m.updated_at
          FROM missions m
          LEFT JOIN progs p ON m.prog_id = p.id
          WHERE m.user_id = ${user.userId}
          ORDER BY m.updated_at DESC
          LIMIT 5
        `,
      ])

      const runningMissions = await sql<any[]>`
        SELECT COUNT(*) as count FROM missions 
        WHERE user_id = ${user.userId} AND status = 'running'
      `

      return {
        identities: identities[0]?.count || 0,
        stances: stances[0]?.count || 0,
        progs: progs[0]?.count || 0,
        missions: missions[0]?.count || 0,
        targets: targets[0]?.count || 0,
        running: runningMissions[0]?.count || 0,
        connections: connections[0]?.count || 0,
        recentActivity: recentActivity || [],
      }
    }, serverData)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Static grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>

      <TopNav />

      <main className="relative z-10 mx-auto max-w-6xl p-4 grid gap-6 w-full">
        <DashboardClient serverData={serverData} isDemo={isDemo} />
      </main>
    </div>
  )
}
