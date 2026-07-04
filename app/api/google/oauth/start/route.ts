import { type NextRequest, NextResponse } from "next/server"
import { generateState } from "@/lib/crypto-utils"

// Force dynamic rendering
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID
    if (!clientId) {
      return NextResponse.json({ error: "Google OAuth not configured" }, { status: 500 })
    }

    // Generate a secure state parameter
    const state = generateState()

    // Use environment variable for base URL or fallback to request headers
    const baseUrl =
      process.env.NEXTAUTH_URL || process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : `${request.nextUrl.protocol}//${request.nextUrl.host}`

    const redirectUri = `${baseUrl}/api/google/oauth/callback`

    const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth")
    authUrl.searchParams.set("client_id", clientId)
    authUrl.searchParams.set("redirect_uri", redirectUri)
    authUrl.searchParams.set("response_type", "code")
    authUrl.searchParams.set("scope", "openid email profile")
    authUrl.searchParams.set("state", state)

    // Store state in a cookie for verification
    const response = NextResponse.redirect(authUrl.toString())
    response.cookies.set("oauth_state", state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 600, // 10 minutes
    })

    return response
  } catch (error) {
    console.error("Google OAuth start error:", error)
    return NextResponse.json({ error: "Failed to start OAuth flow" }, { status: 500 })
  }
}
