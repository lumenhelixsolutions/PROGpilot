import { cookies } from "next/headers"
import { SignJWT, jwtVerify } from "jose"
import bcrypt from "bcryptjs"
import { getDb, isDbConfigured } from "./db"

const SESSION_COOKIE = "pp_session"

export function isAuthConfigured() {
  return Boolean(process.env.APP_SECRET)
}

function getSecret() {
  const s = process.env.APP_SECRET
  if (!s) {
    // Fallback for preview mode - not secure, demo only
    return new TextEncoder().encode("demo-secret-not-for-production-use")
  }
  return new TextEncoder().encode(s)
}

// Helper hash function for demo mode
function hashEmailToId(email: string) {
  // Non-cryptographic, deterministic hash (djb2). Demo-only.
  let hash = 5381
  for (let i = 0; i < email.length; i++) {
    hash = (hash << 5) + hash + email.charCodeAt(i)
    hash = hash | 0
  }
  // Convert to a pseudo-hex string
  const hex = (hash >>> 0).toString(16).padStart(8, "0")
  return "demo_" + hex.repeat(3) // 24 chars after prefix
}

export type Session = {
  userId: string
  email: string
}

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export async function createSessionToken(payload: Session) {
  const secret = getSecret()
  const token = await new SignJWT(payload as any)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret)
  return token
}

export async function readSessionFromCookie(): Promise<Session | null> {
  const cookieStore = cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  try {
    const secret = getSecret()
    const { payload } = await jwtVerify(token, secret)
    const userId = String(payload.userId)
    const email = String(payload.email)
    return { userId, email }
  } catch {
    return null
  }
}

export async function setSessionCookie(session: Session) {
  const token = await createSessionToken(session)
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  })
}

export function clearSessionCookie() {
  cookies().set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 0,
  })
}

// Demo-only fallback userId when DB isn't configured
function userIdFromEmail(email: string) {
  // For demo mode, always return the same demo user UUID
  return "550e8400-e29b-41d4-a716-446655440000"
}

export async function signUp(email: string, password: string) {
  if (!isDbConfigured()) {
    console.warn("signUp in demo mode: DATABASE_URL not set. Session will be non-persistent.")
    await setSessionCookie({ userId: userIdFromEmail(email), email })
    return
  }
  if (!isAuthConfigured()) {
    console.warn("signUp in demo mode: APP_SECRET not set. Using insecure fallback.")
  }
  const sql = getDb()
  const existing = await sql<{ id: string }[]>`select id from users where email = ${email} limit 1`
  if (existing.length > 0) {
    throw new Error("Email already in use")
  }
  const password_hash = await hashPassword(password)
  const rows = await sql<{ id: string; email: string }[]>`
    insert into users (email, password_hash) values (${email}, ${password_hash})
    returning id, email
  `
  const user = rows[0]
  await setSessionCookie({ userId: user.id, email: user.email })
}

export async function signIn(email: string, password: string) {
  if (!isDbConfigured()) {
    console.warn("signIn in demo mode: DATABASE_URL not set. Accepting any credentials.")
    await setSessionCookie({ userId: userIdFromEmail(email), email })
    return
  }
  if (!isAuthConfigured()) {
    console.warn("signIn in demo mode: APP_SECRET not set. Using insecure fallback.")
  }
  const sql = getDb()
  const rows = await sql<{ id: string; email: string; password_hash: string }[]>`
    select id, email, password_hash from users where email = ${email} limit 1
  `
  if (rows.length === 0) throw new Error("Invalid credentials")
  const ok = await verifyPassword(password, rows[0].password_hash)
  if (!ok) throw new Error("Invalid credentials")
  await setSessionCookie({ userId: rows[0].id, email: rows[0].email })
}

export async function signInWithGoogle(email: string, googleId: string, name: string) {
  if (!isDbConfigured()) {
    console.warn("Google signIn in demo mode: DATABASE_URL not set.")
    await setSessionCookie({ userId: userIdFromEmail(email), email })
    return
  }
  if (!isAuthConfigured()) {
    console.warn("Google signIn in demo mode: APP_SECRET not set. Using insecure fallback.")
  }
  const sql = getDb()

  // Check if user exists by email
  let user = await sql<{ id: string; email: string }[]>`
    select id, email from users where email = ${email} limit 1
  `

  if (user.length === 0) {
    // Create new user with Google OAuth (no password)
    const newUser = await sql<{ id: string; email: string }[]>`
      insert into users (email, password_hash, google_id, name) 
      values (${email}, '', ${googleId}, ${name})
      returning id, email
    `
    user = newUser
  } else {
    // Update existing user with Google ID if not set
    await sql`
      update users 
      set google_id = ${googleId}, name = ${name}
      where id = ${user[0].id} and (google_id is null or google_id = '')
    `
  }

  await setSessionCookie({ userId: user[0].id, email: user[0].email })
}

export function signOut() {
  clearSessionCookie()
}
