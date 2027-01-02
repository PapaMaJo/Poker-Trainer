-- Nur fuer eine neue Datenbank. Danach passwortschutz.sql ausfuehren.
-- ACHTUNG: Nachtraeglich ausgefuehrt schaltet dieses Skript den Passwortschutz ab, bis passwortschutz.sql erneut laeuft.
-- Run once in the Supabase SQL Editor.
create table if not exists public.le_poker_state (
  room_id text primary key,
  votes jsonb not null default '[]'::jsonb,
  events jsonb not null default '[]'::jsonb,
  timer jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.le_poker_state enable row level security;
grant select, insert, update on public.le_poker_state to anon;
drop policy if exists "private group read" on public.le_poker_state;
drop policy if exists "private group insert" on public.le_poker_state;
drop policy if exists "private group update" on public.le_poker_state;
create policy "private group read" on public.le_poker_state for select to anon using (true);
create policy "private group insert" on public.le_poker_state for insert to anon with check (true);
create policy "private group update" on public.le_poker_state for update to anon using (true) with check (true);

-- V7.2.0 migration for existing tables.
alter table public.le_poker_state add column if not exists timer jsonb not null default '{}'::jsonb;
