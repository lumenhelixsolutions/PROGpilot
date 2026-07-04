"use client"

import { useState, useEffect } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, Target, Activity, Users, MessageSquare, TrendingUp, AlertTriangle } from "lucide-react"

// Demo data for counter-propaganda targets
const DEMO_TARGETS = [
  {
    id: "1",
    name: "Fascist Recruitment Network",
    description: "Coordinated network spreading extremist recruitment content",
    platform: "facebook",
    type: "group",
    threat_level: "high",
    activity: 87,
    engagement: 34,
    sentiment: "negative",
    lastUpdate: new Date(Date.now() - 300000).toISOString(),
    status: "monitoring",
  },
  {
    id: "2",
    name: "Misinformation Bot Farm",
    description: "Automated accounts spreading election misinformation",
    platform: "twitter",
    type: "network",
    threat_level: "critical",
    activity: 156,
    engagement: 78,
    sentiment: "negative",
    lastUpdate: new Date(Date.now() - 120000).toISOString(),
    status: "active_counter",
  },
  {
    id: "3",
    name: "Local Extremist Group",
    description: "Regional group planning anti-democratic activities",
    platform: "telegram",
    type: "channel",
    threat_level: "medium",
    activity: 23,
    engagement: 12,
    sentiment: "negative",
    lastUpdate: new Date(Date.now() - 600000).toISOString(),
    status: "infiltrated",
  },
]

export default function ObservePageClient() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <TronCard glowColor="purple">
        <TronCardContent>
          <div className="text-center py-8">
            <div className="text-purple-400 font-mono">INITIALIZING OBSERVATION SYSTEMS...</div>
          </div>
        </TronCardContent>
      </TronCard>
    )
  }

  return (
    <div className="grid gap-6">
      {/* Header */}
      <TronCard glowColor="purple" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">
            <Eye className="w-6 h-6 mr-2" />
            FASCIST THREAT OBSERVATION CENTER
          </TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <div className="flex items-center justify-between">
            <p className="text-purple-300 font-mono">
              REAL-TIME THREAT MONITORING • PROPAGANDA DETECTION • NETWORK ANALYSIS
            </p>
            <Badge className="bg-orange-500/20 text-orange-300 animate-pulse">DEMO MODE</Badge>
          </div>
        </TronCardContent>
      </TronCard>

      {/* Threat Level Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TronCard glowColor="red">
          <TronCardHeader>
            <TronCardTitle className="text-sm">CRITICAL THREATS</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-red-400 animate-pulse">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="orange">
          <TronCardHeader>
            <TronCardTitle className="text-sm">HIGH PRIORITY</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-orange-400">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="yellow">
          <TronCardHeader>
            <TronCardTitle className="text-sm">MONITORING</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-yellow-400">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="green">
          <TronCardHeader>
            <TronCardTitle className="text-sm">NEUTRALIZED</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-green-400">7</div>
          </TronCardContent>
        </TronCard>
      </div>

      {/* Observation Tabs */}
      <Tabs defaultValue="targets" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/40 border-2 border-purple-500/30">
          <TabsTrigger
            value="targets"
            className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300 text-purple-500 font-mono"
          >
            TARGETS
          </TabsTrigger>
          <TabsTrigger
            value="activity"
            className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300 text-purple-500 font-mono"
          >
            ACTIVITY
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300 text-purple-500 font-mono"
          >
            ANALYTICS
          </TabsTrigger>
        </TabsList>

        <TabsContent value="targets" className="mt-6">
          <div className="grid gap-4">
            {DEMO_TARGETS.map((target) => (
              <TronCard key={target.id} glowColor="purple">
                <TronCardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                        <Target className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-mono font-bold text-purple-300">{target.name}</h3>
                        <p className="text-sm text-purple-500">{target.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          target.threat_level === "critical"
                            ? "bg-red-500/20 border-red-400 text-red-300 animate-pulse"
                            : target.threat_level === "high"
                              ? "bg-orange-500/20 border-orange-400 text-orange-300"
                              : "bg-yellow-500/20 border-yellow-400 text-yellow-300"
                        }
                      >
                        {target.threat_level.toUpperCase()}
                      </Badge>
                      <Badge
                        className={
                          target.status === "active_counter"
                            ? "bg-green-500/20 border-green-400 text-green-300"
                            : target.status === "infiltrated"
                              ? "bg-blue-500/20 border-blue-400 text-blue-300"
                              : "bg-gray-500/20 border-gray-400 text-gray-300"
                        }
                      >
                        {target.status.replace("_", " ").toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-mono text-blue-400">{target.activity}</div>
                      <div className="text-xs text-blue-300">THREAT SCORE</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-mono text-red-400">{target.engagement}</div>
                      <div className="text-xs text-red-300">REACH</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-mono text-purple-400">{target.platform.toUpperCase()}</div>
                      <div className="text-xs text-purple-300">PLATFORM</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-purple-500">
                    <span>Last updated: {new Date(target.lastUpdate).toLocaleString()}</span>
                    <span>Type: {target.type}</span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <TronButton size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      MONITOR
                    </TronButton>
                    <TronButton size="sm" variant="secondary">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      COUNTER
                    </TronButton>
                    <TronButton size="sm" variant="danger">
                      <Target className="w-3 h-3 mr-1" />
                      INFILTRATE
                    </TronButton>
                  </div>
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <TronCard glowColor="blue">
            <TronCardHeader>
              <TronCardTitle>
                <Activity className="w-5 h-5 mr-2" />
                LIVE THREAT ACTIVITY FEED
              </TronCardTitle>
            </TronCardHeader>
            <TronCardContent>
              <div className="space-y-3">
                <div className="p-3 border border-red-500/30 rounded-lg bg-red-500/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-red-300">Misinformation Bot Farm</span>
                    <span className="text-xs text-red-500">30 sec ago</span>
                  </div>
                  <p className="text-sm text-red-200">
                    CRITICAL: Mass coordinated posting detected - election misinformation spike
                  </p>
                </div>
                <div className="p-3 border border-orange-500/30 rounded-lg bg-orange-500/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-orange-300">Fascist Recruitment Network</span>
                    <span className="text-xs text-orange-500">2 min ago</span>
                  </div>
                  <p className="text-sm text-orange-200">
                    HIGH: New recruitment post targeting veterans - counter-narrative deployed
                  </p>
                </div>
                <div className="p-3 border border-yellow-500/30 rounded-lg bg-yellow-500/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-yellow-300">Local Extremist Group</span>
                    <span className="text-xs text-yellow-500">5 min ago</span>
                  </div>
                  <p className="text-sm text-yellow-200">
                    MEDIUM: Planning meeting scheduled - infiltration agent monitoring
                  </p>
                </div>
                <div className="p-3 border border-green-500/30 rounded-lg bg-green-500/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-green-300">Counter-Op Success</span>
                    <span className="text-xs text-green-500">8 min ago</span>
                  </div>
                  <p className="text-sm text-green-200">SUCCESS: Propaganda network disrupted - 3 accounts suspended</p>
                </div>
              </div>
            </TronCardContent>
          </TronCard>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <TronCard glowColor="green">
              <TronCardHeader>
                <TronCardTitle>
                  <TrendingUp className="w-5 h-5 mr-2" />
                  COUNTER-OP EFFECTIVENESS
                </TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-green-300">Propaganda Neutralized</span>
                    <span className="font-mono text-green-400">87.3%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-green-300">Networks Disrupted</span>
                    <span className="font-mono text-green-400">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-green-300">Fact-Checks Deployed</span>
                    <span className="font-mono text-green-400">234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-green-300">Democratic Engagement</span>
                    <span className="font-mono text-green-400">+23.4%</span>
                  </div>
                </div>
              </TronCardContent>
            </TronCard>

            <TronCard glowColor="orange">
              <TronCardHeader>
                <TronCardTitle>
                  <MessageSquare className="w-5 h-5 mr-2" />
                  THREAT ANALYSIS
                </TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-orange-300">Active Threats</span>
                    <span className="font-mono text-orange-400">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-300">Infiltration Success</span>
                    <span className="font-mono text-orange-400">67%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-300">Response Time</span>
                    <span className="font-mono text-orange-400">4.2 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-300">Prevention Rate</span>
                    <span className="font-mono text-orange-400">91.8%</span>
                  </div>
                </div>
              </TronCardContent>
            </TronCard>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <TronCard glowColor="cyan">
        <TronCardHeader>
          <TronCardTitle>COUNTER-PROPAGANDA CONTROLS</TronCardTitle>
        </TronCardHeader>
        <TronCardContent className="flex gap-4">
          <TronButton onClick={() => alert("DEMO: New threat target added to monitoring system")}>
            <Target className="w-4 h-4 mr-2" />
            ADD THREAT TARGET
          </TronButton>
          <TronButton variant="secondary" onClick={() => window.location.reload()}>
            <Activity className="w-4 h-4 mr-2" />
            REFRESH INTEL
          </TronButton>
          <TronButton variant="outline" onClick={() => (window.location.href = "/monitor")}>
            <Users className="w-4 h-4 mr-2" />
            DEPLOY AGENTS
          </TronButton>
        </TronCardContent>
      </TronCard>
    </div>
  )
}
