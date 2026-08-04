create table if not exists public.media_assets (
  id text primary key,
  household_id uuid not null references public.households(id) on delete cascade,
  owner_type text not null check (owner_type in ('toy','book','acquisition','play_record')),
  owner_id text not null,
  asset_type text not null check (asset_type in ('official_product_image','official_box_image','official_detail_image','user_product_photo','user_box_photo','listing_image','purchase_screenshot','receipt','manual_pdf','assembly_guide','instruction_video','user_video','child_playing_video','other')),
  url text, storage_path text, thumbnail_url text, mime_type text, file_name text,
  file_size bigint, width integer, height integer, duration_seconds numeric,
  title text, description text, alt_text text,
  source_type text not null default 'unknown' check (source_type in ('manufacturer','publisher','official_brand','official_distributor','official_retailer','retailer','marketplace_listing','user_upload','purchase_platform','unknown')),
  source_name text, source_page_url text, original_url text,
  match_confidence text default 'low' check (match_confidence in ('high','medium','low')),
  recognition_confidence text default 'low' check (recognition_confidence in ('high','medium','low')),
  verified boolean not null default false, verified_by_user boolean not null default false, verified_at timestamptz,
  copyright_owner text, usage_scope text not null default 'family_private', hotlinked boolean not null default false,
  visibility text not null default 'private' check (visibility in ('private','family','public')),
  checksum text, perceptual_hash text, is_primary boolean not null default false, display_order integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id), updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), deleted_at timestamptz
);

create index if not exists media_assets_owner_idx on public.media_assets(household_id,owner_type,owner_id) where deleted_at is null;
create index if not exists media_assets_checksum_idx on public.media_assets(household_id,checksum) where checksum is not null and deleted_at is null;
create unique index if not exists media_assets_one_primary_idx on public.media_assets(household_id,owner_type,owner_id) where is_primary and deleted_at is null;
alter table public.media_assets enable row level security;

drop policy if exists "household members read media" on public.media_assets;
create policy "household members read media" on public.media_assets for select using (
  exists(select 1 from public.household_members hm where hm.household_id=media_assets.household_id and hm.user_id=auth.uid())
);
drop policy if exists "household admins manage media" on public.media_assets;
create policy "household admins manage media" on public.media_assets for all using (
  exists(select 1 from public.household_members hm where hm.household_id=media_assets.household_id and hm.user_id=auth.uid() and hm.role in ('owner','admin'))
) with check (
  exists(select 1 from public.household_members hm where hm.household_id=media_assets.household_id and hm.user_id=auth.uid() and hm.role in ('owner','admin'))
);

insert into storage.buckets(id,name,public) values('family-media-private','family-media-private',false)
on conflict(id) do update set public=false;

drop policy if exists "household members read private media" on storage.objects;
create policy "household members read private media" on storage.objects for select using (
  bucket_id='family-media-private' and exists(select 1 from public.household_members hm where hm.household_id::text=(storage.foldername(name))[1] and hm.user_id=auth.uid())
);
drop policy if exists "household admins upload private media" on storage.objects;
create policy "household admins upload private media" on storage.objects for insert with check (
  bucket_id='family-media-private' and exists(select 1 from public.household_members hm where hm.household_id::text=(storage.foldername(name))[1] and hm.user_id=auth.uid() and hm.role in ('owner','admin'))
);
drop policy if exists "household admins update private media" on storage.objects;
create policy "household admins update private media" on storage.objects for update using (
  bucket_id='family-media-private' and exists(select 1 from public.household_members hm where hm.household_id::text=(storage.foldername(name))[1] and hm.user_id=auth.uid() and hm.role in ('owner','admin'))
);
drop policy if exists "household admins delete private media" on storage.objects;
create policy "household admins delete private media" on storage.objects for delete using (
  bucket_id='family-media-private' and exists(select 1 from public.household_members hm where hm.household_id::text=(storage.foldername(name))[1] and hm.user_id=auth.uid() and hm.role in ('owner','admin'))
);
