import { type NextRequest, NextResponse } from "next/server"
import { exchangeGoogleCodeForToken, getGoogleUserInfo } from "@/lib/google"
import { getDb, isDbConfigured } from "@/lib/db"
import { signInWithGoogle } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const base = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000"

  if (!isDbConfigured()) {
    const dest = new URL("/auth", base)
    dest.searchParams.set("error", "missing_database")
    return NextResponse.redirect(dest.toString())
  }

  const url = new URL(req.url)
  const code = url.searchParams.get("code")
  const state = url.searchParams.get("state")
  const error = url.searchParams.get("error")

  const backToAuth = (success: boolean, errorMsg?: string) => {
    const dest = new URL("/auth", base)
    if (success) {
      dest.searchParams.set("google_success", "1")
    } else if (errorMsg) {
      dest.searchParams.set("error", errorMsg)
    }
    return NextResponse.redirect(dest.toString())
  }

  if (error) {
    console.error("Google OAuth error:", error)
    return backToAuth(false, "oauth_cancelled")
  }
  if (!code || !state) {
    return NextResponse.json({ error: "Missing code/state" }, { status: 400 })
  }

  const sql = getDb()
  const states = await sql<{ id: string; user_id: string; expires_at: string }[]>`
    select id, user_id, expires_at from oauth_states where provider = 'google' and state = ${state} limit 1
  `
  if (states.length === 0) {
    return NextResponse.json({ error: "Invalid state" }, { status: 400 })
  }
  const oauth = states[0]
  if (new Date(oauth.expires_at).getTime() < Date.now()) {
    return NextResponse.json({ error: "State expired" }, { status: 400 })
  }

  try {
    const token = await exchangeGoogleCodeForToken(code)
    const userInfo = await getGoogleUserInfo(token.access_token)

    // Sign in the user with Google
    await signInWithGoogle(userInfo.email, userInfo.id, userInfo.name)

    // Clean up OAuth state
    await sql`delete from oauth_states where id = ${oauth.id}`

    return NextResponse.redirect(new URL("/", base).toString())
  } catch (e: any) {
    console.error("Google OAuth callback error:", e)
    return backToAuth(false, "oauth_failed")
  }
}
