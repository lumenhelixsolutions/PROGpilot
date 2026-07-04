"use client"

import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import { Badge } from "@/components/ui/badge"

interface IdentityCardProps {
  name: string
  description: string
  personality: string[]
  bestWith: string[]
  coverStory: string
  selected?: boolean
  onClick?: () => void
}

export default function IdentityCard({
  name,
  description,
  personality,
  bestWith,
  coverStory,
  selected = false,
  onClick,
}: IdentityCardProps) {
  return (
    <TronCard
      className={`cursor-pointer transition-all duration-300 ${
        selected ? "ring-2 ring-cyan-400 scale-105" : "hover:scale-102"
      }`}
      glowColor={selected ? "cyan" : "green"}
      onClick={onClick}
    >
      <TronCardHeader>
        <TronCardTitle className="text-lg">{name}</TronCardTitle>
      </TronCardHeader>
      <TronCardContent>
        <p className="text-green-200 text-sm mb-4">{description}</p>

        <div className="mb-4">
          <div className="text-green-400 font-mono text-xs font-bold mb-2">PERSONALITY TRAITS:</div>
          <div className="flex flex-wrap gap-1">
            {personality.map((trait, index) => (
              <Badge key={index} variant="outline" className="text-xs border-green-500/30 text-green-300">
                {trait}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <div className="text-green-400 font-mono text-xs font-bold mb-2">WORKS BEST WITH:</div>
          <div className="text-xs text-green-300">
            {bestWith.map((stance, index) => (
              <span key={index} className="text-cyan-400">
                {stance}
                {index < bestWith.length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="text-green-400 font-mono text-xs font-bold mb-2">COVER STORY:</div>
          <p className="text-xs text-green-300 italic">"{coverStory}"</p>
        </div>
      </TronCardContent>
    </TronCard>
  )
}
