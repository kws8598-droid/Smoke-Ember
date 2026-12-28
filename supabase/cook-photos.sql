-- Visitor cook photos (Dec 27, 2026). Run once in the Supabase SQL editor.
-- Photos live in Supabase storage, never Vercel. Uploads land unapproved
-- (approved = false) and only show on the recipe page after approval.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cook-photos',
  'cook-photos',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = true,
    file_size_limit = 8388608,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Anyone can see approved photos; nobody anonymous can see the queue.
alter table public.cook_photos enable row level security;

-- Clear whatever policies the table was created with, so only the
-- approval-gated ones below apply.
do $$
declare p record;
begin
  for p in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'cook_photos'
  loop
    execute format('drop policy if exists %I on public.cook_photos', p.policyname);
  end loop;
end $$;

drop policy if exists "cook_photos_public_read_approved" on public.cook_photos;
create policy "cook_photos_public_read_approved"
on public.cook_photos
for select
to anon, authenticated
using (approved = true);

drop policy if exists "cook_photos_public_insert" on public.cook_photos;
create policy "cook_photos_public_insert"
on public.cook_photos
for insert
to anon, authenticated
with check (approved = false);

drop policy if exists "cook_photos_admin_manage" on public.cook_photos;
create policy "cook_photos_admin_manage"
on public.cook_photos
for all
to authenticated
using (lower(auth.jwt() ->> 'email') = 'kmkj05@yahoo.com')
with check (lower(auth.jwt() ->> 'email') = 'kmkj05@yahoo.com');

grant select, insert on public.cook_photos to anon;
grant select, insert, update, delete on public.cook_photos to authenticated;
grant select, insert, update, delete on public.cook_photos to service_role;

-- Storage: public read of the bucket, anonymous upload only (no overwrite,
-- no delete), admin can manage everything.
drop policy if exists "cook_photos_public_read" on storage.objects;
create policy "cook_photos_public_read"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'cook-photos');

drop policy if exists "cook_photos_public_upload" on storage.objects;
create policy "cook_photos_public_upload"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'cook-photos');

drop policy if exists "cook_photos_admin_write" on storage.objects;
create policy "cook_photos_admin_write"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'cook-photos'
  and lower(auth.jwt() ->> 'email') = 'kmkj05@yahoo.com'
)
with check (
  bucket_id = 'cook-photos'
  and lower(auth.jwt() ->> 'email') = 'kmkj05@yahoo.com'
);
