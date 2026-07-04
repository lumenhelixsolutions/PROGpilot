"use client"

import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bot, Activity, Target, Zap } from "lucide-react"

interface AgentPerformanceProps {
  isDemo: boolean
}

export default function AgentPerformance({ isDemo }: AgentPerformanceProps) {
  const demoAgents = [
    {
      id: "1",
      name: "MAGA Warrior",
      status: "active",
      engagement: 94,
      targets: 15,
      success: 87,
      lastActive: "2 min ago",
    },
    {
      id: "2",
      name: "Silent Observer",
      status: "active",
      engagement: 78,
      targets: 8,
      success: 92,
      lastActive: "5 min ago",
    },
    {
      id: "3",
      name: "Meme Warrior",
      status: "paused",
      engagement: 156,
      targets: 23,
      success: 76,
      lastActive: "1 hour ago",
    },
  ]

  const betaAgents: any[] = []

  const agents = isDemo ? demoAgents : betaAgents

  if (agents.length === 0) {
    return (
      <TronCard glowColor="orange">
        <TronCardHeader>
          <TronCardTitle>
            <Bot className="w-5 h-5 mr-2" />
            AGENT PERFORMANCE
          </TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <div className="text-center py-8">
            <Bot className="w-12 h-12 mx-auto text-slate-500 mb-4" />
            <p className="text-slate-400 font-mono">NO ACTIVE AGENTS</p>
            <p className="text-slate-500 text-sm mt-2">Deploy agents to see performance metrics</p>
          </div>
        </TronCardContent>
      </TronCard>
    )
  }

  return (
    <TronCard glowColor="orange">
      <TronCardHeader>
        <TronCardTitle>
          <Bot className="w-5 h-5 mr-2" />
          AGENT PERFORMANCE
        </TronCardTitle>
      </TronCardHeader>
      <TronCardContent>
        <div className="space-y-4">
          {agents.map((agent) => (
            <div key={agent.id} className="p-4 border border-orange-500/30 rounded-lg bg-orange-500/5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-orange-300">{agent.name}</h4>
                    <p className="text-xs text-orange-500">Last active: {agent.lastActive}</p>
                  </div>
                </div>
                <Badge
                  className={
                    agent.status === "active"
                      ? "bg-green-500/20 border-green-400 text-green-300 animate-pulse"
                      : "bg-yellow-500/20 border-yellow-400 text-yellow-300"
                  }
                >
                  {agent.status.toUpperCase()}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Activity className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-blue-300">ENGAGEMENT</span>
                  </div>
                  <div className="text-lg font-mono text-blue-400">{agent.engagement}%</div>
                  <Progress value={agent.engagement} className="h-1 mt-1" />
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Target className="w-3 h-3 text-purple-400" />
                    <span className="text-xs text-purple-300">TARGETS</span>
                  </div>
                  <div className="text-lg font-mono text-purple-400">{agent.targets}</div>
                  <div className="h-1 mt-1 bg-purple-500/20 rounded-full">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${Math.min((agent.targets / 30) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Zap className="w-3 h-3 text-green-400" />
                    <span className="text-xs text-green-300">SUCCESS</span>
                  </div>
                  <div className="text-lg font-mono text-green-400">{agent.success}%</div>
                  <Progress value={agent.success} className="h-1 mt-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </TronCardContent>
    </TronCard>
  )
}
