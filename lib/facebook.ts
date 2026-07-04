export type FacebookTokenResponse = {
  access_token: string
  token_type?: string
  expires_in?: number
}

export class FacebookIntegration {
  constructor(private accessToken: string) {}

  async fetchGroupPosts(groupId: string, sinceTimestamp?: number) {
    const fields = [
      "id",
      "created_time",
      "message",
      "attachments{media_type,media,url,subattachments}",
      "status_type",
    ].join(",")
    const params = new URLSearchParams({
      access_token: this.accessToken,
      fields,
      limit: "25",
    })
    if (sinceTimestamp) {
      params.set("since", String(Math.floor(sinceTimestamp / 1000)))
    }
    const url = `https://graph.facebook.com/v19.0/${encodeURIComponent(groupId)}/feed?${params.toString()}`
    const res = await fetch(url)
    if (!res.ok) {
      const text = await res.text()
      throw new Error(`Facebook fetchGroupPosts error: ${res.status} ${text}`)
    }
    const data = await res.json()
    return data?.data ?? []
  }

  async postToGroupFeed(groupId: string, message: string, link?: string) {
    const body = new URLSearchParams({
      access_token: this.accessToken,
      message,
    })
    if (link) body.set("link", link)
    const url = `https://graph.facebook.com/v19.0/${encodeURIComponent(groupId)}/feed`
    const res = await fetch(url, {
      method: "POST",
      body,
    })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(`Facebook postToGroupFeed error: ${res.status} ${text}`)
    }
    return res.json()
  }
}

export function getFacebookOAuthUrl(state: string) {
  const clientId = process.env.FACEBOOK_APP_ID!
  const redirectUri = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/facebook/oauth/callback`
    : "http://localhost:3000/api/facebook/oauth/callback"
  const scopes = ["public_profile", "groups_access_member_info", "user_photos", "user_videos", "publish_to_groups"]
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: scopes.join(","),
    response_type: "code",
    state,
  })
  return `https://www.facebook.com/v19.0/dialog/oauth?${params.toString()}`
}

export async function exchangeCodeForToken(code: string) {
  const clientId = process.env.FACEBOOK_APP_ID!
  const clientSecret = process.env.FACEBOOK_APP_SECRET!
  const redirectUri = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/facebook/oauth/callback`
    : "http://localhost:3000/api/facebook/oauth/callback"

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    code,
  })
  const url = `https://graph.facebook.com/v19.0/oauth/access_token?${params.toString()}`
  const res = await fetch(url, { method: "GET" })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Facebook token exchange failed: ${res.status} ${text}`)
  }
  const data = (await res.json()) as FacebookTokenResponse
  return data
}
