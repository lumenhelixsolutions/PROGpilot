"use server"

import { getDb, isDbConfigured } from "@/lib/db"
import { getDemoUser } from "@/lib/demo"
import { FacebookIntegration } from "@/lib/facebook"

export async function sendAgentCommandAction(missionId: string, message: string) {
  if (!isDbConfigured()) throw new Error("Database not configured")

  const user = getDemoUser()
  const sql = getDb()

  // Get mission details
  const missions = await sql<any[]>`
    select * from missions where id = ${missionId} and user_id = ${user.userId} limit 1
  `

  if (missions.length === 0) {
    throw new Error("Mission not found")
  }

  const mission = missions[0]

  // Process the command and generate response
  const response = await processAgentCommand(mission, message)

  // Log the interaction
  const currentLogs = Array.isArray(mission.logs) ? mission.logs : []
  const newLogs = [
    ...currentLogs,
    {
      ts: new Date().toISOString(),
      type: "chat",
      sender: "user",
      message: message,
    },
    {
      ts: new Date().toISOString(),
      type: "chat",
      sender: "agent",
      message: response.message,
      status: response.status,
    },
  ]

  // Update mission with new logs and any parameter changes
  await sql`
    update missions 
    set logs = ${JSON.stringify(newLogs)}::jsonb,
        parameters = ${JSON.stringify(response.updatedParameters)}::jsonb,
        updated_at = now()
    where id = ${missionId}
  `

  return {
    response: response.message,
    status: response.status,
  }
}

export async function getRealtimeDataAction(missionId: string) {
  if (!isDbConfigured()) return {}

  const user = getDemoUser()
  const sql = getDb()

  // Get mission and connection details
  const missions = await sql<any[]>`
    select m.*, te.external_id, te.name as target_name
    from missions m
    left join target_entities te on te.id = (m.parameters->>'source_entity_id')::uuid
    where m.id = ${missionId} and m.user_id = ${user.userId}
    limit 1
  `

  if (missions.length === 0) return {}

  const mission = missions[0]
  const params = mission.parameters || {}

  // Get Facebook connection
  const connections = await sql<any[]>`
    select * from platform_connections
    where user_id = ${user.userId} and platform = 'facebook'
    order by created_at desc
    limit 1
  `

  if (connections.length === 0) {
    return {
      postsMonitored: 0,
      engagements: 0,
      targetsHit: 0,
      recentActivity: [],
    }
  }

  try {
    const fb = new FacebookIntegration(connections[0].access_token)

    // Get recent posts from target
    const posts = await fb.fetchGroupPosts(mission.external_id, Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours

    // Count engagements from copied_posts
    const engagements = await sql<any[]>`
      select count(*) as count from copied_posts where mission_id = ${missionId}
    `

    // Generate activity log
    const recentActivity = posts.slice(0, 10).map((post: any) => ({
      timestamp: post.created_time,
      description: `New post detected from ${post.from?.name || "Unknown"}: ${(post.message || "").substring(0, 100)}...`,
    }))

    return {
      postsMonitored: posts.length,
      engagements: engagements[0]?.count || 0,
      targetsHit: (params.target_users || []).length,
      recentActivity,
    }
  } catch (error) {
    console.error("Error fetching realtime data:", error)
    return {
      postsMonitored: 0,
      engagements: 0,
      targetsHit: 0,
      recentActivity: [],
    }
  }
}

async function processAgentCommand(
  mission: any,
  command: string,
): Promise<{
  message: string
  status: string
  updatedParameters: any
}> {
  const params = { ...mission.parameters }
  const lowerCommand = command.toLowerCase()

  // Status requests
  if (lowerCommand.includes("status") || lowerCommand.includes("report")) {
    const targetUsers = params.target_users || []
    const engagementRate = params.engagement_rate || 0.5
    const lastActivity = params.last_checked_at ? new Date(params.last_checked_at).toLocaleString() : "Never"

    return {
      message: `Mission Status: ${mission.status.toUpperCase()}\nTarget Users: ${targetUsers.length > 0 ? targetUsers.join(", ") : "General group engagement"}\nEngagement Rate: ${(engagementRate * 100).toFixed(0)}%\nLast Activity: ${lastActivity}\nReply Style: ${params.reply_style || "neutral"}`,
      status: "info",
      updatedParameters: params,
    }
  }

  // Engagement rate changes
  if (lowerCommand.includes("engagement") || lowerCommand.includes("rate")) {
    const rateMatch = command.match(/(\d+)%?/)
    if (rateMatch) {
      const newRate = Math.min(100, Math.max(0, Number.parseInt(rateMatch[1]))) / 100
      params.engagement_rate = newRate
      return {
        message: `Engagement rate updated to ${(newRate * 100).toFixed(0)}%. I'll now engage with ${(newRate * 100).toFixed(0)}% of relevant posts.`,
        status: "success",
        updatedParameters: params,
      }
    }
  }

  // Stealth mode
  if (lowerCommand.includes("stealth") || lowerCommand.includes("quiet")) {
    params.engagement_rate = 0.1
    params.reply_style = "neutral"
    return {
      message:
        "Switching to stealth mode. Engagement rate reduced to 10%, using neutral reply style. I'll maintain minimal visibility while continuing surveillance.",
      status: "success",
      updatedParameters: params,
    }
  }

  // Aggressive mode
  if (lowerCommand.includes("aggressive") || lowerCommand.includes("boost")) {
    params.engagement_rate = 0.8
    params.reply_style = "challenging"
    return {
      message:
        "Switching to aggressive mode. Engagement rate increased to 80%, using challenging reply style. Expect increased activity and confrontational responses.",
      status: "warning",
      updatedParameters: params,
    }
  }

  // Target changes
  if (lowerCommand.includes("target") && (lowerCommand.includes("add") || lowerCommand.includes("remove"))) {
    const userMatch = command.match(/@?(\w+)/g)
    if (userMatch) {
      const users = userMatch.map((u) => u.replace("@", ""))
      if (lowerCommand.includes("add")) {
        const currentTargets = params.target_users || []
        params.target_users = [...new Set([...currentTargets, ...users])]
        return {
          message: `Added ${users.join(", ")} to target list. Now targeting: ${params.target_users.join(", ")}`,
          status: "success",
          updatedParameters: params,
        }
      } else if (lowerCommand.includes("remove")) {
        params.target_users = (params.target_users || []).filter((u: string) => !users.includes(u))
        return {
          message: `Removed ${users.join(", ")} from target list. Current targets: ${params.target_users.length > 0 ? params.target_users.join(", ") : "None (general engagement)"}`,
          status: "success",
          updatedParameters: params,
        }
      }
    }
  }

  // Reply style changes
  const styles = ["supportive", "challenging", "questioning", "neutral", "aggressive", "mimicking"]
  const styleMatch = styles.find((style) => lowerCommand.includes(style))
  if (styleMatch) {
    params.reply_style = styleMatch
    return {
      message: `Reply style changed to ${styleMatch}. I'll adjust my communication approach accordingly.`,
      status: "success",
      updatedParameters: params,
    }
  }

  // Pause/Resume
  if (lowerCommand.includes("pause") || lowerCommand.includes("stop")) {
    return {
      message:
        "Mission paused. I'll stop all engagement activities until you resume operations. Use the Observe page to change status back to running.",
      status: "warning",
      updatedParameters: params,
    }
  }

  // Default response for unrecognized commands
  return {
    message: `Command received: "${command}". I understand you want me to adjust my behavior, but I need more specific instructions. Try commands like:\n• "What's your status?"\n• "Increase engagement to 70%"\n• "Switch to aggressive mode"\n• "Add target @username"\n• "Change to supportive replies"`,
    status: "info",
    updatedParameters: params,
  }
}
