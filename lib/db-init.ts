import { getDb } from "./db"

export async function ensureTablesExist() {
  const sql = getDb()

  try {
    // Create tables if they don't exist
    await sql`
      CREATE TABLE IF NOT EXISTS identities (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        personality JSONB DEFAULT '[]',
        cover_story TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS stances (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        abilities JSONB DEFAULT '[]',
        targeting_type TEXT DEFAULT 'group',
        difficulty TEXT DEFAULT 'beginner',
        examples JSONB DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS progs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        identity_id UUID REFERENCES identities(id),
        stance_id UUID REFERENCES stances(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS platform_connections (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        platform TEXT NOT NULL,
        access_token TEXT,
        refresh_token TEXT,
        expires_at TIMESTAMP WITH TIME ZONE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS target_entities (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        platform_connection_id UUID REFERENCES platform_connections(id),
        name TEXT NOT NULL,
        external_id TEXT NOT NULL,
        entity_type TEXT DEFAULT 'group',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS missions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        prog_id UUID REFERENCES progs(id),
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        mission_type TEXT DEFAULT 'political_ops',
        status TEXT DEFAULT 'created',
        parameters JSONB DEFAULT '{}',
        logs JSONB DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Create indexes for better performance
    await sql`CREATE INDEX IF NOT EXISTS idx_identities_user_id ON identities(user_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_stances_user_id ON stances(user_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_progs_user_id ON progs(user_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_missions_user_id ON missions(user_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_missions_status ON missions(status)`
    await sql`CREATE INDEX IF NOT EXISTS idx_target_entities_user_id ON target_entities(user_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_platform_connections_user_id ON platform_connections(user_id)`
  } catch (error) {
    console.error("Error creating database tables:", error)
    throw new Error(`Database initialization failed: ${error}`)
  }
}
