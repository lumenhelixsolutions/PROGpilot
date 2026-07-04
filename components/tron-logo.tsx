"use client"

export default function TronLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <svg width="32" height="32" viewBox="0 0 32 32" className="text-cyan-400">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" />
              <stop offset="100%" stopColor="#0080ff" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer ring */}
          <circle cx="16" cy="16" r="14" fill="none" stroke="url(#logoGradient)" strokeWidth="1" filter="url(#glow)" />

          {/* Inner geometric pattern */}
          <path
            d="M8 16 L16 8 L24 16 L16 24 Z"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="1.5"
            filter="url(#glow)"
          />

          {/* Center dot */}
          <circle cx="16" cy="16" r="2" fill="url(#logoGradient)" filter="url(#glow)" />

          {/* Corner accents */}
          <path d="M4 4 L8 4 L8 8" stroke="url(#logoGradient)" strokeWidth="1" fill="none" />
          <path d="M28 4 L24 4 L24 8" stroke="url(#logoGradient)" strokeWidth="1" fill="none" />
          <path d="M4 28 L8 28 L8 24" stroke="url(#logoGradient)" strokeWidth="1" fill="none" />
          <path d="M28 28 L24 28 L24 24" stroke="url(#logoGradient)" strokeWidth="1" fill="none" />
        </svg>
      </div>
      <span className="font-mono text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        ProgPilot
      </span>
    </div>
  )
}
