"use server"

import { getDb, isDbConfigured } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { getDemoUser } from "@/lib/demo"

export async function updateMissionStatusAction(formData: FormData) {
  if (!isDbConfigured()) throw new Error("Database not configured")
  const user = getDemoUser()
  const sql = getDb()
  const mission_id = String(formData.get("mission_id") ?? "")
  const status = String(formData.get("status") ?? "")
  await sql`
    update missions
    set status = ${status}
    where id = ${mission_id} and user_id = ${user.userId}
  `
  revalidatePath("/observe")
}
