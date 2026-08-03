create extension if not exists pgcrypto;

create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.household_members (
  household_id uuid not null references public.households(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','viewer')),
  display_name text,
  joined_at timestamptz not null default now(),
  primary key (household_id,user_id)
);

create table if not exists public.toys (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  slug text not null,
  name text not null,
  english_name text not null default '',
  category text not null default '其他',
  min_age integer not null default 6 check (min_age between 0 and 216),
  max_age integer not null default 72 check (max_age between min_age and 216),
  skills text[] not null default '{}',
  play_idea text not null default '',
  zh_prompts text[] not null default '{}',
  en_prompts text[] not null default '{}',
  pairings text[] not null default '{}',
  safety_note text not null default '',
  age_plans jsonb not null default '[]'::jsonb,
  photo_path text,
  created_by uuid not null references auth.users(id),
  updated_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (household_id,slug)
);

create table if not exists public.household_invitations (
  id uuid primary key default gen_random_uuid(),
  token uuid not null unique default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  email text not null,
  role text not null check (role in ('admin','viewer')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now()+interval '7 days'),
  accepted_at timestamptz
);

create index if not exists toys_household_updated_idx on public.toys(household_id,updated_at desc);
create index if not exists invitations_token_idx on public.household_invitations(token);

create or replace function public.is_household_member(target uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.household_members where household_id=target and user_id=auth.uid()) $$;

create or replace function public.can_edit_household(target uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.household_members where household_id=target and user_id=auth.uid() and role in ('owner','admin')) $$;

create or replace function public.is_household_owner(target uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.household_members where household_id=target and user_id=auth.uid() and role='owner') $$;

create or replace function public.create_household(household_name text)
returns uuid language plpgsql security definer set search_path=public
as $$ declare new_id uuid; begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  insert into public.households(name,created_by) values(household_name,auth.uid()) returning id into new_id;
  insert into public.household_members(household_id,user_id,role) values(new_id,auth.uid(),'owner');
  return new_id;
end $$;

create or replace function public.create_household_invite(target_household uuid,target_email text,target_role text default 'admin')
returns uuid language plpgsql security definer set search_path=public
as $$ declare invite_token uuid; begin
  if not public.is_household_owner(target_household) then raise exception 'Owner permission required'; end if;
  if target_role not in ('admin','viewer') then raise exception 'Invalid role'; end if;
  insert into public.household_invitations(household_id,email,role,created_by)
  values(target_household,lower(trim(target_email)),target_role,auth.uid()) returning token into invite_token;
  return invite_token;
end $$;

create or replace function public.accept_household_invite(invite_token uuid)
returns uuid language plpgsql security definer set search_path=public
as $$ declare invite_row public.household_invitations%rowtype; user_email text; begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  user_email:=lower(coalesce(auth.jwt()->>'email',''));
  select * into invite_row from public.household_invitations where token=invite_token and accepted_at is null and expires_at>now() for update;
  if invite_row.id is null or user_email<>lower(invite_row.email) then raise exception 'Invite is invalid or belongs to another email'; end if;
  insert into public.household_members(household_id,user_id,role) values(invite_row.household_id,auth.uid(),invite_row.role)
  on conflict(household_id,user_id) do update set role=excluded.role;
  update public.household_invitations set accepted_at=now() where id=invite_row.id;
  return invite_row.household_id;
end $$;

alter table public.households enable row level security;
alter table public.household_members enable row level security;
alter table public.toys enable row level security;
alter table public.household_invitations enable row level security;

create policy "members view household" on public.households for select to authenticated using(public.is_household_member(id));
create policy "owners update household" on public.households for update to authenticated using(public.is_household_owner(id)) with check(public.is_household_owner(id));
create policy "members view members" on public.household_members for select to authenticated using(public.is_household_member(household_id));
create policy "owners manage members" on public.household_members for all to authenticated using(public.is_household_owner(household_id)) with check(public.is_household_owner(household_id));
create policy "members view toys" on public.toys for select to authenticated using(public.is_household_member(household_id));
create policy "editors add toys" on public.toys for insert to authenticated with check(public.can_edit_household(household_id) and created_by=auth.uid() and updated_by=auth.uid());
create policy "editors update toys" on public.toys for update to authenticated using(public.can_edit_household(household_id)) with check(public.can_edit_household(household_id) and updated_by=auth.uid());
create policy "editors delete toys" on public.toys for delete to authenticated using(public.can_edit_household(household_id));
create policy "owners view invitations" on public.household_invitations for select to authenticated using(public.is_household_owner(household_id));
create policy "owners manage invitations" on public.household_invitations for all to authenticated using(public.is_household_owner(household_id)) with check(public.is_household_owner(household_id));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('toy-photos','toy-photos',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

create policy "members view toy photos" on storage.objects for select to authenticated
using(bucket_id='toy-photos' and public.is_household_member(((storage.foldername(name))[1])::uuid));
create policy "editors upload toy photos" on storage.objects for insert to authenticated
with check(bucket_id='toy-photos' and public.can_edit_household(((storage.foldername(name))[1])::uuid));
create policy "editors update toy photos" on storage.objects for update to authenticated
using(bucket_id='toy-photos' and public.can_edit_household(((storage.foldername(name))[1])::uuid));
create policy "editors delete toy photos" on storage.objects for delete to authenticated
using(bucket_id='toy-photos' and public.can_edit_household(((storage.foldername(name))[1])::uuid));

grant execute on function public.create_household(text) to authenticated;
grant execute on function public.create_household_invite(uuid,text,text) to authenticated;
grant execute on function public.accept_household_invite(uuid) to authenticated;
grant execute on function public.is_household_member(uuid) to authenticated;
grant execute on function public.can_edit_household(uuid) to authenticated;
grant execute on function public.is_household_owner(uuid) to authenticated;
