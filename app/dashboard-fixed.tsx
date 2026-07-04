"use client"
import SimpleBackground from "@/components/simple-background"
import TopNav from "@/components/top-nav"
import DashboardClient from "@/components/dashboard-client"

export default function DashboardFixed() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SimpleBackground />
      <TopNav />
      <main className="mx-auto max-w-6xl p-4 grid gap-6 w-full relative z-10">
        <DashboardClient
          serverData={{
            identities: 3,
            stances: 3,
            progs: 3,
            missions: 2,
            targets: 5,
            running: 1,
            connections: 2,
            recentActivity: [],
          }}
          isDemo={true}
        />
      </main>
    </div>
  )
}
