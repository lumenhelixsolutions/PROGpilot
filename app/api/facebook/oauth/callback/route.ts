import { type NextRequest, NextResponse } from "next/server"
import { exchangeCodeForToken } from "@/lib/facebook"
import { getDb, isDbConfigured } from "@/lib/db"

export async function GET(req: NextRequest) {
  const base = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000"

  if (!isDbConfigured()) {
    const dest = new URL("/deploy", base)
    dest.searchParams.set("error", "missing_database")
    return NextResponse.redirect(dest.toString())
  }

  const url = new URL(req.url)
  const code = url.searchParams.get("code")
  const state = url.searchParams.get("state")
  const error = url.searchParams.get("error")

  const backToDeploy = (ok: boolean) => {
    const dest = new URL("/deploy", base)
    if (ok) dest.searchParams.set("connected", "1")
    return NextResponse.redirect(dest.toString())
  }

  if (error) {
    console.error("Facebook OAuth error:", error)
    return backToDeploy(false)
  }
  if (!code || !state) {
    return NextResponse.json({ error: "Missing code/state" }, { status: 400 })
  }

  const sql = getDb()
  const states = await sql<{ id: string; user_id: string; expires_at: string }[]>`
    select id, user_id, expires_at from oauth_states where provider = 'facebook' and state = ${state} limit 1
  `
  if (states.length === 0) {
    return NextResponse.json({ error: "Invalid state" }, { status: 400 })
  }
  const oauth = states[0]
  if (new Date(oauth.expires_at).getTime() < Date.now()) {
    return NextResponse.json({ error: "State expired" }, { status: 400 })
  }

  try {
    const token = await exchangeCodeForToken(code)
    const expires_at = token.expires_in ? new Date(Date.now() + token.expires_in * 1000).toISOString() : null

    await sql`
      insert into platform_connections (user_id, platform, access_token, refresh_token, expires_at, metadata)
      values (${oauth.user_id}, 'facebook', ${token.access_token}, ${null}, ${expires_at}, ${JSON.stringify({})}::jsonb)
    `
    await sql`delete from oauth_states where id = ${oauth.id}`
    return backToDeploy(true)
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
