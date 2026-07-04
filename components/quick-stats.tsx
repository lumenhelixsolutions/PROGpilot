"use client"

import type React from "react"

import TronCard, { TronCardContent } from "@/components/tron-card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatItem {
  title: string
  value: string | number
  change: string
  trend: "up" | "down" | "neutral"
  icon: React.ReactNode
}

interface QuickStatsProps {
  stats?: StatItem[]
}

export default function QuickStats({ stats = [] }: QuickStatsProps) {
  // Ensure stats is always an array
  const safeStats = Array.isArray(stats) ? stats : []

  if (safeStats.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <TronCard key={i} glowColor="gray">
            <TronCardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-mono text-slate-500">--</div>
                <div className="text-slate-400 text-sm">No Data</div>
              </div>
            </TronCardContent>
          </TronCard>
        ))}
      </div>
    )
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-400" />
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-400" />
      default:
        return <Minus className="w-4 h-4 text-slate-400" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-400"
      case "down":
        return "text-red-400"
      default:
        return "text-slate-400"
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {safeStats.map((stat, index) => (
        <TronCard key={index} glowColor="cyan">
          <TronCardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-cyan-400">{stat.icon}</div>
              {getTrendIcon(stat.trend)}
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-mono font-bold text-white">{stat.value}</div>
              <div className="text-sm text-cyan-300">{stat.title}</div>
              <div className={`text-xs font-mono ${getTrendColor(stat.trend)}`}>{stat.change}</div>
            </div>
          </TronCardContent>
        </TronCard>
      ))}
    </div>
  )
}
