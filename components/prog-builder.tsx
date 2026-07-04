"use client"

import type React from "react"

import { useState } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface ProgBuilderProps {
  identities: Array<{ id: string; name: string; description: string }>
  stances: Array<{ id: string; name: string; description: string }>
  onCreateProg: (data: {
    name: string
    description: string
    identity_id: string | null
    stance_id: string | null
  }) => void
}

const PREMADE_EXAMPLES = [
  {
    name: "Silent Watcher",
    identity: "Silent Observer",
    stance: "Scout",
    description: "Monitors political groups and logs all activity without engaging",
    objective: "Intelligence gathering on opposition groups",
  },
  {
    name: "Meme Operative",
    identity: "Meme Warrior",
    stance: "Meme Pirate",
    description: "Copies viral political memes from source groups to friendly groups",
    objective: "Content redistribution and viral amplification",
  },
  {
    name: "Shadow Stalker",
    identity: "Digital Activist",
    stance: "Shadow",
    description: "Follows specific political figures and replies to everything they post",
    objective: "Individual targeting and persistent engagement",
  },
  {
    name: "Patriot Booster",
    identity: "Casual Patriot",
    stance: "Signal Booster",
    description: "Amplifies conservative messages and talking points naturally",
    objective: "Organic-seeming message amplification",
  },
  {
    name: "Policy Challenger",
    identity: "Policy Wonk",
    stance: "Challenger",
    description: "Targets liberal politicians with data-driven counter-arguments",
    objective: "Intellectual opposition and fact-based challenges",
  },
  {
    name: "Sleeper Cell",
    identity: "Independent Thinker",
    stance: "Sleeper Agent",
    description: "Builds credibility over months, activates during key political moments",
    objective: "Long-term influence and strategic activation",
  },
]

export default function ProgBuilder({ identities = [], stances = [], onCreateProg }: ProgBuilderProps) {
  const [selectedExample, setSelectedExample] = useState<(typeof PREMADE_EXAMPLES)[0] | null>(null)
  const [selectedIdentity, setSelectedIdentity] = useState<string>("")
  const [selectedStance, setSelectedStance] = useState<string>("")
  const [progName, setProgName] = useState("")
  const [progDescription, setProgDescription] = useState("")

  const handleExampleSelect = (example: (typeof PREMADE_EXAMPLES)[0]) => {
    setSelectedExample(example)
    setProgName(example.name)
    setProgDescription(example.description)

    // Find matching identity and stance IDs
    const identity = identities.find((i) => i.name === example.identity)
    const stance = stances.find((s) => s.name === example.stance)

    setSelectedIdentity(identity?.id || "")
    setSelectedStance(stance?.id || "")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onCreateProg({
      name: progName,
      description: progDescription,
      identity_id: selectedIdentity || null,
      stance_id: selectedStance || null,
    })

    // Reset form
    setSelectedExample(null)
    setSelectedIdentity("")
    setSelectedStance("")
    setProgName("")
    setProgDescription("")
  }

  return (
    <TronCard glowColor="purple">
      <TronCardHeader>
        <TronCardTitle>PROG ASSEMBLY STATION</TronCardTitle>
      </TronCardHeader>
      <TronCardContent>
        {/* Show message if no identities or stances */}
        {(identities.length === 0 || stances.length === 0) && (
          <div className="mb-6 p-4 border-2 border-orange-500/30 bg-orange-500/10 rounded-lg">
            <div className="text-orange-400 font-mono font-bold mb-2">⚠️ COMPONENTS REQUIRED</div>
            <div className="text-orange-300 text-sm">
              {identities.length === 0 && "Create at least one Identity. "}
              {stances.length === 0 && "Create at least one Stance. "}
              Complete Steps 1 and 2 before assembling progs.
            </div>
          </div>
        )}

        {/* Premade Examples */}
        <div className="mb-6">
          <div className="text-cyan-400 font-mono text-sm font-bold mb-4">QUICK DEPLOY TEMPLATES:</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {PREMADE_EXAMPLES.map((example, index) => {
              const hasIdentity = identities.some((i) => i.name === example.identity)
              const hasStance = stances.some((s) => s.name === example.stance)
              const canDeploy = hasIdentity && hasStance

              return (
                <div
                  key={index}
                  className={`border-2 rounded-lg p-3 transition-all duration-300 ${
                    canDeploy
                      ? selectedExample?.name === example.name
                        ? "border-purple-400 bg-purple-500/20 scale-105 cursor-pointer"
                        : "border-purple-500/30 bg-purple-500/10 hover:border-purple-400 hover:bg-purple-500/15 cursor-pointer"
                      : "border-gray-500/30 bg-gray-500/10 opacity-50 cursor-not-allowed"
                  }`}
                  onClick={() => canDeploy && handleExampleSelect(example)}
                >
                  <div className="font-mono font-bold text-purple-300 text-sm mb-2">{example.name}</div>
                  <div className="flex gap-1 mb-2">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        hasIdentity
                          ? "border-green-500/50 text-green-400"
                          : "border-gray-500/50 text-gray-400 line-through"
                      }`}
                    >
                      {example.identity}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        hasStance ? "border-blue-500/50 text-blue-400" : "border-gray-500/50 text-gray-400 line-through"
                      }`}
                    >
                      {example.stance}
                    </Badge>
                  </div>
                  <div className="text-xs text-purple-200 mb-2">{example.description}</div>
                  <div className="text-xs text-orange-400 italic">→ {example.objective}</div>
                  {!canDeploy && <div className="text-xs text-red-400 mt-2">Missing required components</div>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Custom Prog Builder */}
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="text-cyan-400 font-mono text-sm">PROG NAME</Label>
              <Input
                value={progName}
                onChange={(e) => setProgName(e.target.value)}
                placeholder="e.g., Silent Watcher"
                required
                className="bg-black/40 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-500/50 focus:border-cyan-400"
              />
            </div>
            <div className="grid gap-2">
              <Label className="text-cyan-400 font-mono text-sm">OBJECTIVE</Label>
              <Input
                value={progDescription}
                onChange={(e) => setProgDescription(e.target.value)}
                placeholder="What this prog will accomplish..."
                required
                className="bg-black/40 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-500/50 focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="text-cyan-400 font-mono text-sm">IDENTITY</Label>
              <select
                value={selectedIdentity}
                onChange={(e) => setSelectedIdentity(e.target.value)}
                className="bg-black/40 border-2 border-cyan-500/30 rounded-md h-10 px-3 text-sm text-cyan-100 focus:border-cyan-400"
                required
              >
                <option value="" className="bg-black">
                  SELECT IDENTITY
                </option>
                {identities.map((identity) => (
                  <option key={identity.id} value={identity.id} className="bg-black">
                    {identity.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label className="text-cyan-400 font-mono text-sm">STANCE</Label>
              <select
                value={selectedStance}
                onChange={(e) => setSelectedStance(e.target.value)}
                className="bg-black/40 border-2 border-cyan-500/30 rounded-md h-10 px-3 text-sm text-cyan-100 focus:border-cyan-400"
                required
              >
                <option value="" className="bg-black">
                  SELECT STANCE
                </option>
                {stances.map((stance) => (
                  <option key={stance.id} value={stance.id} className="bg-black">
                    {stance.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedIdentity && selectedStance && (
            <div className="border-2 border-cyan-500/30 rounded-lg p-4 bg-cyan-500/5">
              <div className="text-cyan-400 font-mono text-sm font-bold mb-2">PROG PREVIEW:</div>
              <div className="text-sm text-cyan-200">
                <strong>{identities.find((i) => i.id === selectedIdentity)?.name}</strong> +{" "}
                <strong>{stances.find((s) => s.id === selectedStance)?.name}</strong>
              </div>
              <div className="text-xs text-cyan-300 mt-2">
                This prog will use the {identities.find((i) => i.id === selectedIdentity)?.name} personality with{" "}
                {stances.find((s) => s.id === selectedStance)?.name} operational capabilities.
              </div>
            </div>
          )}

          <TronButton type="submit" disabled={identities.length === 0 || stances.length === 0}>
            ASSEMBLE PROG
          </TronButton>
        </form>
      </TronCardContent>
    </TronCard>
  )
}
