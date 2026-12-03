-- The Hidden Subway Game: Players, Inventory & Job Logs
create table if not exists public.players (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Cư dân mới',
  job_title text not null default 'Cư dân mới',
  coins integer not null default 50 check (coins >= 0),
  customization jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.players(id) on delete cascade,
  item_id text not null,
  name text not null,
  kind text not null check (kind in ('wearable', 'collectible', 'consumable')),
  quantity integer not null default 1 check (quantity > 0),
  wearable_id text,
  unique (player_id, item_id)
);

create table if not exists public.job_logs (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.players(id) on delete cascade,
  job_id text not null,
  reward integer not null check (reward > 0),
  completed_at timestamptz not null default now()
);

create index if not exists idx_job_logs_player_job on public.job_logs (player_id, job_id, completed_at desc);

alter table public.players enable row level security;
alter table public.inventory_items enable row level security;
alter table public.job_logs enable row level security;

create policy "Players can read own profile"
  on public.players for select
  using (auth.uid() = id);

create policy "Players can update own profile"
  on public.players for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Players can insert own profile"
  on public.players for insert
  with check (auth.uid() = id);

create policy "Players can read own inventory"
  on public.inventory_items for select
  using (auth.uid() = player_id);

create policy "Players can read own job logs"
  on public.job_logs for select
  using (auth.uid() = player_id);
