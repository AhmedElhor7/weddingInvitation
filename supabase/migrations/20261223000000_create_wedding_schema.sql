-- Additive migration for the existing Supabase project ouhddgiiomostkresesb.
-- No destructive operations: no drops of tables, columns, or existing data.

create extension if not exists pgcrypto;

create table if not exists public.wedding_settings (
  id integer primary key default 1 check (id = 1),
  groom_name text not null default 'أحمد الحر',
  bride_name text not null default 'أ',
  wedding_date date,
  wedding_time time,
  display_time_label text not null default 'بعد صلاة العشاء',
  venue_name text,
  venue_address text,
  google_maps_url text,
  contact_phone text,
  whatsapp_number text,
  invitation_content text not null default 'بفضل الله وكرمه، نتشرف بدعوتكم لمشاركتنا فرحة زفافنا، راجين من الله أن يجعل اجتماعنا بداية حياة يملؤها الود والرحمة والبركة.',
  closing_content text not null default 'نسأل الله أن يديم عليكم الأفراح، ولا تنسونا من صالح دعائكم.' || chr(10) || 'شكرًا لحضوركم ومشاركتنا فرحتنا.',
  chatbot_public_info text,
  updated_at timestamptz not null default now()
);

insert into public.wedding_settings (id) values (1) on conflict (id) do nothing;

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(btrim(guest_name)) between 1 and 120),
  attendance_status text not null check (attendance_status in ('yes', 'no')),
  created_at timestamptz not null default now()
);

create index if not exists rsvps_attendance_status_idx on public.rsvps (attendance_status);

create table if not exists public.guest_messages (
  id uuid primary key default gen_random_uuid(),
  rsvp_id uuid not null references public.rsvps (id) on delete cascade,
  message_text text not null check (char_length(btrim(message_text)) between 1 and 1000),
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists guest_messages_approval_status_idx on public.guest_messages (approval_status);
create index if not exists guest_messages_rsvp_id_idx on public.guest_messages (rsvp_id);

alter table public.wedding_settings enable row level security;
alter table public.rsvps enable row level security;
alter table public.guest_messages enable row level security;

-- Direct table access is restricted to the authorized administrator.
-- Public access goes only through the explicit SECURITY DEFINER functions below.
revoke all on public.wedding_settings from anon, authenticated;
revoke all on public.rsvps from anon, authenticated;
revoke all on public.guest_messages from anon, authenticated;

drop policy if exists "Admin reads wedding settings" on public.wedding_settings;
create policy "Admin reads wedding settings" on public.wedding_settings
  for select to authenticated
  using (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

drop policy if exists "Admin inserts wedding settings" on public.wedding_settings;
create policy "Admin inserts wedding settings" on public.wedding_settings
  for insert to authenticated
  with check (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

drop policy if exists "Admin updates wedding settings" on public.wedding_settings;
create policy "Admin updates wedding settings" on public.wedding_settings
  for update to authenticated
  using (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com')
  with check (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

drop policy if exists "Admin reads rsvps" on public.rsvps;
create policy "Admin reads rsvps" on public.rsvps
  for select to authenticated
  using (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

drop policy if exists "Admin deletes rsvps" on public.rsvps;
create policy "Admin deletes rsvps" on public.rsvps
  for delete to authenticated
  using (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

drop policy if exists "Admin manages guest messages" on public.guest_messages;
create policy "Admin manages guest messages" on public.guest_messages
  for all to authenticated
  using (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com')
  with check (auth.jwt() ->> 'email' = 'ahmedelhor446@gmail.com');

create or replace function public.get_public_wedding_settings()
returns table (
  groom_name text,
  bride_name text,
  display_time_label text,
  venue_name text,
  venue_address text,
  google_maps_url text,
  contact_phone text,
  whatsapp_number text,
  invitation_content text,
  closing_content text,
  chatbot_public_info text
)
language sql
stable
security definer
set search_path = public
as $$
  select
    groom_name,
    bride_name,
    display_time_label,
    venue_name,
    venue_address,
    google_maps_url,
    contact_phone,
    whatsapp_number,
    invitation_content,
    closing_content,
    chatbot_public_info
  from public.wedding_settings
  where id = 1;
$$;

create or replace function public.get_revealed_wedding_date()
returns table (
  wedding_date text,
  wedding_time text,
  display_time_label text
)
language sql
stable
security definer
set search_path = public
as $$
  select
    to_char(wedding_date, 'YYYY-MM-DD'),
    to_char(wedding_time, 'HH24:MI'),
    display_time_label
  from public.wedding_settings
  where id = 1;
$$;

create or replace function public.submit_rsvp(
  p_guest_name text,
  p_attendance_status text,
  p_message_text text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_rsvp_id uuid;
  clean_name text := btrim(coalesce(p_guest_name, ''));
  clean_status text := btrim(coalesce(p_attendance_status, ''));
  clean_message text := nullif(btrim(coalesce(p_message_text, '')), '');
begin
  if char_length(clean_name) < 1 or char_length(clean_name) > 120 then
    raise exception 'Invalid guest name';
  end if;

  if clean_status not in ('yes', 'no') then
    raise exception 'Invalid attendance status';
  end if;

  if clean_message is not null and char_length(clean_message) > 1000 then
    raise exception 'Message is too long';
  end if;

  insert into public.rsvps (guest_name, attendance_status)
  values (clean_name, clean_status)
  returning id into new_rsvp_id;

  if clean_message is not null then
    insert into public.guest_messages (rsvp_id, message_text, approval_status)
    values (new_rsvp_id, clean_message, 'pending');
  end if;

  return new_rsvp_id;
end;
$$;

create or replace function public.get_approved_guest_messages()
returns table (
  id uuid,
  guest_name text,
  message_text text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select m.id, r.guest_name, m.message_text, m.created_at
  from public.guest_messages m
  inner join public.rsvps r on r.id = m.rsvp_id
  where m.approval_status = 'approved'
  order by m.created_at desc
  limit 100;
$$;

revoke all on function public.get_public_wedding_settings() from public;
revoke all on function public.get_revealed_wedding_date() from public;
revoke all on function public.submit_rsvp(text, text, text) from public;
revoke all on function public.get_approved_guest_messages() from public;

grant execute on function public.get_public_wedding_settings() to anon, authenticated;
grant execute on function public.get_revealed_wedding_date() to anon, authenticated;
grant execute on function public.submit_rsvp(text, text, text) to anon, authenticated;
grant execute on function public.get_approved_guest_messages() to anon, authenticated;
