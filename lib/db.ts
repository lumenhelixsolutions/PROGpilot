import { neon } from "@neondatabase/serverless"

let sql: ReturnType<typeof neon> | null = null

export function getDb() {
  if (!sql) {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
      throw new Error("DATABASE_URL environment variable is not set")
    }
    sql = neon(databaseUrl)
  }
  return sql
}

export function isDbConfigured(): boolean {
  return !!process.env.DATABASE_URL
}

export async function safeDbOperation<T>(operation: () => Promise<T>, fallback: T): Promise<T> {
  if (!isDbConfigured()) {
    return fallback
  }

  try {
    return await operation()
  } catch (error: any) {
    console.error("Database operation failed:", error)

    // Handle specific error types
    if (
      error?.message?.includes("Too Many Requests") ||
      error?.message?.includes("rate limit") ||
      error?.message?.includes("429")
    ) {
      console.warn("Rate limit hit, using fallback data")
      return fallback
    }

    if (
      error?.message?.includes("Connection") ||
      error?.message?.includes("timeout") ||
      error?.message?.includes("ECONNREFUSED")
    ) {
      console.warn("Connection issue, using fallback data")
      return fallback
    }

    // For JSON parsing errors or other unexpected responses
    if (error?.message?.includes("Unexpected token") || error?.message?.includes("not valid JSON")) {
      console.warn("Invalid response format, using fallback data")
      return fallback
    }

    // For other errors, still return fallback but log the error
    console.warn("Unknown database error, using fallback:", error?.message)
    return fallback
  }
}
