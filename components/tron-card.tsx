import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ReactNode } from "react"

interface TronCardProps {
  children: ReactNode
  className?: string
  glowColor?: "cyan" | "blue" | "green" | "orange" | "purple"
}

export default function TronCard({ children, className = "", glowColor = "cyan" }: TronCardProps) {
  const glowClasses = {
    cyan: "border-cyan-500/30 shadow-cyan-500/20 hover:shadow-cyan-500/40",
    blue: "border-blue-500/30 shadow-blue-500/20 hover:shadow-blue-500/40",
    green: "border-green-500/30 shadow-green-500/20 hover:shadow-green-500/40",
    orange: "border-orange-500/30 shadow-orange-500/20 hover:shadow-orange-500/40",
    purple: "border-purple-500/30 shadow-purple-500/20 hover:shadow-purple-500/40",
  }

  return (
    <Card
      className={`
        bg-black/40 backdrop-blur-sm border-2 
        ${glowClasses[glowColor]}
        shadow-2xl hover:shadow-2xl
        transition-all duration-300 hover:scale-[1.02]
        ${className}
      `}
    >
      {children}
    </Card>
  )
}

export function TronCardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <CardHeader className={`border-b border-cyan-500/20 ${className}`}>{children}</CardHeader>
}

export function TronCardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <CardTitle className={`text-cyan-400 font-mono ${className}`}>{children}</CardTitle>
}

export function TronCardContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <CardContent className={`text-cyan-100 ${className}`}>{children}</CardContent>
}
