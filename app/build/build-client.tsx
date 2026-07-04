"use client"

import { useState } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import IdentityCard from "@/components/identity-card"
import StanceCard from "@/components/stance-card"
import ProgBuilder from "@/components/prog-builder"
import BuildWizard from "@/components/build-wizard"
import {
  createIdentityAction,
  createProgAction,
  createStanceAction,
  PRESET_IDENTITIES,
  PRESET_STANCES,
} from "./actions"

// Enhanced identity data with UI information
const IDENTITY_DATA = [
  {
    ...PRESET_IDENTITIES[0], // Silent Observer
    personality: ["Quiet", "Observant", "Analytical", "Patient"],
    bestWith: ["Scout", "Shadow", "Sleeper Agent"],
    coverStory: "I prefer to listen and learn before speaking",
  },
  {
    ...PRESET_IDENTITIES[1], // Casual Patriot
    personality: ["Patriotic", "Relatable", "Authentic", "Passionate"],
    bestWith: ["Signal Booster", "Rally Caller", "Supporter"],
    coverStory: "Just a regular American who loves this country",
  },
  {
    ...PRESET_IDENTITIES[2], // Meme Warrior
    personality: ["Humorous", "Creative", "Viral", "Edgy"],
    bestWith: ["Meme Pirate", "Entertainer", "Chaos Agent"],
    coverStory: "I fight political battles with humor and memes",
  },
  {
    ...PRESET_IDENTITIES[3], // Policy Wonk
    personality: ["Intellectual", "Data-driven", "Authoritative", "Detailed"],
    bestWith: ["Fact Checker", "Challenger", "Analyst"],
    coverStory: "I believe in evidence-based political discourse",
  },
  {
    ...PRESET_IDENTITIES[4], // Grassroots Organizer
    personality: ["Community-focused", "Motivational", "Networked", "Local"],
    bestWith: ["Rally Caller", "Connector", "Bridge Builder"],
    coverStory: "Politics starts at the community level",
  },
  {
    ...PRESET_IDENTITIES[5], // Digital Activist
    personality: ["Tech-savvy", "Modern", "Connected", "Strategic"],
    bestWith: ["Signal Booster", "Shadow", "Crisis Responder"],
    coverStory: "Using technology to advance political causes",
  },
  {
    ...PRESET_IDENTITIES[6], // Independent Thinker
    personality: ["Balanced", "Questioning", "Moderate", "Thoughtful"],
    bestWith: ["Bridge Builder", "Sleeper Agent", "Interrogator"],
    coverStory: "I think for myself and question both sides",
  },
  {
    ...PRESET_IDENTITIES[7], // Concerned Parent
    personality: ["Family-focused", "Protective", "Emotional", "Relatable"],
    bestWith: ["Rally Caller", "Supporter", "Guardian"],
    coverStory: "I'm fighting for my children's future",
  },
  {
    ...PRESET_IDENTITIES[8], // Veteran Voice
    personality: ["Honorable", "Disciplined", "Patriotic", "Respected"],
    bestWith: ["Guardian", "Challenger", "Rally Caller"],
    coverStory: "I served my country and continue to defend it",
  },
  {
    ...PRESET_IDENTITIES[9], // Local Champion
    personality: ["Community-minded", "Accessible", "Practical", "Trusted"],
    bestWith: ["Connector", "Bridge Builder", "Educator"],
    coverStory: "Local politics affects us all every day",
  },
]

// Enhanced stance data with abilities and examples
const STANCE_DATA = [
  {
    ...PRESET_STANCES[0], // Scout
    abilities: ["Monitor group activity", "Log conversations", "Track user behavior", "Minimal engagement"],
    targetingType: "Group" as const,
    difficulty: "Beginner" as const,
    examples: ["Intelligence gathering", "Opposition research", "Trend monitoring"],
  },
  {
    ...PRESET_STANCES[1], // Meme Pirate
    abilities: ["Copy viral content", "Cross-post memes", "Redistribute media", "Preserve attribution"],
    targetingType: "Group" as const,
    difficulty: "Beginner" as const,
    examples: ["Content amplification", "Viral spreading", "Cross-platform sharing"],
  },
  {
    ...PRESET_STANCES[2], // Signal Booster
    abilities: ["Amplify messages", "Increase engagement", "Boost visibility", "Strategic timing"],
    targetingType: "Both" as const,
    difficulty: "Intermediate" as const,
    examples: ["Message amplification", "Viral assistance", "Engagement boosting"],
  },
  {
    ...PRESET_STANCES[10], // Shadow
    abilities: ["Follow specific users", "Reply to all posts", "Persistent engagement", "Individual focus"],
    targetingType: "Individual" as const,
    difficulty: "Advanced" as const,
    examples: ["Political figure stalking", "Influencer targeting", "Persistent opposition"],
  },
  {
    ...PRESET_STANCES[11], // Challenger
    abilities: ["Counter arguments", "Fact checking", "Debate initiation", "Opposition research"],
    targetingType: "Individual" as const,
    difficulty: "Advanced" as const,
    examples: ["Political debates", "Fact challenges", "Opposition confrontation"],
  },
  {
    ...PRESET_STANCES[12], // Supporter
    abilities: ["Backup allies", "Amplify friends", "Provide validation", "Social proof"],
    targetingType: "Individual" as const,
    difficulty: "Intermediate" as const,
    examples: ["Ally support", "Friendly amplification", "Validation campaigns"],
  },
  {
    ...PRESET_STANCES[17], // Sleeper Agent
    abilities: ["Build credibility", "Long-term positioning", "Strategic activation", "Trust building"],
    targetingType: "Both" as const,
    difficulty: "Advanced" as const,
    examples: ["Long-term infiltration", "Credibility building", "Strategic positioning"],
  },
  {
    ...PRESET_STANCES[18], // Chaos Agent
    abilities: ["Create division", "Sow confusion", "Disrupt discussions", "Generate conflict"],
    targetingType: "Group" as const,
    difficulty: "Advanced" as const,
    examples: ["Opposition disruption", "Internal conflict", "Confusion campaigns"],
  },
]

interface BuildPageClientProps {
  identities: Array<{ id: string; name: string; description: string }>
  stances: Array<{ id: string; name: string; description: string }>
}

export default function BuildPageClient({ identities, stances }: BuildPageClientProps) {
  const [selectedIdentityPreset, setSelectedIdentityPreset] = useState<string>("")
  const [selectedStancePreset, setSelectedStancePreset] = useState<string>("")
  const [customIdentityDescription, setCustomIdentityDescription] = useState("")
  const [customStanceDescription, setCustomStanceDescription] = useState("")

  const handleCreateIdentity = async () => {
    if (!selectedIdentityPreset) return

    const formData = new FormData()
    formData.append("preset_name", selectedIdentityPreset)
    formData.append("custom_description", customIdentityDescription)

    await createIdentityAction(formData)
    setSelectedIdentityPreset("")
    setCustomIdentityDescription("")
    // Refresh the page to show new identity
    window.location.reload()
  }

  const handleCreateStance = async () => {
    if (!selectedStancePreset) return

    const formData = new FormData()
    formData.append("preset_name", selectedStancePreset)
    formData.append("custom_description", customStanceDescription)

    await createStanceAction(formData)
    setSelectedStancePreset("")
    setCustomStanceDescription("")
    // Refresh the page to show new stance
    window.location.reload()
  }

  const handleCreateProg = async (data: {
    name: string
    description: string
    identity_id: string | null
    stance_id: string | null
  }) => {
    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("description", data.description)
    if (data.identity_id) formData.append("identity_id", data.identity_id)
    if (data.stance_id) formData.append("stance_id", data.stance_id)

    await createProgAction(formData)
    // Refresh the page to show new prog
    window.location.reload()
  }

  return (
    <>
      <TronCard glowColor="green" className="animate-pulse-glow">
        <TronCardHeader>
          <TronCardTitle className="text-2xl">🔧 POLITICAL AGENT CONSTRUCTION</TronCardTitle>
        </TronCardHeader>
        <TronCardContent>
          <p className="text-green-300 font-mono mb-4">BUILD SOPHISTICATED POLITICAL INFLUENCE OPERATIONS</p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="border-l-2 border-green-400 pl-3">
              <div className="text-green-400 font-bold">STEP 1: IDENTITY</div>
              <div className="text-green-300">Choose personality and cover story</div>
            </div>
            <div className="border-l-2 border-blue-400 pl-3">
              <div className="text-blue-400 font-bold">STEP 2: STANCE</div>
              <div className="text-blue-300">Select operational capabilities</div>
            </div>
            <div className="border-l-2 border-purple-400 pl-3">
              <div className="text-purple-400 font-bold">STEP 3: PROG</div>
              <div className="text-purple-300">Combine into deployable agent</div>
            </div>
          </div>
        </TronCardContent>
      </TronCard>

      {/* Build Wizard */}
      <BuildWizard
        identityCount={identities.length}
        stanceCount={stances.length}
        progCount={0} // We don't track progs in this component, but could pass from parent
      />

      {/* Identity Selection */}
      <div>
        <div className="text-green-400 font-mono text-xl font-bold mb-4">STEP 1: SELECT IDENTITY</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
          {IDENTITY_DATA.map((identity) => (
            <IdentityCard
              key={identity.name}
              {...identity}
              selected={selectedIdentityPreset === identity.name}
              onClick={() => setSelectedIdentityPreset(identity.name)}
            />
          ))}
        </div>

        {selectedIdentityPreset && (
          <TronCard glowColor="green" className="mb-6">
            <TronCardHeader>
              <TronCardTitle>CUSTOMIZE {selectedIdentityPreset.toUpperCase()}</TronCardTitle>
            </TronCardHeader>
            <TronCardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label className="text-cyan-400 font-mono text-sm">ADDITIONAL CUSTOMIZATION (OPTIONAL)</Label>
                  <Textarea
                    value={customIdentityDescription}
                    onChange={(e) => setCustomIdentityDescription(e.target.value)}
                    placeholder="Add specific traits, background details, or behavioral modifications..."
                    className="bg-black/40 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-500/50 focus:border-cyan-400 min-h-[80px]"
                  />
                </div>
                <TronButton onClick={handleCreateIdentity}>CREATE IDENTITY</TronButton>
              </div>
            </TronCardContent>
          </TronCard>
        )}
      </div>

      {/* Stance Selection */}
      <div>
        <div className="text-blue-400 font-mono text-xl font-bold mb-4">STEP 2: SELECT STANCE</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {STANCE_DATA.map((stance) => (
            <StanceCard
              key={stance.name}
              {...stance}
              selected={selectedStancePreset === stance.name}
              onClick={() => setSelectedStancePreset(stance.name)}
            />
          ))}
        </div>

        {selectedStancePreset && (
          <TronCard glowColor="blue" className="mb-6">
            <TronCardHeader>
              <TronCardTitle>CUSTOMIZE {selectedStancePreset.toUpperCase()}</TronCardTitle>
            </TronCardHeader>
            <TronCardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label className="text-cyan-400 font-mono text-sm">OPERATIONAL MODIFICATIONS (OPTIONAL)</Label>
                  <Textarea
                    value={customStanceDescription}
                    onChange={(e) => setCustomStanceDescription(e.target.value)}
                    placeholder="Add specific operational parameters, targeting criteria, or behavioral modifications..."
                    className="bg-black/40 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-500/50 focus:border-cyan-400 min-h-[80px]"
                  />
                </div>
                <TronButton onClick={handleCreateStance}>CREATE STANCE</TronButton>
              </div>
            </TronCardContent>
          </TronCard>
        )}
      </div>

      {/* Prog Builder */}
      <div>
        <div className="text-purple-400 font-mono text-xl font-bold mb-4">STEP 3: ASSEMBLE PROG</div>
        <ProgBuilder identities={identities} stances={stances} onCreateProg={handleCreateProg} />
      </div>
    </>
  )
}
