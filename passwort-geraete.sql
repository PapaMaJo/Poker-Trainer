-- LE Pokerstars V7.13.0: Gruppenpasswort direkt auf der Webseite setzen. Nach passwortschutz.sql einmal ausfuehren.
-- Setzen darf es nur ein Geraet, das mit einem Einrichtungslink angemeldet wurde. Gespeichert werden nur Hashwerte.
--
-- Neuen Einrichtungslink erzeugen (gilt 48 Stunden, Ergebnis an die Webadresse anhaengen):
--   select '#einrichten=' || private.poker_einrichtung();
-- Alle Geraete abmelden:
--   delete from private.poker_geraete;

create table if not exists private.poker_einladung (pruefwert text primary key, gueltig_bis timestamptz not null);
create table if not exists private.poker_geraete (pruefwert text primary key, angemeldet timestamptz not null default now());
alter table private.poker_einladung enable row level security;
alter table private.poker_geraete enable row level security;
revoke all on private.poker_einladung, private.poker_geraete from public, anon, authenticated;

create or replace function private.poker_hash(wert text) returns text
language sql immutable set search_path = '' as $$ select encode(extensions.digest(convert_to(wert, 'UTF8'), 'sha256'), 'hex') $$;

create or replace function private.poker_einrichtung() returns text
language plpgsql security definer set search_path = '' as $$
declare code text := encode(extensions.gen_random_bytes(24), 'hex');
begin
  delete from private.poker_einladung where true;
  insert into private.poker_einladung values (private.poker_hash(code), now() + interval '48 hours');
  return code;
end $$;

create or replace function private.poker_geraet_anmelden(code text, geraet text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if geraet is null or geraet !~ '^[0-9a-f]{64}$' or not exists
    (select 1 from private.poker_einladung e where e.pruefwert = private.poker_hash(code) and e.gueltig_bis > now()) then return false; end if;
  insert into private.poker_geraete (pruefwert) values (private.poker_hash(geraet)) on conflict do nothing;
  return true;
end $$;

-- neu = null schaltet den Schutz aus.
create or replace function private.poker_passwort_setzen(geraet text, neu text) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from private.poker_geraete g where g.pruefwert = private.poker_hash(geraet)) then
    raise exception 'Dieses Geraet darf das Passwort nicht aendern.' using errcode = 'P0001';
  end if;
  return private.poker_passwort(neu);
end $$;

revoke all on function private.poker_hash(text), private.poker_einrichtung(), private.poker_geraet_anmelden(text, text), private.poker_passwort_setzen(text, text) from public, anon, authenticated;
grant execute on function private.poker_geraet_anmelden(text, text), private.poker_passwort_setzen(text, text) to anon;

create or replace function public.poker_geraet_anmelden(code text, geraet text) returns boolean
language sql volatile security invoker set search_path = '' as $$ select private.poker_geraet_anmelden(code, geraet) $$;
create or replace function public.poker_passwort_setzen(geraet text, neu text) returns text
language sql volatile security invoker set search_path = '' as $$ select private.poker_passwort_setzen(geraet, neu) $$;
revoke all on function public.poker_geraet_anmelden(text, text), public.poker_passwort_setzen(text, text) from public, authenticated;
grant execute on function public.poker_geraet_anmelden(text, text), public.poker_passwort_setzen(text, text) to anon;
