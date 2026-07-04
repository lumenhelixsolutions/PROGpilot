"use client"

import { Badge } from "@/components/ui/badge"
import { Clock, Target, Zap, CheckCircle, AlertCircle } from "lucide-react"

interface TimelineEvent {
  id: string
  timestamp: string
  type: "mission_start" | "success" | "engagement" | "mission_update" | "error"
  title: string
  description: string
  missionName?: string
  progName?: string
}

interface MissionTimelineProps {
  events?: TimelineEvent[]
}

export default function MissionTimeline({ events = [] }: MissionTimelineProps) {
  // Ensure events is always an array
  const safeEvents = Array.isArray(events) ? events : []

  if (safeEvents.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="w-12 h-12 mx-auto text-slate-500 mb-4" />
        <p className="text-slate-400 font-mono">NO RECENT ACTIVITY</p>
        <p className="text-slate-500 text-sm mt-2">Mission events will appear here when agents are active</p>
      </div>
    )
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "mission_start":
        return <Zap className="w-4 h-4" />
      case "success":
        return <CheckCircle className="w-4 h-4" />
      case "engagement":
        return <Target className="w-4 h-4" />
      case "error":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "mission_start":
        return "blue"
      case "success":
        return "green"
      case "engagement":
        return "purple"
      case "error":
        return "red"
      default:
        return "gray"
    }
  }

  return (
    <div className="space-y-4">
      {safeEvents.map((event, index) => {
        const color = getEventColor(event.type)
        const icon = getEventIcon(event.type)

        return (
          <div
            key={event.id || index}
            className="flex items-start gap-4 p-4 border border-slate-700 rounded-lg bg-slate-800/50"
          >
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full bg-${color}-500/20 border border-${color}-500/30 flex items-center justify-center text-${color}-400`}
            >
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h4 className={`font-mono font-bold text-${color}-300`}>{event.title}</h4>
                <span className="text-xs text-slate-500 font-mono">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-slate-300 text-sm mb-2">{event.description}</p>
              <div className="flex items-center gap-2">
                {event.missionName && (
                  <Badge variant="outline" className="text-xs">
                    {event.missionName}
                  </Badge>
                )}
                {event.progName && (
                  <Badge variant="secondary" className="text-xs">
                    {event.progName}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
