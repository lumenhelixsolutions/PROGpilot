"use client"

import { useEffect, useState } from "react"
import TopNav from "@/components/top-nav"
import TronBackground from "@/components/tron-background"
import BuildPageClient from "@/components/build-page-client"

// Force dynamic rendering to prevent static generation errors
export const dynamic = "force-dynamic"

export default function BuildPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] flex flex-col">
        <TronBackground />
        <TopNav />
        <main className="mx-auto max-w-6xl p-4 w-full relative z-10">
          <div className="text-center py-8">
            <div className="text-blue-400 font-mono">INITIALIZING BUILD SYSTEMS...</div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <TronBackground />
      <TopNav />
      <main className="mx-auto max-w-6xl p-4 w-full relative z-10">
        <BuildPageClient />
      </main>
    </div>
  )
}
