"use client"

import TopNav from "@/components/top-nav"
import TronBackground from "@/components/tron-background"
import ObservePageClient from "@/components/observe-page-client"

// Force dynamic rendering to prevent static generation errors
export const dynamic = "force-dynamic"

export default function ObservePage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <TronBackground />
      <TopNav />
      <main className="mx-auto max-w-6xl p-4 w-full relative z-10">
        <ObservePageClient />
      </main>
    </div>
  )
}
