import { type NextRequest, NextResponse } from "next/server"
import { getDb, isDbConfigured } from "@/lib/db"
import { FacebookIntegration } from "@/lib/facebook"

export async function POST(_req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "DATABASE_URL not set. Configure database to run agent scheduler." },
      { status: 200 },
    )
  }

  const sql = getDb()

  const missions = await sql<any[]>`
    select *
    from missions
    where status = 'running'
  `

  for (const mission of missions) {
    try {
      const params = mission.parameters || {}
      if (params.type !== "political_ops" && params.type !== "meme_scout") continue

      const source_entity_id = params.source_entity_id as string
      const destination_entity_id = params.destination_entity_id as string

      const [sourceRow] = await sql<any[]>`select * from target_entities where id = ${source_entity_id} limit 1`
      if (!sourceRow) {
        await appendLog(sql, mission.id, `Missing source entity`)
        continue
      }

      const [conn] = await sql<any[]>`
        select * from platform_connections
        where user_id = ${mission.user_id} and platform = 'facebook'
        order by created_at desc
        limit 1
      `
      if (!conn?.access_token) {
        await appendLog(sql, mission.id, `No Facebook connection found`)
        continue
      }

      const fb = new FacebookIntegration(conn.access_token)
      const since = params.last_checked_at ? new Date(params.last_checked_at).getTime() : undefined

      const posts = await fb.fetchGroupPosts(sourceRow.external_id, since)

      // Handle different mission types
      if (params.type === "political_ops") {
        await handlePoliticalOps(sql, fb, mission, posts, params, sourceRow)
      } else if (params.type === "meme_scout") {
        await handleMemeScout(sql, fb, mission, posts, params, sourceRow)
      }

      const nowIso = new Date().toISOString()
      const newParams = { ...(params || {}), last_checked_at: nowIso }
      await sql`
        update missions set parameters = ${JSON.stringify(newParams)}::jsonb, updated_at = now()
        where id = ${mission.id}
      `
    } catch (e: any) {
      await appendLog(sql, mission.id, `Mission error: ${e.message}`)
    }
  }

  return NextResponse.json({ ok: true, processed: missions.length })
}

async function handlePoliticalOps(
  sql: any,
  fb: FacebookIntegration,
  mission: any,
  posts: any[],
  params: any,
  sourceRow: any,
) {
  const targetUsers = params.target_users || []
  const engagementRate = params.engagement_rate || 0.5
  const replyStyle = params.reply_style || "neutral"

  for (const post of posts) {
    const postAuthor = post.from?.name || post.from?.id
    const shouldEngage = Math.random() < engagementRate

    // Check if this post is from a target user
    const isTargetUser =
      targetUsers.length === 0 ||
      targetUsers.some((target: string) => postAuthor?.toLowerCase().includes(target.toLowerCase()))

    if (isTargetUser && shouldEngage) {
      const source_post_id = String(post.id)

      // Check if we've already engaged with this post
      const existing = await sql<any[]>`
        select id from copied_posts where mission_id = ${mission.id} and source_post_id = ${source_post_id} limit 1
      `
      if (existing.length > 0) continue

      // Generate response based on reply style
      const response = generatePoliticalResponse(post, replyStyle, mission)

      try {
        // Simulate delay
        const delayMin = params.response_delay?.min || 5
        const delayMax = params.response_delay?.max || 30
        const delay = Math.random() * (delayMax - delayMin) + delayMin

        await appendLog(
          sql,
          mission.id,
          `Engaging with ${postAuthor} (${replyStyle} style) - delay: ${delay.toFixed(1)}min`,
        )

        // Record the engagement
        await sql`
          insert into copied_posts (mission_id, source_post_id, destination_post_id)
          values (${mission.id}, ${source_post_id}, ${"political_engagement"})
        `
      } catch (e: any) {
        await appendLog(sql, mission.id, `Failed to engage with ${source_post_id}: ${e.message}`)
      }
    }
  }
}

async function handleMemeScout(
  sql: any,
  fb: FacebookIntegration,
  mission: any,
  posts: any[],
  params: any,
  sourceRow: any,
) {
  const destination_entity_id = params.destination_entity_id
  if (!destination_entity_id) return

  const [destRow] = await sql<any[]>`select * from target_entities where id = ${destination_entity_id} limit 1`
  if (!destRow) return

  const memes = filterMemeLikePosts(posts)

  for (const post of memes) {
    const source_post_id = String(post.id)

    const dup = await sql<any[]>`
      select id from copied_posts where mission_id = ${mission.id} and source_post_id = ${source_post_id} limit 1
    `
    if (dup.length > 0) continue

    const message: string = post.message ?? "Shared via Meme Scout"
    let link: string | undefined = undefined

    const attachments = extractAttachmentLinks(post)
    if (attachments.length > 0) {
      link = attachments[0]
    }

    try {
      const result = await fb.postToGroupFeed(destRow.external_id, message, link)
      const dest_post_id = result?.id ?? null

      await sql`
        insert into copied_posts (mission_id, source_post_id, destination_post_id)
        values (${mission.id}, ${source_post_id}, ${dest_post_id})
      `
      await appendLog(sql, mission.id, `Copied meme ${source_post_id} -> ${dest_post_id ?? "unknown"}`)
    } catch (e: any) {
      await appendLog(sql, mission.id, `Failed to copy meme ${source_post_id}: ${e.message}`)
    }
  }
}

function generatePoliticalResponse(post: any, style: string, mission: any): string {
  const responses = {
    supportive: [
      "Absolutely agree! 🇺🇸",
      "This is exactly right!",
      "Thank you for sharing this truth!",
      "More people need to see this!",
    ],
    challenging: [
      "I respectfully disagree. Here's why...",
      "Have you considered the other side?",
      "The data actually shows...",
      "That's not quite accurate...",
    ],
    questioning: [
      "What's your source on this?",
      "Can you elaborate on that point?",
      "How do you reconcile this with...?",
      "What evidence supports this?",
    ],
    neutral: ["Interesting perspective.", "Thanks for sharing.", "Worth considering.", "Good point to think about."],
    aggressive: [
      "This is completely wrong!",
      "You're missing the point entirely!",
      "Wake up and see the truth!",
      "This kind of thinking is dangerous!",
    ],
    mimicking: [
      "I was just thinking the same thing!",
      "You took the words right out of my mouth!",
      "Couldn't have said it better myself!",
      "My thoughts exactly!",
    ],
  }

  const styleResponses = responses[style as keyof typeof responses] || responses.neutral
  return styleResponses[Math.floor(Math.random() * styleResponses.length)]
}

function filterMemeLikePosts(posts: any[]) {
  return (posts ?? []).filter((p) => {
    const atts = p?.attachments
    if (!atts) return false
    const data = atts?.data ?? []
    return data.some((d: any) => {
      const t = d?.media_type ?? d?.type
      return t === "photo" || t === "video" || t === "animated_image_video"
    })
  })
}

function extractAttachmentLinks(post: any): string[] {
  const links: string[] = []
  const root = post?.attachments?.data ?? []
  const stack = [...root]
  while (stack.length) {
    const item = stack.pop()
    if (!item) continue
    if (item.url) links.push(item.url)
    if (item.media?.image?.src) links.push(item.media.image.src)
    const subs = item.subattachments?.data ?? []
    for (const s of subs) stack.push(s)
  }
  return Array.from(new Set(links))
}

async function appendLog(sql: ReturnType<typeof getDb>, missionId: string, message: string) {
  const cur = await sql<any[]>`select logs from missions where id = ${missionId} limit 1`
  const logs = Array.isArray(cur[0]?.logs) ? cur[0].logs : []
  logs.push({ ts: new Date().toISOString(), message })
  await sql`update missions set logs = ${JSON.stringify(logs)}::jsonb where id = ${missionId}`
}
