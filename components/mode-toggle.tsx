"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getAppMode, setAppMode, type AppMode } from "@/lib/demo"

export default function ModeToggle() {
  const [mode, setMode] = useState<AppMode>("demo")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setMode(getAppMode())
  }, [])

  const toggleMode = () => {
    const newMode: AppMode = mode === "demo" ? "beta" : "demo"
    setMode(newMode)
    setAppMode(newMode)
    // Reload to apply mode changes
    window.location.reload()
  }

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs border-cyan-400/50 text-cyan-400 bg-cyan-400/10">
          LOADING...
        </Badge>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Badge
        variant="outline"
        className={`text-xs font-mono transition-all duration-300 ${
          mode === "demo"
            ? "border-green-400/50 text-green-400 bg-green-400/10"
            : "border-orange-400/50 text-orange-400 bg-orange-400/10"
        }`}
      >
        {mode === "demo" ? "DEMO MODE" : "BETA MODE"}
      </Badge>
      <Button
        onClick={toggleMode}
        variant="ghost"
        size="sm"
        className="h-6 px-2 text-xs font-mono text-cyan-300 hover:text-cyan-100 hover:bg-cyan-500/10 transition-all duration-300"
      >
        SWITCH TO {mode === "demo" ? "BETA" : "DEMO"}
      </Button>
    </div>
  )
}
