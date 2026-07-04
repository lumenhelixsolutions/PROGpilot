"use client"

import { useState, useEffect, useRef } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DEMO_REALTIME_DATA, DEMO_CHAT_HISTORY } from "@/lib/demo-data"

interface Mission {
  id: string
  name: string
  description: string
  status: string
  type: string
  parameters: any
  logs: any[]
  prog_name: string
  identity_name: string
  stance_name: string
  target_name: string
  target_external_id: string
  updated_at: string
}

interface MonitorClientProps {
  missions: Mission[]
  connections: any[]
}

export default function MonitorClient({ missions: initialMissions, connections }: MonitorClientProps) {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [missions, setMissions] = useState<Mission[]>(initialMissions)
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [realtimeData, setRealtimeData] = useState<any>({})
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      if (selectedMission) {
        // Use demo data for showcase
        const data = DEMO_REALTIME_DATA[selectedMission.id as keyof typeof DEMO_REALTIME_DATA] || {}
        setRealtimeData(data)
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [selectedMission])

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  // Load chat history when mission is selected
  useEffect(() => {
    if (selectedMission) {
      // Use demo chat history
      const demoChat = DEMO_CHAT_HISTORY[selectedMission.id as keyof typeof DEMO_CHAT_HISTORY] || []
      setChatMessages(demoChat)

      // Load demo realtime data
      const data = DEMO_REALTIME_DATA[selectedMission.id as keyof typeof DEMO_REALTIME_DATA] || {}
      setRealtimeData(data)
    }
  }, [selectedMission])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedMission) return

    setIsLoading(true)
    try {
      // Simulate agent response based on message
      const response = generateDemoResponse(newMessage, selectedMission)

      // Add user message
      const userMessage = {
        ts: new Date().toISOString(),
        type: "chat",
        sender: "user",
        message: newMessage,
      }

      // Add agent response
      const agentMessage = {
        ts: new Date().toISOString(),
        type: "chat",
        sender: "agent",
        message: response.message,
        status: response.status,
      }

      setChatMessages((prev) => [...prev, userMessage, agentMessage])
      setNewMessage("")
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "bg-green-500/20 border-green-400 text-green-300"
      case "paused":
        return "bg-yellow-500/20 border-yellow-400 text-yellow-300"
      case "failed":
        return "bg-red-500/20 border-red-400 text-red-300"
      case "completed":
        return "bg-blue-500/20 border-blue-400 text-blue-300"
      default:
        return "bg-gray-500/20 border-gray-400 text-gray-300"
    }
  }

  return (
    <div className="grid gap-6">
      <TronCard glowColor="cyan" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">🖥️ AGENT MONITORING & CONTROL CENTER</TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <p className="text-cyan-300 font-mono">
            REAL-TIME AGENT COMMUNICATION • LIVE TARGET MONITORING • DIRECT COMMAND INTERFACE
            <br />
            <span className="text-orange-400 text-sm">SELECT AN ACTIVE MISSION TO BEGIN REAL-TIME INTERACTION</span>
          </p>
        </TronCardContent>
      </TronCard>

      <div className="mb-4 p-3 border-2 border-cyan-500/30 bg-cyan-500/10 rounded-lg">
        <div className="text-cyan-400 font-mono font-bold text-sm">DEMO MODE - SIMULATED AGENTS</div>
        <div className="text-cyan-300 text-xs">
          Chat with AI-powered demo agents that respond based on their identity and stance. Real agents would connect to
          live social media platforms.
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Mission List */}
        <div className="lg:col-span-1">
          <TronCard glowColor="blue">
            <TronCardHeader>
              <TronCardTitle>ACTIVE MISSIONS</TronCardTitle>
            </TronCardHeader>
            <TronCardContent>
              <ScrollArea className="h-[600px]">
                <div className="grid gap-3">
                  {missions.map((mission) => (
                    <div
                      key={mission.id}
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all duration-300 ${
                        selectedMission?.id === mission.id
                          ? "border-cyan-400 bg-cyan-500/20 scale-105"
                          : "border-cyan-500/30 bg-cyan-500/10 hover:border-cyan-400 hover:bg-cyan-500/15"
                      }`}
                      onClick={() => setSelectedMission(mission)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-mono font-bold text-cyan-300 text-sm">{mission.name}</div>
                        <Badge className={getStatusColor(mission.status)}>{mission.status.toUpperCase()}</Badge>
                      </div>

                      <div className="text-xs text-cyan-400 mb-2">
                        {mission.prog_name} • {mission.identity_name} • {mission.stance_name}
                      </div>

                      <div className="text-xs text-cyan-500">Target: {mission.target_name}</div>

                      <div className="text-xs text-gray-400 mt-2">
                        Updated: {new Date(mission.updated_at).toLocaleString()}
                      </div>
                    </div>
                  ))}

                  {missions.length === 0 && (
                    <div className="text-center text-cyan-500 font-mono text-sm py-8">
                      NO ACTIVE MISSIONS
                      <br />
                      <span className="text-xs">Deploy missions from the Deploy page</span>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TronCardContent>
          </TronCard>
        </div>

        {/* Main Monitor Panel */}
        <div className="lg:col-span-2">
          {selectedMission ? (
            <Tabs defaultValue="chat" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-black/40 border-2 border-cyan-500/30">
                <TabsTrigger
                  value="chat"
                  className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
                >
                  CHAT
                </TabsTrigger>
                <TabsTrigger
                  value="monitor"
                  className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
                >
                  MONITOR
                </TabsTrigger>
                <TabsTrigger
                  value="logs"
                  className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-cyan-500 font-mono"
                >
                  LOGS
                </TabsTrigger>
              </TabsList>

              {/* Chat Interface */}
              <TabsContent value="chat">
                <TronCard glowColor="green">
                  <TronCardHeader>
                    <TronCardTitle>DIRECT AGENT COMMUNICATION</TronCardTitle>
                    <div className="text-sm text-green-400 font-mono">
                      Mission: {selectedMission.name} • Status: {selectedMission.status.toUpperCase()}
                    </div>
                  </TronCardHeader>
                  <TronCardContent>
                    <div className="grid gap-4">
                      {/* Chat Messages */}
                      <ScrollArea className="h-[400px] border-2 border-green-500/30 rounded-lg p-4 bg-black/20">
                        <div className="grid gap-3">
                          {chatMessages.map((msg, index) => (
                            <div
                              key={index}
                              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[80%] p-3 rounded-lg ${
                                  msg.sender === "user"
                                    ? "bg-cyan-500/20 border-cyan-400/50 border text-cyan-100"
                                    : "bg-green-500/20 border-green-400/50 border text-green-100"
                                }`}
                              >
                                <div className="text-xs opacity-70 mb-1">
                                  {msg.sender === "user"
                                    ? "YOU"
                                    : selectedMission.identity_name?.toUpperCase() || "AGENT"}{" "}
                                  • {new Date(msg.ts).toLocaleTimeString()}
                                </div>
                                <div className="text-sm whitespace-pre-line">{msg.message}</div>
                                {msg.status && <div className="text-xs mt-1 opacity-70">Status: {msg.status}</div>}
                              </div>
                            </div>
                          ))}

                          {chatMessages.length === 0 && (
                            <div className="text-center text-green-500 font-mono text-sm py-8">
                              Start chatting with your agent!
                              <br />
                              <span className="text-xs">
                                Give direct commands, ask for status updates, or modify behavior
                              </span>
                            </div>
                          )}

                          <div ref={chatEndRef} />
                        </div>
                      </ScrollArea>

                      {/* Message Input */}
                      <div className="flex gap-2">
                        <Input
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type a command or message to your agent..."
                          className="bg-black/40 border-green-500/30 text-green-100 placeholder:text-green-500/50 focus:border-green-400"
                          onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                          disabled={isLoading}
                        />
                        <TronButton onClick={handleSendMessage} disabled={isLoading || !newMessage.trim()}>
                          {isLoading ? "SENDING..." : "SEND"}
                        </TronButton>
                      </div>

                      {/* Quick Commands */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <TronButton
                          size="sm"
                          variant="outline"
                          onClick={() => setNewMessage("What's your current status?")}
                        >
                          STATUS
                        </TronButton>
                        <TronButton
                          size="sm"
                          variant="outline"
                          onClick={() => setNewMessage("Increase engagement rate to 80%")}
                        >
                          BOOST
                        </TronButton>
                        <TronButton size="sm" variant="outline" onClick={() => setNewMessage("Switch to stealth mode")}>
                          STEALTH
                        </TronButton>
                        <TronButton size="sm" variant="outline" onClick={() => setNewMessage("Report recent activity")}>
                          REPORT
                        </TronButton>
                      </div>
                    </div>
                  </TronCardContent>
                </TronCard>
              </TabsContent>

              {/* Real-time Monitor */}
              <TabsContent value="monitor">
                <TronCard glowColor="orange">
                  <TronCardHeader>
                    <TronCardTitle>LIVE TARGET MONITORING</TronCardTitle>
                  </TronCardHeader>
                  <TronCardContent>
                    <div className="grid gap-4">
                      {/* Target Info */}
                      <div className="border-2 border-orange-500/30 rounded-lg p-4 bg-orange-500/5">
                        <div className="text-orange-400 font-mono font-bold mb-2">
                          TARGET: {selectedMission.target_name}
                        </div>
                        <div className="text-sm text-orange-300">
                          Platform: Facebook • ID: {selectedMission.target_external_id}
                        </div>
                      </div>

                      {/* Real-time Stats */}
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="border-2 border-cyan-500/30 rounded-lg p-3 bg-cyan-500/5">
                          <div className="text-cyan-400 font-mono text-sm">POSTS MONITORED</div>
                          <div className="text-2xl font-bold text-cyan-300">{realtimeData.postsMonitored || 0}</div>
                        </div>
                        <div className="border-2 border-green-500/30 rounded-lg p-3 bg-green-500/5">
                          <div className="text-green-400 font-mono text-sm">ENGAGEMENTS</div>
                          <div className="text-2xl font-bold text-green-300">{realtimeData.engagements || 0}</div>
                        </div>
                        <div className="border-2 border-purple-500/30 rounded-lg p-3 bg-purple-500/5">
                          <div className="text-purple-400 font-mono text-sm">TARGETS HIT</div>
                          <div className="text-2xl font-bold text-purple-300">{realtimeData.targetsHit || 0}</div>
                        </div>
                      </div>

                      {/* Recent Activity */}
                      <div className="border-2 border-blue-500/30 rounded-lg p-4 bg-blue-500/5">
                        <div className="text-blue-400 font-mono font-bold mb-3">RECENT ACTIVITY</div>
                        <ScrollArea className="h-[300px]">
                          <div className="grid gap-2">
                            {(realtimeData.recentActivity || []).map((activity: any, index: number) => (
                              <div key={index} className="text-sm text-blue-200 border-l-2 border-blue-400/50 pl-3">
                                <div className="font-mono text-xs text-blue-400">
                                  {new Date(activity.timestamp).toLocaleString()}
                                </div>
                                <div>{activity.description}</div>
                              </div>
                            ))}

                            {(!realtimeData.recentActivity || realtimeData.recentActivity.length === 0) && (
                              <div className="text-center text-blue-500 font-mono text-sm py-8">No recent activity</div>
                            )}
                          </div>
                        </ScrollArea>
                      </div>
                    </div>
                  </TronCardContent>
                </TronCard>
              </TabsContent>

              {/* System Logs */}
              <TabsContent value="logs">
                <TronCard glowColor="purple">
                  <TronCardHeader>
                    <TronCardTitle>SYSTEM LOGS</TronCardTitle>
                  </TronCardHeader>
                  <TronCardContent>
                    <ScrollArea className="h-[500px] border-2 border-purple-500/30 rounded-lg p-4 bg-black/20">
                      <div className="grid gap-2">
                        {(selectedMission.logs || []).map((log: any, index: number) => (
                          <div key={index} className="text-sm font-mono">
                            <span className="text-purple-400">[{new Date(log.ts).toLocaleString()}]</span>
                            <span className="text-purple-200 ml-2">{log.message}</span>
                          </div>
                        ))}

                        {(!selectedMission.logs || selectedMission.logs.length === 0) && (
                          <div className="text-center text-purple-500 font-mono text-sm py-8">No logs available</div>
                        )}
                      </div>
                    </ScrollArea>
                  </TronCardContent>
                </TronCard>
              </TabsContent>
            </Tabs>
          ) : (
            <TronCard glowColor="gray">
              <TronCardContent className="text-center py-20">
                <div className="text-gray-400 font-mono text-lg mb-4">SELECT A MISSION TO BEGIN MONITORING</div>
                <div className="text-gray-500 text-sm">
                  Choose an active mission from the left panel to start real-time communication and monitoring
                </div>
              </TronCardContent>
            </TronCard>
          )}
        </div>
      </div>
    </div>
  )
}

// Generate demo responses based on agent identity and message
function generateDemoResponse(message: string, mission: Mission) {
  const lowerMessage = message.toLowerCase()
  const identity = mission.identity_name
  const stance = mission.stance_name

  // Status requests
  if (lowerMessage.includes("status") || lowerMessage.includes("report")) {
    const responses = {
      "Silent Observer":
        "Maintaining deep cover. All surveillance protocols active. Intelligence gathering proceeding without detection.",
      "Meme Warrior":
        "Meme warfare is going strong! Deployed several viral hits today. The libs are taking the bait! 😂",
      "Casual Patriot": "Just doing my part as a concerned citizen. Engaging with fellow Americans about what matters.",
      "Policy Wonk":
        "Data analysis complete. Counter-arguments prepared with statistical backing. Ready to deploy facts.",
    }
    return {
      message: responses[identity as keyof typeof responses] || "Mission proceeding as planned.",
      status: "info",
    }
  }

  // Engagement changes
  if (lowerMessage.includes("engagement") || lowerMessage.includes("boost")) {
    const responses = {
      "Silent Observer": "Acknowledged. Adjusting surveillance parameters while maintaining operational security.",
      "Meme Warrior": "Time to unleash the meme cannons! Cranking up the viral warfare! 🔥",
      "Casual Patriot": "I'll speak up more for what I believe in. Time to be heard!",
      "Policy Wonk": "Increasing analytical output. More data-driven interventions incoming.",
    }
    return {
      message: responses[identity as keyof typeof responses] || "Engagement parameters updated.",
      status: "success",
    }
  }

  // Stealth mode
  if (lowerMessage.includes("stealth") || lowerMessage.includes("quiet")) {
    const responses = {
      "Silent Observer": "Entering deep stealth mode. Ghost protocol activated. I'll be invisible.",
      "Meme Warrior": "Going dark... but the memes will remember. Stealth meme ops activated! 👻",
      "Casual Patriot": "I'll keep my opinions to myself for now. Just listening and learning.",
      "Policy Wonk": "Reducing analytical visibility. Passive data collection mode engaged.",
    }
    return {
      message: responses[identity as keyof typeof responses] || "Stealth mode activated.",
      status: "success",
    }
  }

  // Default responses based on identity
  const defaultResponses = {
    "Silent Observer": "Message received. Maintaining operational security while processing your request.",
    "Meme Warrior": "Roger that, commander! Ready to deploy some spicy content! What's the target? 🎯",
    "Casual Patriot": "I hear you loud and clear. Just tell me what needs to be done for our country.",
    "Policy Wonk": "Command acknowledged. Awaiting specific parameters for analytical deployment.",
  }

  return {
    message:
      defaultResponses[identity as keyof typeof defaultResponses] ||
      "Command received. Standing by for further instructions.",
    status: "info",
  }
}
