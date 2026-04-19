-- =========================================================================
-- FDBH 2026 — Schéma Supabase (PostgreSQL)
-- Conçu pour être collé tel quel dans l'éditeur SQL Supabase.
-- Remplace la couche localStorage par Supabase Auth + RLS.
-- =========================================================================

-- 1) Profils utilisateurs & rôles ------------------------------------------

create type user_role as enum ('admin', 'pole', 'benevole');

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role user_role not null default 'benevole',
  created_at timestamptz default now()
);

alter table profiles enable row level security;

create policy "profiles_self_read" on profiles
  for select using (auth.uid() = id or exists(
    select 1 from profiles p where p.id = auth.uid() and p.role = 'admin'
  ));
create policy "profiles_admin_write" on profiles
  for all using (exists(
    select 1 from profiles p where p.id = auth.uid() and p.role = 'admin'
  ));

-- 2) Zones, créneaux, bénévoles --------------------------------------------

create table if not exists zones (
  id text primary key,
  label text not null,
  color text
);

create table if not exists slots (
  id text primary key,
  day date not null,
  start_time time not null,
  end_time time not null
);

create table if not exists volunteers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete set null,
  name text not null,
  phone text,
  role text default 'Bénévole',
  zone_pref text references zones(id),
  created_at timestamptz default now()
);

create table if not exists assignments (
  id uuid primary key default gen_random_uuid(),
  zone_id text not null references zones(id),
  slot_id text not null references slots(id),
  volunteer_id uuid not null references volunteers(id) on delete cascade,
  unique(zone_id, slot_id, volunteer_id)
);

-- 3) Stock & marchandises ---------------------------------------------------

create type stock_category as enum ('Boissons', 'Nourriture', 'Consommables', 'Merchandising');

create table if not exists stock_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category stock_category not null,
  qty numeric not null default 0,
  unit text not null default 'u',
  threshold numeric not null default 0,
  price numeric not null default 0,
  updated_at timestamptz default now()
);

create table if not exists stock_movements (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references stock_items(id) on delete cascade,
  delta numeric not null,
  reason text,
  author_id uuid references profiles(id),
  created_at timestamptz default now()
);

-- 4) Budget -----------------------------------------------------------------

create type budget_type as enum ('depense', 'recette');

create table if not exists budget_lines (
  id uuid primary key default gen_random_uuid(),
  type budget_type not null,
  category text not null,
  planned numeric not null default 0,
  actual numeric not null default 0,
  updated_at timestamptz default now()
);

-- 5) Artistes ---------------------------------------------------------------

create type artist_status as enum ('valide', 'attente', 'refuse');

create table if not exists artists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  headliner boolean default false,
  status artist_status not null default 'attente',
  genre text,
  stage text,
  set_day date,
  set_start time,
  set_end time,
  balance_start time,
  balance_end time,
  catering text,
  contact text,
  notes text
);

-- =========================================================================
-- Row Level Security — règles de lecture/écriture par rôle
-- =========================================================================

alter table zones            enable row level security;
alter table slots            enable row level security;
alter table volunteers       enable row level security;
alter table assignments      enable row level security;
alter table stock_items      enable row level security;
alter table stock_movements  enable row level security;
alter table budget_lines     enable row level security;
alter table artists          enable row level security;

-- Helper : rôle de l'utilisateur courant
create or replace function current_role_name() returns text
language sql stable as $$
  select role::text from profiles where id = auth.uid()
$$;

-- Lecture : tous les utilisateurs authentifiés
create policy "read_zones"       on zones           for select using (auth.role() = 'authenticated');
create policy "read_slots"       on slots           for select using (auth.role() = 'authenticated');
create policy "read_volunteers"  on volunteers      for select using (auth.role() = 'authenticated');
create policy "read_assignments" on assignments     for select using (auth.role() = 'authenticated');
create policy "read_stock"       on stock_items     for select using (auth.role() = 'authenticated');
create policy "read_movements"   on stock_movements for select using (auth.role() = 'authenticated');
create policy "read_artists"     on artists         for select using (auth.role() = 'authenticated');

-- Budget : lecture admin + pole uniquement
create policy "read_budget"      on budget_lines
  for select using (current_role_name() in ('admin', 'pole'));

-- Écriture : admin + pole (sauf budget = admin seul)
create policy "write_volunteers"  on volunteers      for all using (current_role_name() in ('admin', 'pole'));
create policy "write_assignments" on assignments     for all using (current_role_name() in ('admin', 'pole'));
create policy "write_stock"       on stock_items     for all using (current_role_name() in ('admin', 'pole'));
create policy "write_movements"   on stock_movements for insert with check (current_role_name() in ('admin', 'pole'));
create policy "write_artists"     on artists         for all using (current_role_name() = 'admin');
create policy "write_budget"      on budget_lines    for all using (current_role_name() = 'admin');

-- =========================================================================
-- Données de référence (seed minimal)
-- =========================================================================

insert into zones (id, label, color) values
  ('buvette',      'Buvette',         '#22c55e'),
  ('accueil',      'Accueil',         '#3b82f6'),
  ('technique',    'Technique',       '#8b5cf6'),
  ('restauration', 'Restauration',    '#f59e0b'),
  ('famille',      'Espace Famille',  '#ec4899')
on conflict do nothing;

insert into slots (id, day, start_time, end_time) values
  ('s1', '2026-07-25', '10:00', '13:00'),
  ('s2', '2026-07-25', '13:00', '16:00'),
  ('s3', '2026-07-25', '16:00', '19:00'),
  ('s4', '2026-07-25', '19:00', '22:00'),
  ('s5', '2026-07-26', '10:00', '13:00'),
  ('s6', '2026-07-26', '13:00', '16:00'),
  ('s7', '2026-07-26', '16:00', '19:00'),
  ('s8', '2026-07-26', '19:00', '22:00')
on conflict do nothing;
