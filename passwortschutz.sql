-- LE Pokerstars V7.12.0: Gruppenpasswort, geprueft in der Datenbank.
-- Kann gefahrlos mehrfach ausgefuehrt werden. Solange kein Passwort gesetzt ist, bleibt alles offen wie bisher.
--
-- Passwort setzen oder aendern (im SQL Editor, mindestens 10 Zeichen):
--   select private.poker_passwort('HIER DEIN PASSWORT');
-- Schutz wieder ausschalten:
--   select private.poker_passwort(null);

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;
revoke all on schema private from public;

create table if not exists private.poker_zugang (
  einzige boolean primary key default true check (einzige),
  pruefwert text not null,
  geaendert timestamptz not null default now()
);
alter table private.poker_zugang enable row level security;
revoke all on private.poker_zugang from public, anon, authenticated;

-- Gross-/Kleinschreibung und doppelte Leerzeichen sind egal. Gespeichert wird nur ein Pruefwert, nie das Passwort.
create or replace function private.poker_passwort(neu text) returns text
language plpgsql security definer set search_path = '' as $$
declare p text := lower(btrim(regexp_replace(normalize(neu, NFC), '\s+', ' ', 'g')));
begin
  if neu is null then
    delete from private.poker_zugang where einzige;
    return 'Passwortschutz ist AUS. Die Seite ist wieder fuer alle offen.';
  end if;
  if p = 'hier dein passwort' then raise exception 'Bitte zuerst dein eigenes Passwort zwischen die Anfuehrungszeichen schreiben.'; end if;
  if length(p) < 10 then raise exception 'Das Passwort ist zu kurz. Bitte mindestens 10 Zeichen, am besten drei bis vier Woerter.'; end if;
  insert into private.poker_zugang (einzige, pruefwert, geaendert)
  values (true, extensions.crypt(encode(extensions.digest(convert_to('le-pokerstars:' || p, 'UTF8'), 'sha256'), 'hex'), extensions.gen_salt('bf', 6)), now())
  on conflict (einzige) do update set pruefwert = excluded.pruefwert, geaendert = excluded.geaendert;
  return 'Passwortschutz ist AN. Jedes Geraet muss das neue Passwort einmal eingeben.';
end $$;
revoke all on function private.poker_passwort(text) from public, anon, authenticated;

create or replace function private.poker_gesperrt() returns boolean
language sql stable security definer set search_path = '' as $$ select exists (select 1 from private.poker_zugang) $$;

-- Die Webseite schickt den Hashwert des Passworts bei jeder Anfrage im Kopf "x-poker-pass" mit.
create or replace function private.poker_erlaubt() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select extensions.crypt(left(coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-poker-pass', ''), 64), z.pruefwert) = z.pruefwert
     from private.poker_zugang z where z.einzige), true)
$$;
revoke all on function private.poker_gesperrt(), private.poker_erlaubt() from public, authenticated;
grant usage on schema private to anon;
grant execute on function private.poker_gesperrt(), private.poker_erlaubt() to anon;

-- Fragt nur ab, ob ein Passwort noetig ist und ob das mitgeschickte stimmt.
create or replace function public.poker_zugang() returns json
language sql stable security invoker set search_path = '' as $$
  select json_build_object('gesperrt', private.poker_gesperrt(), 'erlaubt', private.poker_erlaubt())
$$;
revoke all on function public.poker_zugang() from public, authenticated;
grant execute on function public.poker_zugang() to anon;

drop policy if exists "private group read" on public.le_poker_state;
drop policy if exists "private group insert" on public.le_poker_state;
drop policy if exists "private group update" on public.le_poker_state;
create policy "private group read" on public.le_poker_state for select to anon using ((select private.poker_erlaubt()));
create policy "private group insert" on public.le_poker_state for insert to anon with check ((select private.poker_erlaubt()));
create policy "private group update" on public.le_poker_state for update to anon using ((select private.poker_erlaubt())) with check ((select private.poker_erlaubt()));
-- Nicht benoetigte Rechte entziehen (Leeren der Tabelle usw.).
revoke truncate, references, trigger, delete on public.le_poker_state from anon, authenticated;
