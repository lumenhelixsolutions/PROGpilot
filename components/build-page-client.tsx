"use client"

import { useState, useEffect } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, MessageSquare, Target, Plus, Edit, Trash2, Shield, Search, Brain, Zap } from "lucide-react"

// Demo data for anti-fascist counter-propaganda operations
const DEMO_IDENTITIES = [
  {
    id: "1",
    name: "Digital Investigator",
    description: "Tracks misinformation networks and exposes coordinated propaganda campaigns",
    age: 32,
    location: "Portland, OR",
    background: "Former journalist with expertise in digital forensics",
    personality: ["analytical", "persistent", "tech-savvy", "methodical"],
    credibility_markers: ["verified journalist", "published researcher", "fact-checking experience"],
    cover_story: "Independent researcher investigating online misinformation",
  },
  {
    id: "2",
    name: "Community Defender",
    description: "Protects local communities from fascist infiltration and propaganda",
    age: 45,
    location: "Detroit, MI",
    background: "Community organizer with 15 years experience",
    personality: ["empathetic", "protective", "grassroots-focused", "authentic"],
    credibility_markers: ["local community leader", "union organizer", "neighborhood watch"],
    cover_story: "Long-time resident concerned about community safety",
  },
  {
    id: "3",
    name: "Fact Warrior",
    description: "Uses engaging content to counter misinformation with verified facts",
    age: 28,
    location: "Austin, TX",
    background: "Social media specialist and content creator",
    personality: ["creative", "engaging", "fact-focused", "viral-minded"],
    credibility_markers: ["verified social accounts", "fact-checking badges", "educational content"],
    cover_story: "Content creator focused on media literacy and fact-checking",
  },
]

const DEMO_STANCES = [
  {
    id: "1",
    name: "Democracy Defender",
    description: "Protects democratic institutions and processes from fascist undermining",
    category: "institutional",
    key_points: [
      "Voting rights are fundamental to democracy",
      "Peaceful transfer of power is essential",
      "Democratic institutions must be protected",
      "Misinformation threatens democratic participation",
    ],
    tone: "authoritative",
    target_audience: "general public",
  },
  {
    id: "2",
    name: "Anti-Fascist Resistance",
    description: "Direct opposition to fascist ideology and organizing",
    category: "resistance",
    key_points: [
      "Fascism is incompatible with human rights",
      "Historical awareness prevents repetition",
      "Community solidarity defeats division",
      "Early intervention stops fascist growth",
    ],
    tone: "militant",
    target_audience: "activists",
  },
  {
    id: "3",
    name: "Truth Amplifier",
    description: "Promotes factual information and media literacy",
    category: "educational",
    key_points: [
      "Facts matter more than feelings",
      "Critical thinking prevents manipulation",
      "Reliable sources build understanding",
      "Education defeats propaganda",
    ],
    tone: "educational",
    target_audience: "students",
  },
]

const DEMO_PROGS = [
  {
    id: "1",
    name: "Fascist Network Mapper",
    description: "Identifies and exposes coordinated fascist propaganda networks",
    identity_name: "Digital Investigator",
    stance_name: "Anti-Fascist Resistance",
    status: "active",
    parameters: {
      engagement_rate: 0.15,
      response_style: "investigative",
      target_keywords: ["fascist", "propaganda", "coordination", "networks"],
      fact_check_priority: "high",
    },
  },
  {
    id: "2",
    name: "Community Shield",
    description: "Protects local communities from extremist infiltration",
    identity_name: "Community Defender",
    stance_name: "Democracy Defender",
    status: "monitoring",
    parameters: {
      engagement_rate: 0.25,
      response_style: "protective",
      target_keywords: ["local", "community", "safety", "extremist"],
      fact_check_priority: "medium",
    },
  },
  {
    id: "3",
    name: "Truth Viral Campaign",
    description: "Creates engaging content that counters misinformation",
    identity_name: "Fact Warrior",
    stance_name: "Truth Amplifier",
    status: "deploying",
    parameters: {
      engagement_rate: 0.35,
      response_style: "engaging",
      target_keywords: ["misinformation", "facts", "truth", "education"],
      fact_check_priority: "critical",
    },
  },
]

// Helper functions for safe array handling
const getPersonalityTraits = (personality: any): string[] => {
  if (Array.isArray(personality)) return personality
  if (typeof personality === "string") return personality.split(",").map((s) => s.trim())
  return []
}

const getKeyPoints = (keyPoints: any): string[] => {
  if (Array.isArray(keyPoints)) return keyPoints
  if (typeof keyPoints === "string") return keyPoints.split(",").map((s) => s.trim())
  return []
}

const getCredibilityMarkers = (markers: any): string[] => {
  if (Array.isArray(markers)) return markers
  if (typeof markers === "string") return markers.split(",").map((s) => s.trim())
  return []
}

export default function BuildPageClient() {
  const [activeTab, setActiveTab] = useState("wizard")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <TronCard glowColor="blue">
        <TronCardContent>
          <div className="text-center py-8">
            <div className="text-blue-400 font-mono">INITIALIZING BUILD SYSTEMS...</div>
          </div>
        </TronCardContent>
      </TronCard>
    )
  }

  return (
    <div className="grid gap-6">
      {/* Header */}
      <TronCard glowColor="blue" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">
            <Brain className="w-6 h-6 mr-2" />
            COUNTER-PROPAGANDA BUILD CENTER
          </TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <p className="text-blue-300 font-mono">
            ANTI-FASCIST OPERATIONS • MISINFORMATION DETECTION • DEMOCRATIC DEFENSE
          </p>
        </TronCardContent>
      </TronCard>

      {/* Build Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/40 border-2 border-blue-500/30">
          <TabsTrigger
            value="wizard"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 text-blue-500 font-mono"
          >
            WIZARD
          </TabsTrigger>
          <TabsTrigger
            value="identities"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 text-blue-500 font-mono"
          >
            IDENTITIES
          </TabsTrigger>
          <TabsTrigger
            value="stances"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 text-blue-500 font-mono"
          >
            STANCES
          </TabsTrigger>
          <TabsTrigger
            value="progs"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 text-blue-500 font-mono"
          >
            PROGS
          </TabsTrigger>
        </TabsList>

        {/* Wizard Tab */}
        <TabsContent value="wizard" className="mt-6">
          <div className="grid gap-6">
            <TronCard glowColor="green">
              <TronCardHeader>
                <TronCardTitle>
                  <Zap className="w-5 h-5 mr-2" />
                  QUICK DEPLOYMENT WIZARD
                </TronCardTitle>
              </TronCardHeader>
              <TronCardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-green-300 mb-2">Operation Type</label>
                      <Select>
                        <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                          <SelectValue placeholder="Select operation type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-green-500/30">
                          <SelectItem value="counter-propaganda">Counter-Propaganda</SelectItem>
                          <SelectItem value="fact-checking">Fact Checking</SelectItem>
                          <SelectItem value="network-mapping">Network Mapping</SelectItem>
                          <SelectItem value="community-defense">Community Defense</SelectItem>
                        </SelectContent>
                      </Select>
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
                      <label className="block text-sm font-medium text-green-300 mb-2">Threat Level</label>
                      <Select>
                        <SelectTrigger className="bg-black/40 border-green-500/30 text-green-300">
                          <SelectValue placeholder="Assess threat level" />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-green-500/30">
                          <SelectItem value="low">Low - Monitoring</SelectItem>
                          <SelectItem value="medium">Medium - Active Counter</SelectItem>
                          <SelectItem value="high">High - Urgent Response</SelectItem>
                          <SelectItem value="critical">Critical - Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-green-300 mb-2">Operation Name</label>
                      <Input
                        placeholder="e.g., Operation Truth Shield"
                        className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-green-300 mb-2">Target Keywords</label>
                      <Input
                        placeholder="fascist, propaganda, misinformation"
                        className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-green-300 mb-2">Mission Description</label>
                      <Textarea
                        placeholder="Describe the counter-propaganda mission objectives..."
                        className="bg-black/40 border-green-500/30 text-green-300 placeholder-green-500/50 min-h-[100px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <TronButton className="flex-1">
                    <Shield className="w-4 h-4 mr-2" />
                    DEPLOY OPERATION
                  </TronButton>
                  <TronButton variant="outline">
                    <Search className="w-4 h-4 mr-2" />
                    PREVIEW SETUP
                  </TronButton>
                </div>
              </TronCardContent>
            </TronCard>
          </div>
        </TabsContent>

        {/* Identities Tab */}
        <TabsContent value="identities" className="mt-6">
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-mono text-blue-300">ANTI-FASCIST IDENTITIES ({DEMO_IDENTITIES.length})</h3>
              <TronButton size="sm">
                <Plus className="w-4 h-4 mr-2" />
                CREATE IDENTITY
              </TronButton>
            </div>

            {DEMO_IDENTITIES.map((identity) => (
              <TronCard key={identity.id} glowColor="blue">
                <TronCardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-mono font-bold text-blue-300">{identity.name}</h4>
                        <p className="text-sm text-blue-500">{identity.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <TronButton size="sm" variant="outline">
                        <Edit className="w-3 h-3" />
                      </TronButton>
                      <TronButton size="sm" variant="danger">
                        <Trash2 className="w-3 h-3" />
                      </TronButton>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-blue-400 font-mono mb-1">PROFILE</div>
                      <div className="space-y-1 text-blue-300">
                        <div>Age: {identity.age}</div>
                        <div>Location: {identity.location}</div>
                        <div>Background: {identity.background}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-blue-400 font-mono mb-1">COVER STORY</div>
                      <div className="text-blue-300">{identity.cover_story}</div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-blue-400 font-mono mb-2">PERSONALITY TRAITS</div>
                    <div className="flex flex-wrap gap-2">
                      {getPersonalityTraits(identity.personality).map((trait, index) => (
                        <Badge key={index} className="bg-blue-500/20 border-blue-400 text-blue-300">
                          {trait}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-blue-400 font-mono mb-2">CREDIBILITY MARKERS</div>
                    <div className="flex flex-wrap gap-2">
                      {getCredibilityMarkers(identity.credibility_markers).map((marker, index) => (
                        <Badge key={index} className="bg-green-500/20 border-green-400 text-green-300">
                          {marker}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>

        {/* Stances Tab */}
        <TabsContent value="stances" className="mt-6">
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-mono text-purple-300">COUNTER-PROPAGANDA STANCES ({DEMO_STANCES.length})</h3>
              <TronButton size="sm">
                <Plus className="w-4 h-4 mr-2" />
                CREATE STANCE
              </TronButton>
            </div>

            {DEMO_STANCES.map((stance) => (
              <TronCard key={stance.id} glowColor="purple">
                <TronCardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-mono font-bold text-purple-300">{stance.name}</h4>
                        <p className="text-sm text-purple-500">{stance.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-purple-500/20 border-purple-400 text-purple-300">
                        {stance.category ? stance.category.toUpperCase() : "GENERAL"}
                      </Badge>
                      <div className="flex gap-2">
                        <TronButton size="sm" variant="outline">
                          <Edit className="w-3 h-3" />
                        </TronButton>
                        <TronButton size="sm" variant="danger">
                          <Trash2 className="w-3 h-3" />
                        </TronButton>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-purple-400 font-mono mb-1">MESSAGING</div>
                      <div className="space-y-1 text-purple-300">
                        <div>Tone: {stance.tone || "neutral"}</div>
                        <div>Audience: {stance.target_audience || "general"}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-purple-400 font-mono mb-2">KEY TALKING POINTS</div>
                    <div className="space-y-2">
                      {getKeyPoints(stance.key_points).map((point, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                          <div className="text-purple-300 text-sm">{point}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>

        {/* Progs Tab */}
        <TabsContent value="progs" className="mt-6">
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-mono text-orange-300">ACTIVE OPERATIONS ({DEMO_PROGS.length})</h3>
              <TronButton size="sm">
                <Plus className="w-4 h-4 mr-2" />
                CREATE PROG
              </TronButton>
            </div>

            {DEMO_PROGS.map((prog) => (
              <TronCard key={prog.id} glowColor="orange">
                <TronCardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                        <Target className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <h4 className="font-mono font-bold text-orange-300">{prog.name}</h4>
                        <p className="text-sm text-orange-500">{prog.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={`font-mono ${
                          prog.status === "active"
                            ? "bg-green-500/20 border-green-400 text-green-300 animate-pulse"
                            : prog.status === "monitoring"
                              ? "bg-blue-500/20 border-blue-400 text-blue-300"
                              : "bg-yellow-500/20 border-yellow-400 text-yellow-300"
                        }`}
                      >
                        {prog.status ? prog.status.toUpperCase() : "INACTIVE"}
                      </Badge>
                      <div className="flex gap-2">
                        <TronButton size="sm" variant="outline">
                          <Edit className="w-3 h-3" />
                        </TronButton>
                        <TronButton size="sm" variant="danger">
                          <Trash2 className="w-3 h-3" />
                        </TronButton>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <div className="text-orange-400 font-mono mb-1">CONFIGURATION</div>
                      <div className="space-y-1 text-orange-300">
                        <div>Identity: {prog.identity_name || "None"}</div>
                        <div>Stance: {prog.stance_name || "None"}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-orange-400 font-mono mb-1">PARAMETERS</div>
                      <div className="space-y-1 text-orange-300">
                        <div>
                          Engagement:{" "}
                          {prog.parameters?.engagement_rate
                            ? `${(prog.parameters.engagement_rate * 100).toFixed(0)}%`
                            : "0%"}
                        </div>
                        <div>Style: {prog.parameters?.response_style || "neutral"}</div>
                        <div>Priority: {prog.parameters?.fact_check_priority || "medium"}</div>
                      </div>
                    </div>
                  </div>

                  {prog.parameters?.target_keywords && (
                    <div className="mt-4">
                      <div className="text-orange-400 font-mono mb-2">TARGET KEYWORDS</div>
                      <div className="flex flex-wrap gap-2">
                        {prog.parameters.target_keywords.map((keyword: string, index: number) => (
                          <Badge key={index} className="bg-red-500/20 border-red-400 text-red-300">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TronCardContent>
              </TronCard>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
