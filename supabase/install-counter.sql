-- App-install counter (free replacement for the Vercel Analytics
-- "app_installed" custom event, which is Pro-gated and invisible on the
-- Hobby plan — the dashboard shows "No custom events"). Mirrors the
-- existing site_visits counter (src/app/api/visits/route.ts).
--
-- HOW TO APPLY: paste this whole file into the Supabase dashboard SQL
-- editor for project wekdmhvrujskpvmqtxup and run it. There is no
-- migration runner in the repo; supabase/setup.sql is applied the same way.
-- Safe to re-run: CREATE TABLE IF NOT EXISTS / CREATE OR REPLACE FUNCTION
-- are idempotent and the seed row uses ON CONFLICT DO NOTHING.
-- Counting starts from the day this runs — there is no historical data.
--
-- NOTE (Oct 30, 2026): Supabase no longer auto-grants Data API access to
-- NEW tables in the public schema, so the GRANTs and the RLS policy below
-- are part of this migration, not optional. The app talks to Supabase with
-- the anon key (lib/supabase/server.ts), so anon needs SELECT on the table
-- and EXECUTE on the function. The function is SECURITY DEFINER so the
-- increment itself bypasses RLS; no write policy on the table is needed
-- and the browser can never write to the table directly.

create table if not exists public.app_installs (
  id integer primary key,
  count integer not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.app_installs (id, count)
values (1, 0)
on conflict (id) do nothing;

create or replace function public.increment_app_installs()
returns integer
language sql
security definer
as $$
  update public.app_installs
  set count = count + 1, updated_at = now()
  where id = 1
  returning count;
$$;

alter table public.app_installs enable row level security;

drop policy if exists "app_installs_public_read" on public.app_installs;
create policy "app_installs_public_read"
on public.app_installs
for select
to anon, authenticated
using (true);

grant select on public.app_installs to anon, authenticated;
grant execute on function public.increment_app_installs() to anon, authenticated;
