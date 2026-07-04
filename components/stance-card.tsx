"use client"

import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import { Badge } from "@/components/ui/badge"

interface StanceCardProps {
  name: string
  description: string
  abilities: string[]
  targetingType: "Individual" | "Group" | "Both"
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  examples: string[]
  selected?: boolean
  onClick?: () => void
}

export default function StanceCard({
  name,
  description,
  abilities,
  targetingType,
  difficulty,
  examples,
  selected = false,
  onClick,
}: StanceCardProps) {
  const difficultyColors = {
    Beginner: "bg-green-500/20 border-green-400 text-green-300",
    Intermediate: "bg-yellow-500/20 border-yellow-400 text-yellow-300",
    Advanced: "bg-red-500/20 border-red-400 text-red-300",
  }

  const targetingColors = {
    Individual: "bg-purple-500/20 border-purple-400 text-purple-300",
    Group: "bg-blue-500/20 border-blue-400 text-blue-300",
    Both: "bg-cyan-500/20 border-cyan-400 text-cyan-300",
  }

  return (
    <TronCard
      className={`cursor-pointer transition-all duration-300 ${
        selected ? "ring-2 ring-cyan-400 scale-105" : "hover:scale-102"
      }`}
      glowColor={selected ? "cyan" : "blue"}
      onClick={onClick}
    >
      <TronCardHeader>
        <div className="flex items-center justify-between">
          <TronCardTitle className="text-lg">{name}</TronCardTitle>
          <div className="flex gap-2">
            <Badge className={difficultyColors[difficulty]}>{difficulty}</Badge>
            <Badge className={targetingColors[targetingType]}>{targetingType}</Badge>
          </div>
        </div>
      </TronCardHeader>
      <TronCardContent>
        <p className="text-cyan-200 text-sm mb-4">{description}</p>

        <div className="mb-4">
          <div className="text-cyan-400 font-mono text-xs font-bold mb-2">ABILITIES:</div>
          <ul className="text-xs text-cyan-300 space-y-1">
            {abilities.map((ability, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-cyan-500">•</span>
                <span>{ability}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-cyan-400 font-mono text-xs font-bold mb-2">USE CASES:</div>
          <ul className="text-xs text-cyan-300 space-y-1">
            {examples.map((example, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-orange-400">→</span>
                <span>{example}</span>
              </li>
            ))}
          </ul>
        </div>
      </TronCardContent>
    </TronCard>
  )
}
