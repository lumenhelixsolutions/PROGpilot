"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"

// Dynamically import TronBackground to avoid SSR issues
const TronBackground = dynamic(() => import("./tron-background"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-blue-900/10 to-black">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(0,255,255,0.03)_25%,rgba(0,255,255,0.03)_26%,transparent_27%,transparent_74%,rgba(0,255,255,0.03)_75%,rgba(0,255,255,0.03)_76%,transparent_77%,transparent)] bg-[length:50px_50px] animate-pulse" />
    </div>
  ),
})

const FallbackBackground = () => (
  <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-blue-900/10 to-black">
    <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(0,255,255,0.03)_25%,rgba(0,255,255,0.03)_26%,transparent_27%,transparent_74%,rgba(0,255,255,0.03)_75%,rgba(0,255,255,0.03)_76%,transparent_77%,transparent)] bg-[length:50px_50px] animate-pulse" />
  </div>
)

export default function SafeTronBackground() {
  const [hasError, setHasError] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || hasError) {
    return <FallbackBackground />
  }

  return (
    <div onError={() => setHasError(true)} style={{ position: "relative" }}>
      <TronBackground />
    </div>
  )
}
