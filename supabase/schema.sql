-- CIVORA Supabase Database Schema & Seed Data
-- Run this in your Supabase SQL Editor to create or inspect the database tables.

-- 1. Citizen civic reports & reviews
create table if not exists public.civic_reports (
  id text primary key,
  title text not null,
  category text not null,
  area text not null,
  street text not null,
  description text not null,
  status text not null default 'Reported',
  urgency text not null default 'Medium',
  reported_by text not null,
  upvotes integer not null default 1,
  assigned_team text not null default 'Pending Triage',
  eta text,
  created_at timestamptz not null default now()
);

-- 2. Management responses & progress updates linked to a report
create table if not exists public.management_updates (
  id uuid primary key default gen_random_uuid(),
  report_id text not null references public.civic_reports(id) on delete cascade,
  author text not null,
  role text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- 3. Citizen helpdesk inquiries from the Contact page
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  area text not null,
  department text not null,
  ticket_id text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.civic_reports enable row level security;
alter table public.management_updates enable row level security;
alter table public.contact_messages enable row level security;

-- Public access policies matching the anonymous publishable client
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'civic_reports' and policyname = 'Public read civic_reports'
  ) then
    create policy "Public read civic_reports" on public.civic_reports for select using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'civic_reports' and policyname = 'Public insert civic_reports'
  ) then
    create policy "Public insert civic_reports" on public.civic_reports for insert with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'civic_reports' and policyname = 'Public update civic_reports'
  ) then
    create policy "Public update civic_reports" on public.civic_reports for update using (true) with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'management_updates' and policyname = 'Public read management_updates'
  ) then
    create policy "Public read management_updates" on public.management_updates for select using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'management_updates' and policyname = 'Public insert management_updates'
  ) then
    create policy "Public insert management_updates" on public.management_updates for insert with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'contact_messages' and policyname = 'Public insert contact_messages'
  ) then
    create policy "Public insert contact_messages" on public.contact_messages for insert with check (true);
  end if;
end $$;
