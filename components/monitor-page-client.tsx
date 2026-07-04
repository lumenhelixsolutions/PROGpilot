"use client"

import { useState, useEffect } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Monitor, MessageSquare, Users, Activity, Send, Bot, AlertTriangle } from "lucide-react"

// Demo agent data
const DEMO_AGENTS = [
  {
    id: "1",
    name: "Truth Defender Alpha",
    identity: "Digital Investigator",
    stance: "Democracy Defender",
    status: "active",
    platform: "facebook",
    last_activity: "2 min ago",
    messages_sent: 23,
    threats_countered: 7,
    effectiveness: 94,
  },
  {
    id: "2",
    name: "Fact Warrior Beta",
    identity: "Community Defender",
    stance: "Truth Amplifier",
    status: "monitoring",
    platform: "twitter",
    last_activity: "5 min ago",
    messages_sent: 18,
    threats_countered: 4,
    effectiveness: 87,
  },
  {
    id: "3",
    name: "Network Disruptor Gamma",
    identity: "Tech Resistance",
    stance: "Bad Actor Hunter",
    status: "infiltrating",
    platform: "telegram",
    last_activity: "1 min ago",
    messages_sent: 12,
    threats_countered: 9,
    effectiveness: 96,
  },
]

// Demo chat messages
const DEMO_CHAT_MESSAGES = [
  {
    id: "1",
    agent: "Truth Defender Alpha",
    message:
      "Detected coordinated misinformation campaign targeting voting procedures. Deploying fact-check responses.",
    timestamp: "14:23:45",
    type: "alert",
  },
  {
    id: "2",
    agent: "Fact Warrior Beta",
    message: "Successfully countered false claim about election security. Provided credible sources and evidence.",
    timestamp: "14:22:12",
    type: "success",
  },
  {
    id: "3",
    agent: "Network Disruptor Gamma",
    message: "Infiltrated extremist recruitment channel. Gathering intelligence on planned activities.",
    timestamp: "14:20:33",
    type: "intel",
  },
  {
    id: "4",
    agent: "Truth Defender Alpha",
    message: "Engaging with concerned citizens to provide accurate information about democratic processes.",
    timestamp: "14:18:07",
    type: "engagement",
  },
]

export default function MonitorPageClient() {
  const [mounted, setMounted] = useState(false)
  const [chatMessage, setChatMessage] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <TronCard glowColor="green">
        <TronCardContent>
          <div className="text-center py-8">
            <div className="text-green-400 font-mono">INITIALIZING MONITORING SYSTEMS...</div>
          </div>
        </TronCardContent>
      </TronCard>
    )
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      alert(`DEMO: Command sent to ${selectedAgent === "all" ? "all agents" : selectedAgent}: "${chatMessage}"`)
      setChatMessage("")
    }
  }

  return (
    <div className="grid gap-6">
      {/* Header */}
      <TronCard glowColor="green" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">
            <Monitor className="w-6 h-6 mr-2" />
            AGENT MONITORING & CONTROL CENTER
          </TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <p className="text-green-300 font-mono">REAL-TIME AGENT OVERSIGHT • MISSION COORDINATION • THREAT RESPONSE</p>
        </TronCardContent>
      </TronCard>

      {/* Agent Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TronCard glowColor="green">
          <TronCardHeader>
            <TronCardTitle className="text-sm">ACTIVE AGENTS</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-green-400 animate-pulse">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="blue">
          <TronCardHeader>
            <TronCardTitle className="text-sm">MONITORING</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-blue-400">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="orange">
          <TronCardHeader>
            <TronCardTitle className="text-sm">INFILTRATING</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-orange-400">1</div>
          </TronCardContent>
        </TronCard>
        <TronCard glowColor="purple">
          <TronCardHeader>
            <TronCardTitle className="text-sm">AVG EFFECTIVENESS</TronCardTitle>
          </TronCardHeader>
          <TronCardContent>
            <div className="text-3xl font-mono font-bold text-purple-400">92%</div>
          </TronCardContent>
        </TronCard>
      </div>

      {/* Monitor Tabs */}
      <Tabs defaultValue="agents" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/40 border-2 border-green-500/30">
          <TabsTrigger
            value="agents"
            className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-300 text-green-500 font-mono"
          >
            AGENTS
          </TabsTrigger>
          <TabsTrigger
            value="chat"
            className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-300 text-green-500 font-mono"
          >
            LIVE CHAT
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-300 text-green-500 font-mono"
          >
            ANALYTICS
          </TabsTrigger>
        </TabsList>

        {/* Agents Tab */}
        <TabsContent value="agents" className="mt-6">
          <div className="grid gap-4">
            {DEMO_AGENTS.map((agent) => (
              <TronCard key={agent.id} glowColor="green">
                <TronCardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-mono font-bold text-green-300">{agent.name}</h4>
                        <p className="text-sm text-green-500">
                          {agent.identity} • {agent.stance}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          agent.status === "active"
                            ? "bg-green-500/20 border-green-400 text-green-300 animate-pulse"
                            : agent.status === "monitoring"
                              ? "bg-blue-500/20 border-blue-400 text-blue-300"
                              : "bg-orange-500/20 border-orange-400 text-orange-300"
                        }
                      >
                        {agent.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <div className="text-green-400 font-mono mb-1">PLATFORM</div>
                      <div className="text-green-300">{agent.platform.toUpperCase()}</div>
                    </div>
                    <div>
                      <div className="text-green-400 font-mono mb-1">MESSAGES</div>
                      <div className="text-green-300">{agent.messages_sent}</div>
                    </div>
                    <div>
                      <div className="text-green-400 font-mono mb-1">COUNTERED</div>
                      <div className="text-green-300">{agent.threats_countered}</div>
                    </div>
                    <div>
                      <div className="text-green-400 font-mono mb-1">EFFECTIVENESS</div>
                      <div className="text-green-300">{agent.effectiveness}%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-green-500 mb-4">
                    <span>Last activity: {agent.last_activity}</span>
                  </div>

                  <div className="flex gap-2">
                    <TronButton size="sm" variant="outline">
                      <MessageSquare className="w-3 h-3 mr-1" />
                      CHAT
                    </TronButton>
                    <TronButton size="sm" variant="secondary">
                      <Activity className="w-3 h-3 mr-1" />
                      LOGS
                    </TronButton>
                    <TronButton size="sm" variant="outline">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      ALERT
                    </TronButton>
                  </div>
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>

        {/* Live Chat Tab */}
        <TabsContent value="chat" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TronCard glowColor="blue">
                <TronCardHeader>
                  <TronCardTitle>
                    <MessageSquare className="w-5 h-5 mr-2" />
                    LIVE AGENT COMMUNICATIONS
                  </TronCardTitle>
                </TronCardHeader>
                <TronCardContent>
                  <ScrollArea className="h-96 w-full pr-4">
                    <div className="space-y-3">
                      {DEMO_CHAT_MESSAGES.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-3 rounded-lg border ${
                            msg.type === "alert"
                              ? "border-red-500/30 bg-red-500/5"
                              : msg.type === "success"
                                ? "border-green-500/30 bg-green-500/5"
                                : msg.type === "intel"
                                  ? "border-orange-500/30 bg-orange-500/5"
                                  : "border-blue-500/30 bg-blue-500/5"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className={`font-mono text-sm ${
                                msg.type === "alert"
                                  ? "text-red-300"
                                  : msg.type === "success"
                                    ? "text-green-300"
                                    : msg.type === "intel"
                                      ? "text-orange-300"
                                      : "text-blue-300"
                              }`}
                            >
                              {msg.agent}
                            </span>
                            <span className="text-xs text-gray-500">{msg.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-300">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="mt-4 flex gap-2">
                    <select
                      value={selectedAgent}
                      onChange={(e) => setSelectedAgent(e.target.value)}
                      className="bg-black/40 border border-blue-500/30 text-blue-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="all">All Agents</option>
                      {DEMO_AGENTS.map((agent) => (
                        <option key={agent.id} value={agent.name}>
                          {agent.name}
                        </option>
                      ))}
                    </select>
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Send command to agents..."
                      className="flex-1 bg-black/40 border-blue-500/30 text-blue-300 placeholder-blue-500/50"
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <TronButton onClick={handleSendMessage}>
                      <Send className="w-4 h-4" />
                    </TronButton>
                  </div>
                </TronCardContent>
              </TronCard>
            </div>

            <div>
              <TronCard glowColor="purple">
                <TronCardHeader>
                  <TronCardTitle>
                    <Users className="w-5 h-5 mr-2" />
                    QUICK COMMANDS
                  </TronCardTitle>
                </TronCardHeader>
                <TronCardContent className="space-y-3">
                  <TronButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert("DEMO: Status report requested from all agents")}
                  >
                    REQUEST STATUS
                  </TronButton>
                  <TronButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert("DEMO: All agents switching to high alert mode")}
                  >
                    HIGH ALERT MODE
                  </TronButton>
                  <TronButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert("DEMO: Agents retreating to safe positions")}
                  >
                    RETREAT TO SAFE
                  </TronButton>
                  <TronButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert("DEMO: Emergency protocols activated")}
                  >
                    EMERGENCY PROTOCOL
                  </TronButton>
                </TronCardContent>
              </TronCard>
            </div>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <TronCard glowColor="cyan">
              <TronCardHeader>
                <TronCardTitle>AGENT PERFORMANCE METRICS</TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Messages Sent (24h)</span>
                    <span className="font-mono text-cyan-400">53</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Threats Neutralized</span>
                    <span className="font-mono text-cyan-400">20</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Fact-Checks Deployed</span>
                    <span className="font-mono text-cyan-400">31</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Network Infiltrations</span>
                    <span className="font-mono text-cyan-400">3</span>
                  </div>
                </div>
              </TronCardContent>
            </TronCard>

            <TronCard glowColor="yellow">
              <TronCardHeader>
                <TronCardTitle>THREAT RESPONSE STATS</TronCardTitle>
              </TronCardHeader>
              <TronCardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-300">Response Time (Avg)</span>
                    <span className="font-mono text-yellow-400">2.3 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-300">Success Rate</span>
                    <span className="font-mono text-yellow-400">92.1%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-300">Coverage Area</span>
                    <span className="font-mono text-yellow-400">3 platforms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-300">Uptime</span>
                    <span className="font-mono text-yellow-400">99.7%</span>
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
