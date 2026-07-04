-- Neon Postgres schema for ProgPilot Lite (no Supabase)

create extension if not exists pgcrypto;
create extension if not exists "uuid-ossp";

-- users (updated to support Google OAuth)
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null default '', -- Empty for OAuth users
  google_id text,
  name text,
  created_at timestamptz not null default now()
);

-- Insert demo user
insert into public.users (id, email, name) 
values ('demo-user-12345', 'demo@progpilot.com', 'Demo User')
on conflict (id) do nothing;

-- identities
create table if not exists public.identities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  created_at timestamptz not null default now()
);

-- stances
create table if not exists public.stances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  created_at timestamptz not null default now()
);

-- progs
create table if not exists public.progs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  identity_id uuid null references public.identities(id) on delete set null,
  stance_id uuid null references public.stances(id) on delete set null,
  created_at timestamptz not null default now()
);

-- mission status enum
do $$ begin
  if not exists (select 1 from pg_type where typname = 'mission_status') then
    create type mission_status as enum ('pending','running','paused','completed','failed','stopped');
  end if;
end $$;

-- missions
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  prog_id uuid not null references public.progs(id) on delete cascade,
  name text not null,
  description text,
  type text not null, -- 'meme_scout' | 'general'
  status mission_status not null default 'pending',
  parameters jsonb not null default '{}'::jsonb,
  logs jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- platform connections (updated to support Google)
create table if not exists public.platform_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  platform text not null, -- 'facebook' | 'google'
  access_token text not null,
  refresh_token text,
  expires_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- target entities (e.g., facebook groups)
create table if not exists public.target_entities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  platform text not null, -- 'facebook'
  type text not null, -- 'group'
  external_id text not null,
  name text not null,
  platform_connection_id uuid not null references public.platform_connections(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- copied posts to prevent duplicates
create table if not exists public.copied_posts (
  id uuid primary key default gen_random_uuid(),
  mission_id uuid not null references public.missions(id) on delete cascade,
  source_post_id text not null,
  destination_post_id text,
  created_at timestamptz not null default now()
);
create unique index if not exists uq_copied_posts_mission_source on public.copied_posts(mission_id, source_post_id);

-- oauth states (updated to support multiple providers)
create table if not exists public.oauth_states (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null, -- Can be temporary for Google OAuth
  provider text not null, -- 'facebook' | 'google'
  state text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- indexes
create index if not exists idx_users_email on public.users(email);
create index if not exists idx_users_google_id on public.users(google_id);
create index if not exists idx_missions_user on public.missions(user_id);
create index if not exists idx_progs_user on public.progs(user_id);
create index if not exists idx_identities_user on public.identities(user_id);
create index if not exists idx_stances_user on public.stances(user_id);
create index if not exists idx_platform_connections_user on public.platform_connections(user_id);
create index if not exists idx_target_entities_user on public.target_entities(user_id);

-- trigger to update missions.updated_at
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_missions_updated_at on public.missions;
create trigger trg_missions_updated_at before update on public.missions
for each row execute function public.touch_updated_at();
