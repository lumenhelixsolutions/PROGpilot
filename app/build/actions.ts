"use server"

import { getDb, isDbConfigured } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { getDemoUser } from "@/lib/demo"

// Political advocacy identities
const PRESET_IDENTITIES = [
  { name: "Silent Observer", baseDescription: "Lurks quietly, rarely engages, focuses on intelligence gathering" },
  { name: "Casual Patriot", baseDescription: "Everyday citizen who occasionally shares political views" },
  { name: "Meme Warrior", baseDescription: "Uses humor and memes to spread political messages" },
  { name: "Policy Wonk", baseDescription: "Data-driven, shares statistics and policy analysis" },
  { name: "Grassroots Organizer", baseDescription: "Community-focused, builds local political networks" },
  { name: "Digital Activist", baseDescription: "Tech-savvy advocate for political causes" },
  { name: "Independent Thinker", baseDescription: "Questions both sides, appears non-partisan" },
  { name: "Concerned Parent", baseDescription: "Family-focused political messaging" },
  { name: "Veteran Voice", baseDescription: "Military background, speaks on defense/patriotic issues" },
  { name: "Local Champion", baseDescription: "Focuses on community and local political issues" },
]

// Strategic political stances with targeting capabilities
const PRESET_STANCES = [
  { name: "Scout", baseDescription: "Monitors groups, logs activity, minimal engagement" },
  { name: "Meme Pirate", baseDescription: "Copies and redistributes political memes across groups" },
  { name: "Signal Booster", baseDescription: "Amplifies specific messages and content" },
  { name: "Narrative Seeder", baseDescription: "Plants talking points and discussion topics" },
  { name: "Counter-Operative", baseDescription: "Challenges opposing viewpoints strategically" },
  { name: "Bridge Builder", baseDescription: "Finds common ground, appears moderate" },
  { name: "Rally Caller", baseDescription: "Mobilizes action and engagement" },
  { name: "Fact Checker", baseDescription: "Provides sources and verification" },
  { name: "Sentiment Shifter", baseDescription: "Gradually influences group opinion over time" },
  { name: "Crisis Responder", baseDescription: "Activates during political events/news cycles" },
  { name: "Shadow", baseDescription: "Follows specific individuals, replies to everything they post" },
  { name: "Challenger", baseDescription: "Targets specific people with counter-arguments" },
  { name: "Supporter", baseDescription: "Always backs up and amplifies specific individuals" },
  { name: "Interrogator", baseDescription: "Asks probing questions to specific targets" },
  { name: "Mimic", baseDescription: "Copies the style/opinions of specific individuals" },
  { name: "Stalker", baseDescription: "Obsessively engages with target's every comment" },
  { name: "Validator", baseDescription: "Provides fake social proof to specific people's posts" },
  { name: "Sleeper Agent", baseDescription: "Builds credibility over time, activates when needed" },
  { name: "Chaos Agent", baseDescription: "Creates division and confusion in opposing groups" },
  { name: "Honeypot", baseDescription: "Attracts and identifies opposing activists" },
]

export async function createIdentityAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()

  const presetName = String(formData.get("preset_name") ?? "")
  const customDescription = String(formData.get("custom_description") ?? "")

  const preset = PRESET_IDENTITIES.find((p) => p.name === presetName)
  if (!preset) throw new Error("Invalid preset identity")

  // Combine base description with custom description
  const finalDescription = customDescription
    ? `${preset.baseDescription}. ${customDescription}`
    : preset.baseDescription

  await sql`insert into identities (user_id, name, description) values (${user.userId}, ${preset.name}, ${finalDescription})`
  revalidatePath("/build")
}

export async function createStanceAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()

  const presetName = String(formData.get("preset_name") ?? "")
  const customDescription = String(formData.get("custom_description") ?? "")

  const preset = PRESET_STANCES.find((p) => p.name === presetName)
  if (!preset) throw new Error("Invalid preset stance")

  // Combine base description with custom description
  const finalDescription = customDescription
    ? `${preset.baseDescription}. ${customDescription}`
    : preset.baseDescription

  await sql`insert into stances (user_id, name, description) values (${user.userId}, ${preset.name}, ${finalDescription})`
  revalidatePath("/build")
}

export async function createProgAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()
  const name = String(formData.get("name") ?? "")
  const description = String(formData.get("description") ?? "")
  const identity_id = formData.get("identity_id") ? String(formData.get("identity_id")) : null
  const stance_id = formData.get("stance_id") ? String(formData.get("stance_id")) : null
  await sql`
    insert into progs (user_id, name, description, identity_id, stance_id)
    values (${user.userId}, ${name}, ${description}, ${identity_id}, ${stance_id})
  `
  revalidatePath("/build")
}

export async function assignProgLinksAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()
  const prog_id = String(formData.get("prog_id") ?? "")
  const identity_id = formData.get("identity_id") ? String(formData.get("identity_id")) : null
  const stance_id = formData.get("stance_id") ? String(formData.get("stance_id")) : null
  await sql`
    update progs
    set identity_id = ${identity_id}, stance_id = ${stance_id}
    where id = ${prog_id} and user_id = ${user.userId}
  `
  revalidatePath("/build")
}

// Export presets for use in the component
export { PRESET_IDENTITIES, PRESET_STANCES }
