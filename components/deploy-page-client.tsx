"use client"

import { useState, useEffect } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Rocket, Target, Users, Settings, Play, Pause, Stamp as Stop, AlertTriangle } from "lucide-react"

// Demo deployment data
const DEMO_DEPLOYMENTS = [
  {
    id: "1",
    name: "Operation Truth Shield",
    description: "Counter-propaganda operation targeting election misinformation",
    status: "active",
    target_platform: "facebook",
    agents_deployed: 3,
    effectiveness: 87,
    created_at: "2024-01-15T10:30:00Z",
    last_activity: "2024-01-15T14:22:00Z",
  },
  {
    id: "2",
    name: "Fascist Network Disruption",
    description: "Infiltration and disruption of extremist recruitment networks",
    status: "monitoring",
    target_platform: "telegram",
    agents_deployed: 2,
    effectiveness: 92,
    created_at: "2024-01-14T08:15:00Z",
    last_activity: "2024-01-15T13:45:00Z",
  },
  {
    id: "3",
    name: "Community Defense Initiative",
    description: "Protecting local communities from propaganda infiltration",
    status: "deploying",
    target_platform: "twitter",
    agents_deployed: 1,
    effectiveness: 0,
    created_at: "2024-01-15T16:00:00Z",
    last_activity: "2024-01-15T16:00:00Z",
  },
]

export default function DeployPageClient() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <TronCard glowColor="orange">
        <TronCardContent>
          <div className="text-center py-8">
            <div className="text-orange-400 font-mono">INITIALIZING DEPLOYMENT SYSTEMS...</div>
          </div>
        </TronCardContent>
      </TronCard>
    )
  }

  return (
    <div className="grid gap-6">
      {/* Header */}
      <TronCard glowColor="orange" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">
            <Rocket className="w-6 h-6 mr-2" />
            COUNTER-PROPAGANDA DEPLOYMENT CENTER
          </TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <p className="text-orange-300 font-mono">
            ANTI-FASCIST OPERATIONS DEPLOYMENT • AGENT COORDINATION • MISSION CONTROL
          </p>
        </TronCardContent>
      </TronCard>

      {/* Deployment Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TronCard glowColor="green">
          <TronCardHeader>
            <TronCardTitle className="text-sm">ACTIVE OPERATIONS</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-green-400 animate-pulse">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="blue">
          <TronCardHeader>
            <TronCardTitle className="text-sm">AGENTS DEPLOYED</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-blue-400">6</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="purple">
          <TronCardHeader>
            <TronCardTitle className="text-sm">SUCCESS RATE</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-purple-400">89%</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="cyan">
          <TronCardHeader>
            <TronCardTitle className="text-sm">THREATS NEUTRALIZED</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-cyan-400">23</div>
          </TronCardContent>
        </TronCard>
      </div>

      {/* Deployment Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/40 border-2 border-orange-500/30">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-300 text-orange-500 font-mono"
          >
            OVERVIEW
          </TabsTrigger>
          <TabsTrigger
            value="deploy"
            className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-300 text-orange-500 font-mono"
          >
            DEPLOY
          </TabsTrigger>
          <TabsTrigger
            value="manage"
            className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-300 text-orange-500 font-mono"
          >
            MANAGE
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-4">
            <h3 className="text-lg font-mono text-orange-300">ACTIVE DEPLOYMENTS ({DEMO_DEPLOYMENTS.length})</h3>

            {DEMO_DEPLOYMENTS.map((deployment) => (
              <TronCard key={deployment.id} glowColor="orange">
                <TronCardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                        <Target className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <h4 className="font-mono font-bold text-orange-300">{deployment.name}</h4>
                        <p className="text-sm text-orange-500">{deployment.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          deployment.status === "active"
                            ? "bg-green-500/20 border-green-400 text-green-300 animate-pulse"
                            : deployment.status === "monitoring"
                              ? "bg-blue-500/20 border-blue-400 text-blue-300"
                              : "bg-yellow-500/20 border-yellow-400 text-yellow-300"
                        }
                      >
                        {deployment.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <div className="text-orange-400 font-mono mb-1">PLATFORM</div>
                      <div className="text-orange-300">{deployment.target_platform.toUpperCase()}</div>
                    </div>
                    <div>
                      <div className="text-orange-400 font-mono mb-1">AGENTS</div>
                      <div className="text-orange-300">{deployment.agents_deployed}</div>
                    </div>
                    <div>
                      <div className="text-orange-400 font-mono mb-1">EFFECTIVENESS</div>
                      <div className="text-orange-300">{deployment.effectiveness}%</div>
                    </div>
                    <div>
                      <div className="text-orange-400 font-mono mb-1">CREATED</div>
                      <div className="text-orange-300">{new Date(deployment.created_at).toLocaleDateString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-orange-500 mb-4">
                    <span>Last activity: {new Date(deployment.last_activity).toLocaleString()}</span>
                  </div>

                  <div className="flex gap-2">
                    <TronButton size="sm" variant="outline">
                      <Play className="w-3 h-3 mr-1" />
                      START
                    </TronButton>
                    <TronButton size="sm" variant="secondary">
                      <Pause className="w-3 h-3 mr-1" />
                      PAUSE
                    </TronButton>
                    <TronButton size="sm" variant="danger">
                      <Stop className="w-3 h-3 mr-1" />
                      STOP
                    </TronButton>
                    <TronButton size="sm" variant="outline">
                      <Settings className="w-3 h-3 mr-1" />
                      CONFIGURE
                    </TronButton>
                  </div>
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>

        {/* Deploy Tab */}
        <TabsContent value="deploy" className="mt-6">
          <TronCard glowColor="green">
            <TronCardHeader>
              <TronCardTitle>
                <Rocket className="w-5 h-5 mr-2" />
                DEPLOY NEW COUNTER-PROPAGANDA OPERATION
              </TronCardTitle>
            </TronCardHeader>
            <TronCardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Operation Name</label>
                    <Input
                      placeholder="e.g., Operation Democracy Shield"
                      className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Target Platform</label>
                    <Select>
                      <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                        <SelectValue placeholder="Select platform" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-green-500/30">
                        <SelectItem value="facebook">Facebook Groups</SelectItem>
                        <SelectItem value="twitter">Twitter/X</SelectItem>
                        <SelectItem value="reddit">Reddit Communities</SelectItem>
                        <SelectItem value="telegram">Telegram Channels</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Operation Type</label>
                    <Select>
                      <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                        <SelectValue placeholder="Select operation type" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-green-500/30">
                        <SelectItem value="counter-propaganda">Counter-Propaganda</SelectItem>
                        <SelectItem value="fact-checking">Fact Checking</SelectItem>
                        <SelectItem value="network-disruption">Network Disruption</SelectItem>
                        <SelectItem value="community-defense">Community Defense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Priority Level</label>
                    <Select>
                      <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                        <SelectValue placeholder="Set priority" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-green-500/30">
                        <SelectItem value="low">Low Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Target Keywords</label>
                    <Input
                      placeholder="fascist, propaganda, misinformation"
                      className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Agents to Deploy</label>
                    <Select>
                      <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                        <SelectValue placeholder="Select agents" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-green-500/30">
                        <SelectItem value="1">1 Agent</SelectItem>
                        <SelectItem value="2">2 Agents</SelectItem>
                        <SelectItem value="3">3 Agents</SelectItem>
                        <SelectItem value="5">5 Agents</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-green-300 mb-2">Mission Description</label>
                    <Textarea
                      placeholder="Describe the counter-propaganda mission objectives and strategy..."
                      className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50 min-h-[120px]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <TronButton className="flex-1" onClick={() => alert("DEMO: Operation deployment initiated!")}>
                  <Rocket className="w-4 h-4 mr-2" />
                  DEPLOY OPERATION
                </TronButton>
                <TronButton variant="outline" onClick={() => alert("DEMO: Operation saved as draft!")}>
                  SAVE DRAFT
                </TronButton>
              </div>
            </TronCardContent>
          </TronCard>
        </TabsContent>

        {/* Manage Tab */}
        <TabsContent value="manage" className="mt-6">
          <div className="grid gap-6">
            <TronCard glowColor="blue">
              <TronCardHeader>
                <TronCardTitle>
                  <Settings className="w-5 h-5 mr-2" />
                  OPERATION MANAGEMENT
                </TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <TronButton
                    variant="outline"
                    className="w-full"
                    onClick={() => alert("DEMO: Bulk operation controls would open here")}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    BULK ACTIONS
                  </TronButton>
                  <TronButton
                    variant="outline"
                    className="w-full"
                    onClick={() => alert("DEMO: Performance analytics would open here")}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    ANALYTICS
                  </TronButton>
                  <TronButton
                    variant="outline"
                    className="w-full"
                    onClick={() => alert("DEMO: Alert configuration would open here")}
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    ALERTS
                  </TronButton>
                </div>
              </TronCardContent>
            </TronCard>

            <TronCard glowColor="red">
              <TronCardHeader>
                <TronCardTitle>
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  EMERGENCY CONTROLS
                </TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="space-y-4">
                  <p className="text-red-300 text-sm">
                    Emergency controls for immediate response to critical threats or system compromises.
                  </p>
                  <div className="flex gap-4">
                    <TronButton
                      variant="danger"
                      onClick={() => alert("DEMO: Emergency shutdown initiated - all operations paused")}
                    >
                      <Stop className="w-4 h-4 mr-2" />
                      EMERGENCY SHUTDOWN
                    </TronButton>
                    <TronButton variant="outline" onClick={() => alert("DEMO: All agents recalled to safe positions")}>
                      <Users className="w-4 h-4 mr-2" />
                      RECALL ALL AGENTS
                    </TronButton>
                  </div>
                </div>
              </TronCardContent>
            </TronCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
