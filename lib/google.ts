export type GoogleTokenResponse = {
  access_token: string
  token_type?: string
  expires_in?: number
  refresh_token?: string
  scope?: string
}

export type GoogleUserInfo = {
  id: string
  email: string
  name: string
  picture?: string
}

export function getGoogleOAuthUrl(state: string) {
  const clientId = process.env.GOOGLE_CLIENT_ID!
  const redirectUri = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/google/oauth/callback`
    : "http://localhost:3000/api/google/oauth/callback"

  const scopes = ["openid", "profile", "email"]

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: scopes.join(" "),
    response_type: "code",
    state,
    access_type: "offline", // To get refresh token
    prompt: "consent", // Force consent to get refresh token
  })

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
}

export async function exchangeGoogleCodeForToken(code: string): Promise<GoogleTokenResponse> {
  const clientId = process.env.GOOGLE_CLIENT_ID!
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET!
  const redirectUri = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/google/oauth/callback`
    : "http://localhost:3000/api/google/oauth/callback"

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
    code,
  })

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Google token exchange failed: ${res.status} ${text}`)
  }

  return res.json() as Promise<GoogleTokenResponse>
}

export async function getGoogleUserInfo(accessToken: string): Promise<GoogleUserInfo> {
  const res = await fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`)

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Google user info failed: ${res.status} ${text}`)
  }

  return res.json() as Promise<GoogleUserInfo>
}
