import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"

export interface SimpleUser {
  id: string
  name: string
  email: string
  role: "super_admin" | "user"
}

const JWT_SECRET = process.env.APP_SECRET || "your-secret-key-change-in-production"
const secret = new TextEncoder().encode(JWT_SECRET)

// In-memory user storage
const users = new Map<string, { password: string; user: SimpleUser }>()

// Initialize with default admin
users.set("admin@progpilot.com", {
  password: "admin123",
  user: {
    id: "1",
    name: "Admin User",
    email: "admin@progpilot.com",
    role: "super_admin",
  },
})

export async function createSession(user: SimpleUser): Promise<string> {
  const token = await new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret)

  return token
}

export async function verifySession(token: string): Promise<SimpleUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as SimpleUser
  } catch {
    return null
  }
}

export async function getSession(): Promise<SimpleUser | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("session")?.value

    if (!token) return null

    return await verifySession(token)
  } catch {
    return null
  }
}

export async function signIn(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  const userEntry = users.get(email)

  if (!userEntry || userEntry.password !== password) {
    return { success: false, error: "Invalid credentials" }
  }

  const token = await createSession(userEntry.user)
  const cookieStore = await cookies()

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  })

  return { success: true }
}

export async function signOut(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete("session")
}

export function createUser(
  name: string,
  email: string,
  password: string,
  role: "user" | "super_admin" = "user",
): { success: boolean; error?: string } {
  if (users.has(email)) {
    return { success: false, error: "User already exists" }
  }

  const newUser: SimpleUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    role,
  }

  users.set(email, { password, user: newUser })

  return { success: true }
}

export function getAllUsers(): SimpleUser[] {
  return Array.from(users.values()).map((entry) => entry.user)
}

export function deleteUser(email: string): { success: boolean; error?: string } {
  const userEntry = users.get(email)

  if (!userEntry) {
    return { success: false, error: "User not found" }
  }

  if (userEntry.user.role === "super_admin") {
    return { success: false, error: "Cannot delete super admin" }
  }

  users.delete(email)
  return { success: true }
}
