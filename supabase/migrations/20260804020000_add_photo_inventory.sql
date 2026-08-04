create table if not exists public.photo_import_batches (
  id text primary key,
  household_id uuid not null references public.households(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  status text not null check (status in ('pending','analyzing','partial','completed','failed')),
  image_count integer not null default 0,
  result_json jsonb not null default '{}'::jsonb
);

create table if not exists public.photo_import_candidates (
  id text primary key,
  batch_id text not null references public.photo_import_batches(id) on delete cascade,
  household_id uuid not null references public.households(id) on delete cascade,
  entity_type text not null check (entity_type in ('book','toy','unknown')),
  candidate_json jsonb not null default '{}'::jsonb,
  duplicate_score numeric(5,4) not null default 0,
  duplicate_item_id uuid references public.toys(id) on delete set null,
  decision text not null default 'pending' check (decision in ('pending','added','merged','ignored','separate')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_observations (
  id text primary key,
  household_id uuid not null references public.households(id) on delete cascade,
  item_type text not null check (item_type in ('book','toy')),
  item_id uuid not null references public.toys(id) on delete cascade,
  source_photo_id text,
  observed_at timestamptz not null default now(),
  storage_location text,
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists photo_import_batches_household_idx on public.photo_import_batches(household_id,created_at desc);
create index if not exists photo_import_candidates_batch_idx on public.photo_import_candidates(batch_id,decision);
create index if not exists inventory_observations_item_idx on public.inventory_observations(item_id,observed_at desc);

alter table public.photo_import_batches enable row level security;
alter table public.photo_import_candidates enable row level security;
alter table public.inventory_observations enable row level security;

create policy "household members manage photo batches" on public.photo_import_batches for all using (
  exists(select 1 from public.household_members m where m.household_id=photo_import_batches.household_id and m.user_id=auth.uid())
) with check (
  exists(select 1 from public.household_members m where m.household_id=photo_import_batches.household_id and m.user_id=auth.uid() and m.role in ('owner','admin'))
);
create policy "household members manage photo candidates" on public.photo_import_candidates for all using (
  exists(select 1 from public.household_members m where m.household_id=photo_import_candidates.household_id and m.user_id=auth.uid())
) with check (
  exists(select 1 from public.household_members m where m.household_id=photo_import_candidates.household_id and m.user_id=auth.uid() and m.role in ('owner','admin'))
);
create policy "household members manage inventory observations" on public.inventory_observations for all using (
  exists(select 1 from public.household_members m where m.household_id=inventory_observations.household_id and m.user_id=auth.uid())
) with check (
  exists(select 1 from public.household_members m where m.household_id=inventory_observations.household_id and m.user_id=auth.uid() and m.role in ('owner','admin'))
);
