"use client"

import { useState } from "react"
import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface BuildWizardProps {
  identityCount: number
  stanceCount: number
  progCount: number
}

export default function BuildWizard({ identityCount, stanceCount, progCount }: BuildWizardProps) {
  const [currentStep, setCurrentStep] = useState(
    identityCount === 0 ? 1 : stanceCount === 0 ? 2 : progCount === 0 ? 3 : 4,
  )

  const steps = [
    {
      id: 1,
      title: "Create Identity",
      description: "Choose a political persona for your agent",
      completed: identityCount > 0,
      count: identityCount,
      color: "green",
    },
    {
      id: 2,
      title: "Select Stance",
      description: "Define operational capabilities and behavior",
      completed: stanceCount > 0,
      count: stanceCount,
      color: "blue",
    },
    {
      id: 3,
      title: "Assemble Prog",
      description: "Combine identity and stance into deployable agent",
      completed: progCount > 0,
      count: progCount,
      color: "purple",
    },
    {
      id: 4,
      title: "Ready to Deploy",
      description: "Your agents are ready for mission deployment",
      completed: progCount > 0,
      count: progCount,
      color: "cyan",
    },
  ]

  const completedSteps = steps.filter((step) => step.completed).length
  const progress = (completedSteps / steps.length) * 100

  return (
    <TronCard glowColor="cyan" className="mb-6">
      <TronCardHeader>
        <div className="flex items-center justify-between">
          <TronCardTitle>BUILD PROGRESS</TronCardTitle>
          <Badge className="bg-cyan-500/20 border-cyan-400 text-cyan-300">
            {completedSteps}/{steps.length} COMPLETE
          </Badge>
        </div>
      </TronCardHeader>
      <TronCardContent>
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-cyan-400 font-mono">COMPLETION PROGRESS</span>
            <span className="text-cyan-300 font-mono">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3 bg-black/40 border border-cyan-500/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`border-2 rounded-lg p-3 transition-all duration-300 ${
                step.completed
                  ? `border-${step.color}-400 bg-${step.color}-500/20`
                  : step.id === currentStep
                    ? "border-orange-400 bg-orange-500/20 animate-pulse"
                    : "border-gray-500/30 bg-gray-500/10"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`font-mono font-bold text-sm ${
                    step.completed
                      ? `text-${step.color}-300`
                      : step.id === currentStep
                        ? "text-orange-300"
                        : "text-gray-400"
                  }`}
                >
                  {step.title}
                </div>
                <div className="flex items-center gap-1">
                  {step.completed && <span className="text-green-400 text-xs">✓</span>}
                  {step.count > 0 && (
                    <Badge
                      className={`text-xs bg-${step.color}-500/20 border-${step.color}-400/50 text-${step.color}-300`}
                    >
                      {step.count}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-xs text-gray-400">{step.description}</div>
            </div>
          ))}
        </div>

        {completedSteps < steps.length && (
          <div className="mt-4 p-3 border-2 border-orange-500/30 bg-orange-500/10 rounded-lg">
            <div className="text-orange-400 font-mono font-bold text-sm mb-1">NEXT STEP:</div>
            <div className="text-orange-300 text-sm">
              {steps.find((step) => !step.completed)?.description || "Complete all steps to proceed"}
            </div>
          </div>
        )}
      </TronCardContent>
    </TronCard>
  )
}
