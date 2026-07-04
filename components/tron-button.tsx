import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"

interface TronButtonProps {
  children: ReactNode
  variant?: "primary" | "secondary" | "outline" | "danger"
  size?: "sm" | "default" | "lg"
  className?: string
  onClick?: () => void
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  asChild?: boolean
}

export default function TronButton({
  children,
  variant = "primary",
  size = "default",
  className = "",
  ...props
}: TronButtonProps) {
  const variants = {
    primary: `
      bg-gradient-to-r from-cyan-600 to-blue-600 
      hover:from-cyan-500 hover:to-blue-500
      border-2 border-cyan-400/50 hover:border-cyan-300
      text-white font-mono font-semibold
      shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40
      transition-all duration-300
    `,
    secondary: `
      bg-gradient-to-r from-slate-700 to-slate-600
      hover:from-slate-600 hover:to-slate-500
      border-2 border-slate-400/50 hover:border-slate-300
      text-cyan-100 font-mono font-semibold
      shadow-lg shadow-slate-500/25 hover:shadow-slate-500/40
      transition-all duration-300
    `,
    outline: `
      bg-transparent hover:bg-cyan-500/10
      border-2 border-cyan-400/50 hover:border-cyan-300
      text-cyan-400 hover:text-cyan-300 font-mono font-semibold
      shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40
      transition-all duration-300
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-pink-600
      hover:from-red-500 hover:to-pink-500
      border-2 border-red-400/50 hover:border-red-300
      text-white font-mono font-semibold
      shadow-lg shadow-red-500/25 hover:shadow-red-500/40
      transition-all duration-300
    `,
  }

  return (
    <Button
      className={`
        ${variants[variant]}
        hover:scale-105 active:scale-95
        ${className}
      `}
      size={size}
      {...props}
    >
      {children}
    </Button>
  )
}
