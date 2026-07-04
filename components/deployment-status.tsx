"use client"

import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import { Badge } from "@/components/ui/badge"
import TronButton from "@/components/tron-button"

interface DeploymentStatusProps {
  fbConnected: boolean
  targetCount: number
  progCount: number
  missionCount: number
  lastConnection?: string
}

export default function DeploymentStatus({
  fbConnected,
  targetCount,
  progCount,
  missionCount,
  lastConnection,
}: DeploymentStatusProps) {
  const getReadinessLevel = () => {
    if (!fbConnected) return { level: "Not Ready", color: "red", progress: 0 }
    if (targetCount === 0) return { level: "Needs Targets", color: "orange", progress: 25 }
    if (progCount === 0) return { level: "Needs Progs", color: "yellow", progress: 50 }
    if (missionCount === 0) return { level: "Ready to Deploy", color: "green", progress: 75 }
    return { level: "Fully Operational", color: "cyan", progress: 100 }
  }

  const readiness = getReadinessLevel()

  return (
    <TronCard glowColor={readiness.color as any} className="mb-6">
      <TronCardHeader>
        <div className="flex items-center justify-between">
          <TronCardTitle>DEPLOYMENT READINESS</TronCardTitle>
          <Badge
            className={`bg-${readiness.color}-500/20 border-${readiness.color}-400 text-${readiness.color}-300 ${
              readiness.level === "Fully Operational" ? "animate-pulse" : ""
            }`}
          >
            {readiness.level}
          </Badge>
        </div>
      </TronCardHeader>
      <TronCardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <div className={`text-2xl font-mono font-bold ${fbConnected ? "text-green-400" : "text-red-400"}`}>
              {fbConnected ? "✓" : "✗"}
            </div>
            <div className="text-xs text-gray-400">Facebook</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-mono font-bold ${targetCount > 0 ? "text-green-400" : "text-gray-400"}`}>
              {targetCount.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-gray-400">Targets</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-mono font-bold ${progCount > 0 ? "text-green-400" : "text-gray-400"}`}>
              {progCount.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-gray-400">Progs</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-mono font-bold ${missionCount > 0 ? "text-cyan-400" : "text-gray-400"}`}>
              {missionCount.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-gray-400">Missions</div>
          </div>
        </div>

        {!fbConnected && (
          <div className="p-3 border-2 border-red-500/30 bg-red-500/10 rounded-lg mb-4">
            <div className="text-red-400 font-mono font-bold text-sm mb-1">⚠️ FACEBOOK CONNECTION REQUIRED</div>
            <div className="text-red-300 text-sm mb-2">Connect your Facebook account to begin operations</div>
            <TronButton size="sm" asChild>
              <a href="/api/facebook/oauth/start">CONNECT FACEBOOK</a>
            </TronButton>
          </div>
        )}

        {fbConnected && targetCount === 0 && (
          <div className="p-3 border-2 border-orange-500/30 bg-orange-500/10 rounded-lg">
            <div className="text-orange-400 font-mono font-bold text-sm mb-1">📍 ADD TARGET GROUPS</div>
            <div className="text-orange-300 text-sm">Add Facebook groups to target for your operations</div>
          </div>
        )}

        {fbConnected && targetCount > 0 && progCount === 0 && (
          <div className="p-3 border-2 border-yellow-500/30 bg-yellow-500/10 rounded-lg">
            <div className="text-yellow-400 font-mono font-bold text-sm mb-1">🤖 BUILD PROGS FIRST</div>
            <div className="text-yellow-300 text-sm">Create agents in the Build page before deploying missions</div>
          </div>
        )}

        {readiness.level === "Fully Operational" && (
          <div className="p-3 border-2 border-cyan-500/30 bg-cyan-500/10 rounded-lg">
            <div className="text-cyan-400 font-mono font-bold text-sm mb-1">🚀 SYSTEM OPERATIONAL</div>
            <div className="text-cyan-300 text-sm">All systems ready. {missionCount} missions deployed and active.</div>
          </div>
        )}

        {lastConnection && (
          <div className="text-xs text-gray-500 mt-2">
            Last Facebook sync: {new Date(lastConnection).toLocaleString()}
          </div>
        )}
      </TronCardContent>
    </TronCard>
  )
}
