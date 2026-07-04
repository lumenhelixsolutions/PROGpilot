"use server"

import { getDb, isDbConfigured } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { getDemoUser } from "@/lib/demo"

export async function addTargetEntityAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()
  const name = String(formData.get("name") ?? "")
  const external_id = String(formData.get("external_id") ?? "")
  const platform_connection_id = String(formData.get("platform_connection_id") ?? "")

  // Ensure the connection belongs to the user
  const ownerCheck = await sql<{ id: string }[]>`
    select id from platform_connections where id = ${platform_connection_id} and user_id = ${user.userId} limit 1
  `
  if (ownerCheck.length === 0) throw new Error("Invalid platform connection")

  await sql`
    insert into target_entities (user_id, platform, type, external_id, name, platform_connection_id)
    values (${user.userId}, 'facebook', 'group', ${external_id}, ${name}, ${platform_connection_id})
  `
  revalidatePath("/deploy")
}

export async function createMissionAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()
  const name = String(formData.get("name") ?? "")
  const description = String(formData.get("description") ?? "")
  const prog_id = String(formData.get("prog_id") ?? "")
  const mission_type = String(formData.get("mission_type") ?? "political_ops")
  const source_entity_id = String(formData.get("source_entity_id") ?? "")
  const destination_entity_id = formData.get("destination_entity_id")
    ? String(formData.get("destination_entity_id"))
    : null

  // Individual targeting parameters
  const target_users = String(formData.get("target_users") ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter((u) => u)
  const engagement_rate = Number.parseFloat(String(formData.get("engagement_rate") ?? "0.5"))
  const response_delay_min = Number.parseInt(String(formData.get("response_delay_min") ?? "5"))
  const response_delay_max = Number.parseInt(String(formData.get("response_delay_max") ?? "30"))
  const reply_style = String(formData.get("reply_style") ?? "neutral")

  // Ensure prog belongs to user
  const ownProg = await sql<{ id: string }[]>`
    select id from progs where id = ${prog_id} and user_id = ${user.userId} limit 1
  `
  if (ownProg.length === 0) throw new Error("Invalid prog")

  const parameters = {
    type: mission_type,
    source_entity_id,
    destination_entity_id,
    target_users,
    engagement_rate,
    response_delay: { min: response_delay_min, max: response_delay_max },
    reply_style,
    last_checked_at: null,
  }

  await sql`
    insert into missions (user_id, prog_id, name, description, type, status, parameters)
    values (${user.userId}, ${prog_id}, ${name}, ${description}, ${mission_type}, 'pending', ${JSON.stringify(parameters)}::jsonb)
  `
  revalidatePath("/observe")
}
