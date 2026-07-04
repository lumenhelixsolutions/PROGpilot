export type AppMode = "demo" | "beta"

export function getAppMode(): AppMode {
  if (typeof window === "undefined") {
    return "demo" // Default to demo mode during server-side rendering
  }

  try {
    const stored = localStorage.getItem("progpilot-mode")
    return stored === "beta" ? "beta" : "demo"
  } catch {
    return "demo"
  }
}

export function setAppMode(mode: AppMode): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("progpilot-mode", mode)
    } catch {
      // Ignore localStorage errors
    }
  }
}

export function isDemoMode(): boolean {
  return getAppMode() === "demo"
}

export function getDemoUser() {
  return {
    userId: "550e8400-e29b-41d4-a716-446655440000", // Proper UUID format
    email: "demo@progpilot.com",
    name: "Demo User",
  }
}

// Demo data for simulation
export const DEMO_DATA = {
  identities: [
    {
      id: "identity-1",
      name: "Progressive Activist",
      description: "Climate change advocate with strong environmental stance",
      personality: "Passionate, informed, solution-oriented",
      created_at: new Date().toISOString(),
    },
    {
      id: "identity-2",
      name: "Conservative Voice",
      description: "Traditional values supporter focused on economic growth",
      personality: "Pragmatic, business-focused, community-oriented",
      created_at: new Date().toISOString(),
    },
  ],
  stances: [
    {
      id: "stance-1",
      topic: "Climate Policy",
      position: "Support aggressive renewable energy transition",
      reasoning: "Economic and environmental benefits outweigh short-term costs",
      created_at: new Date().toISOString(),
    },
    {
      id: "stance-2",
      topic: "Healthcare Reform",
      position: "Expand public healthcare options while preserving choice",
      reasoning: "Balance accessibility with market competition",
      created_at: new Date().toISOString(),
    },
  ],
  progs: [
    {
      id: "prog-1",
      name: "EcoWarrior",
      identity_id: "identity-1",
      stance_id: "stance-1",
      description: "Environmental advocacy agent",
      created_at: new Date().toISOString(),
    },
    {
      id: "prog-2",
      name: "PolicyWatch",
      identity_id: "identity-2",
      stance_id: "stance-2",
      description: "Healthcare policy monitoring agent",
      created_at: new Date().toISOString(),
    },
  ],
  missions: [
    {
      id: "mission-1",
      name: "Operation Deep Watch",
      description: "Monitor environmental policy discussions",
      prog_id: "prog-1",
      prog_name: "EcoWarrior",
      target_name: "Climate Action Groups",
      status: "running",
      created_at: new Date().toISOString(),
      logs: [
        { timestamp: new Date().toISOString(), message: "Monitoring 15 Facebook groups", type: "info" },
        { timestamp: new Date().toISOString(), message: "Detected policy discussion spike", type: "alert" },
        { timestamp: new Date().toISOString(), message: "Engaging with 3 key influencers", type: "action" },
      ],
    },
    {
      id: "mission-2",
      name: "Meme Distribution Network",
      description: "Share healthcare awareness content",
      prog_id: "prog-2",
      prog_name: "PolicyWatch",
      target_name: "Healthcare Forums",
      status: "paused",
      created_at: new Date().toISOString(),
      logs: [
        { timestamp: new Date().toISOString(), message: "Content queue prepared", type: "info" },
        { timestamp: new Date().toISOString(), message: "Paused for review", type: "warning" },
      ],
    },
  ],
  targets: [
    {
      id: "target-1",
      name: "Climate Action Groups",
      platform: "facebook",
      type: "group",
      description: "Environmental advocacy communities",
    },
    {
      id: "target-2",
      name: "Healthcare Forums",
      platform: "facebook",
      type: "group",
      description: "Healthcare policy discussion groups",
    },
    {
      id: "target-3",
      name: "Political News Pages",
      platform: "facebook",
      type: "page",
      description: "Major political news outlets",
    },
  ],
  connections: [
    {
      id: "conn-1",
      platform: "facebook",
      status: "active",
      account_name: "EcoAdvocate2024",
      created_at: new Date().toISOString(),
    },
    {
      id: "conn-2",
      platform: "facebook",
      status: "active",
      account_name: "PolicyWatcher",
      created_at: new Date().toISOString(),
    },
  ],
}
