"use client"

import { useState, useEffect } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import QuickStats from "@/components/quick-stats"
import MissionTimeline from "@/components/mission-timeline"
import AgentPerformance from "@/components/agent-performance"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Zap, Target, TrendingUp, Activity, Clock } from "lucide-react"

interface DashboardClientProps {
  serverData: any
  isDemo: boolean
}

export default function DashboardClient({ serverData, isDemo }: DashboardClientProps) {
  const [mounted, setMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="grid gap-6">
        <div className="animate-pulse bg-slate-800 h-32 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse bg-slate-800 h-24 rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  // Demo data for stats
  const demoStats = [
    {
      title: "Active Missions",
      value: 12,
      change: "+23%",
      trend: "up" as const,
      icon: <Zap className="w-4 h-4" />,
    },
    {
      title: "Total Engagements",
      value: "2.4K",
      change: "+12%",
      trend: "up" as const,
      icon: <Users className="w-4 h-4" />,
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "+5%",
      trend: "up" as const,
      icon: <Target className="w-4 h-4" />,
    },
    {
      title: "Growth Rate",
      value: "18%",
      change: "+8%",
      trend: "up" as const,
      icon: <TrendingUp className="w-4 h-4" />,
    },
  ]

  // Beta/production stats (from server data)
  const betaStats = [
    {
      title: "Active Missions",
      value: serverData.running || 0,
      change: "+0%",
      trend: "neutral" as const,
      icon: <Zap className="w-4 h-4" />,
    },
    {
      title: "Total Progs",
      value: serverData.progs || 0,
      change: "+0%",
      trend: "neutral" as const,
      icon: <Users className="w-4 h-4" />,
    },
    {
      title: "Targets",
      value: serverData.targets || 0,
      change: "+0%",
      trend: "neutral" as const,
      icon: <Target className="w-4 h-4" />,
    },
    {
      title: "Connections",
      value: serverData.connections || 0,
      change: "+0%",
      trend: "neutral" as const,
      icon: <TrendingUp className="w-4 h-4" />,
    },
  ]

  // Demo timeline events
  const demoTimelineEvents = [
    {
      id: "1",
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      type: "mission_start" as const,
      title: "Mission Started",
      description: "Patriot Defender mission launched targeting swing voters",
      missionName: "Patriot Defender",
      progName: "MAGA Warrior",
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      type: "success" as const,
      title: "Target Engaged",
      description: "Successfully engaged with 15 targets in Pennsylvania",
      missionName: "Liberty Guard",
      progName: "Silent Observer",
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      type: "engagement" as const,
      title: "High Activity",
      description: "Meme Warrior achieved 200% engagement rate",
      missionName: "Viral Strike",
      progName: "Meme Warrior",
    },
  ]

  // Beta timeline events (from server data)
  const betaTimelineEvents = (serverData.recentActivity || []).map((activity: any, index: number) => ({
    id: `beta-${index}`,
    timestamp: activity.updated_at || new Date().toISOString(),
    type: "mission_update" as const,
    title: "Mission Update",
    description: `${activity.mission_name} status: ${activity.status}`,
    missionName: activity.mission_name || "Unknown Mission",
    progName: activity.prog_name || "Unknown Prog",
  }))

  const stats = isDemo ? demoStats : betaStats
  const timelineEvents = isDemo ? demoTimelineEvents : betaTimelineEvents

  return (
    <div className="grid gap-6">
      {/* Header */}
      <TronCard glowColor="cyan" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">🎯 PROGPILOT COMMAND CENTER</TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <div className="flex items-center justify-between">
            <p className="text-cyan-300 font-mono">
              REAL-TIME POLITICAL OPERATIONS DASHBOARD • AGENT DEPLOYMENT STATUS • MISSION CONTROL
            </p>
            <Badge className={isDemo ? "bg-orange-500/20 text-orange-300" : "bg-green-500/20 text-green-300"}>
              {isDemo ? "DEMO MODE" : "BETA MODE"}
            </Badge>
          </div>
        </TronCardContent>
      </TronCard>

      {/* Mode Info */}
      <div className="mb-4 p-3 border-2 border-cyan-500/30 bg-cyan-500/10 rounded-lg">
        <div className="text-cyan-400 font-mono font-bold text-sm">
          {isDemo ? "DEMO MODE - SIMULATED DATA" : "BETA MODE - LIVE DATA"}
        </div>
        <div className="text-cyan-300 text-xs">
          {isDemo
            ? "Exploring realistic demo data to showcase ProgPilot capabilities. Switch to Beta mode for live operations."
            : "Connected to live database and social media APIs. Real political operations data."}
        </div>
      </div>

      {/* Quick Stats */}
      <QuickStats stats={stats} />

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/40 border-2 border-cyan-500/30">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
          >
            OVERVIEW
          </TabsTrigger>
          <TabsTrigger
            value="timeline"
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
          >
            TIMELINE
          </TabsTrigger>
          <TabsTrigger
            value="performance"
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
          >
            PERFORMANCE
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <TronCard glowColor="green">
              <TronCardHeader>
                <TronCardTitle>QUICK ACTIONS</TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="grid gap-3">
                  <TronButton className="w-full justify-start" onClick={() => (window.location.href = "/build")}>
                    <Zap className="w-4 h-4 mr-2" />
                    BUILD NEW PROG
                  </TronButton>
                  <TronButton className="w-full justify-start" onClick={() => (window.location.href = "/deploy")}>
                    <Target className="w-4 h-4 mr-2" />
                    DEPLOY MISSION
                  </TronButton>
                  <TronButton className="w-full justify-start" onClick={() => (window.location.href = "/observe")}>
                    <Activity className="w-4 h-4 mr-2" />
                    OBSERVE TARGETS
                  </TronButton>
                  <TronButton className="w-full justify-start" onClick={() => (window.location.href = "/monitor")}>
                    <Users className="w-4 h-4 mr-2" />
                    MONITOR AGENTS
                  </TronButton>
                </div>
              </TronCardContent>
            </TronCard>

            {/* System Status */}
            <TronCard glowColor="blue">
              <TronCardHeader>
                <TronCardTitle>SYSTEM STATUS</TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="grid gap-3">
                  <div className="flex items-center justify-between p-3 border border-green-500/30 rounded-lg bg-green-500/5">
                    <span className="text-green-400 font-mono text-sm">DATABASE</span>
                    <Badge className="bg-green-500/20 text-green-300">ONLINE</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-blue-500/30 rounded-lg bg-blue-500/5">
                    <span className="text-blue-400 font-mono text-sm">FACEBOOK API</span>
                    <Badge className="bg-blue-500/20 text-blue-300">CONNECTED</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-purple-500/30 rounded-lg bg-purple-500/5">
                    <span className="text-purple-400 font-mono text-sm">GOOGLE API</span>
                    <Badge className="bg-purple-500/20 text-purple-300">CONNECTED</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-orange-500/30 rounded-lg bg-orange-500/5">
                    <span className="text-orange-400 font-mono text-sm">AGENT NETWORK</span>
                    <Badge className="bg-orange-500/20 text-orange-300">{isDemo ? "SIMULATED" : "ACTIVE"}</Badge>
                  </div>
                </div>
              </TronCardContent>
            </TronCard>
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="mt-6">
          <TronCard glowColor="purple">
            <TronCardHeader>
              <TronCardTitle>
                <Clock className="w-5 h-5 mr-2" />
                MISSION TIMELINE
              </TronCardTitle>
            </TronCardHeader>
            <TronCardContent>
              <MissionTimeline events={timelineEvents} />
            </TronCardContent>
          </TronCard>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <AgentPerformance isDemo={isDemo} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
