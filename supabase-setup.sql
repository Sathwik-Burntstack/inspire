-- Run this in the Supabase SQL Editor after creating the admin user in
-- Authentication > Users with email inspire@admin.com.

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.site_admins enable row level security;
revoke all on public.site_admins from anon, authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.site_admins
    where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_site_admin() from public, anon;
grant execute on function public.is_site_admin() to authenticated;

insert into public.site_admins (user_id)
select id from auth.users where lower(email) = 'inspire@admin.com'
on conflict (user_id) do nothing;

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('hero', 'result', 'review', 'faq')),
  title text not null,
  description text not null default '',
  image_url text,
  gender text check (gender in ('male', 'female')),
  published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

drop policy if exists "Public read published content" on public.site_content;
create policy "Public read published content" on public.site_content
  for select to anon, authenticated using (published = true);
drop policy if exists "Owner manages site content" on public.site_content;
drop policy if exists "Admins read all content" on public.site_content;
create policy "Admins read all content" on public.site_content
  for select to authenticated using ((select public.is_site_admin()));
drop policy if exists "Admins add content" on public.site_content;
create policy "Admins add content" on public.site_content
  for insert to authenticated with check ((select public.is_site_admin()));
drop policy if exists "Admins update content" on public.site_content;
create policy "Admins update content" on public.site_content
  for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));
drop policy if exists "Admins delete content" on public.site_content;
create policy "Admins delete content" on public.site_content
  for delete to authenticated using ((select public.is_site_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 10485760,
  array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public view site media" on storage.objects;
create policy "Public view site media" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-media');
drop policy if exists "Owner uploads site media" on storage.objects;
drop policy if exists "Admins upload site media" on storage.objects;
create policy "Admins upload site media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-media' and (select public.is_site_admin()));
drop policy if exists "Admins delete site media" on storage.objects;
create policy "Admins delete site media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-media' and (select public.is_site_admin()));

-- Enquiries may be submitted publicly, but only the admin can read or manage them.
create table if not exists public.site_leads (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(trim(parent_name)) between 1 and 80),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  student_class text not null check (char_length(student_class) between 1 and 60),
  subject text not null check (char_length(subject) between 1 and 80),
  preferred_time text not null check (char_length(preferred_time) between 1 and 80),
  source text not null check (source in ('contact', 'dialog')),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);
alter table public.site_leads enable row level security;
revoke all on public.site_leads from anon, authenticated;
grant insert (parent_name, phone, student_class, subject, preferred_time, source)
  on public.site_leads to anon, authenticated;
grant select, update, delete on public.site_leads to authenticated;

drop policy if exists "Visitors submit enquiries" on public.site_leads;
create policy "Visitors submit enquiries" on public.site_leads
  for insert to anon, authenticated with check (status = 'new');
drop policy if exists "Admins read enquiries" on public.site_leads;
create policy "Admins read enquiries" on public.site_leads
  for select to authenticated using ((select public.is_site_admin()));
drop policy if exists "Admins update enquiries" on public.site_leads;
create policy "Admins update enquiries" on public.site_leads
  for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));
drop policy if exists "Admins delete enquiries" on public.site_leads;
create policy "Admins delete enquiries" on public.site_leads
  for delete to authenticated using ((select public.is_site_admin()));
