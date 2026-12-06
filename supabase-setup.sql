create table if not exists public.site_content (
 id uuid primary key default gen_random_uuid(), kind text not null check (kind in ('hero','result','review','faq')),
 title text not null, description text default '', image_url text, gender text check (gender in ('male','female')),
 published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
drop policy if exists "Public read published content" on public.site_content;
create policy "Public read published content" on public.site_content for select using (published = true);
-- Replace the address below with the owner's Supabase Auth email before running.
drop policy if exists "Owner manages site content" on public.site_content;
create policy "Owner manages site content" on public.site_content for all to authenticated
using ((auth.jwt()->>'email') = 'OWNER_EMAIL_HERE')
with check ((auth.jwt()->>'email') = 'OWNER_EMAIL_HERE');
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('site-media','site-media',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true;
drop policy if exists "Public view site media" on storage.objects;
create policy "Public view site media" on storage.objects for select using (bucket_id='site-media');
drop policy if exists "Owner uploads site media" on storage.objects;
create policy "Owner uploads site media" on storage.objects for insert to authenticated
with check (bucket_id='site-media' and (auth.jwt()->>'email')='OWNER_EMAIL_HERE');
