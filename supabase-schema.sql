-- =============================================
-- BetAnaliz Pro — Supabase Schema
-- Supabase SQL Editor ga ko'chiring va ishga tushiring
-- =============================================

-- 1. KEYS TABLE
create table if not exists public.access_keys (
  id          uuid default gen_random_uuid() primary key,
  code        text unique not null,
  role        text not null check (role in ('vip','std','trial','admin')),
  note        text default '',
  days        int not null default 30,
  price       int not null default 0,
  active      boolean not null default true,
  created_at  timestamptz default now(),
  expires_at  timestamptz not null,
  used_count  int default 0
);

-- 2. ADS TABLE
create table if not exists public.ads (
  id          uuid default gen_random_uuid() primary key,
  title       text not null,
  url         text not null,
  image_url   text default '',
  position    text not null check (position in ('top','mid','bottom')),
  active      boolean not null default true,
  clicks      int default 0,
  created_at  timestamptz default now()
);

-- 3. MATCHES TABLE
create table if not exists public.matches (
  id          uuid default gen_random_uuid() primary key,
  league      text not null,
  league_flag text default '',
  league_color text default '#7c3aed',
  home_team   text not null,
  home_short  text not null,
  away_team   text not null,
  away_short  text not null,
  match_date  date not null,
  match_time  text not null,
  stadium     text default '',
  home_form   text[] default '{}',
  away_form   text[] default '{}',
  home_ppg    numeric default 0,
  away_ppg    numeric default 0,
  home_rank   int default 0,
  away_rank   int default 0,
  home_gf     numeric default 0,
  home_ga     numeric default 0,
  away_gf     numeric default 0,
  away_ga     numeric default 0,
  h2h         jsonb default '{}',
  corners     jsonb default '{}',
  yellow_cards jsonb default '{}',
  red_cards   jsonb default '{}',
  referee     jsonb default '{}',
  injuries    jsonb default '{"home":[],"away":[]}',
  tactics     jsonb default '{}',
  weather     jsonb default '{}',
  odds        jsonb default '{}',
  predictions jsonb default '{}',
  similar     jsonb default '[]',
  lineup_key  text default null,
  active      boolean default true,
  week_number int default 1,
  created_at  timestamptz default now()
);

-- 4. PAST RESULTS TABLE
create table if not exists public.past_results (
  id          uuid default gen_random_uuid() primary key,
  home_team   text not null,
  away_team   text not null,
  prediction  text not null,
  actual      text not null,
  correct     boolean not null,
  confidence  int default 0,
  match_date  date not null,
  created_at  timestamptz default now()
);

-- 5. AD CLICKS (tracking)
create table if not exists public.ad_clicks (
  id      uuid default gen_random_uuid() primary key,
  ad_id   uuid references public.ads(id) on delete cascade,
  clicked_at timestamptz default now()
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
alter table public.access_keys enable row level security;
alter table public.ads enable row level security;
alter table public.matches enable row level security;
alter table public.past_results enable row level security;
alter table public.ad_clicks enable row level security;

-- Public read for matches, ads, results
create policy "Public can read active matches"
  on public.matches for select using (active = true);

create policy "Public can read active ads"
  on public.ads for select using (active = true);

create policy "Public can read results"
  on public.past_results for select using (true);

-- Keys: only service role can write
create policy "Service role manages keys"
  on public.access_keys for all using (true);

-- Ads: service role full access
create policy "Service role manages ads"
  on public.ads for all using (true);

-- =============================================
-- SEED DATA — Demo kalitlar
-- =============================================
insert into public.access_keys (code, role, note, days, price, expires_at) values
  ('VIP-ALPHA-001', 'vip',   'Demo VIP foydalanuvchi',  30, 50000, now() + interval '25 days'),
  ('VIP-BETA-002',  'vip',   '',                         30, 50000, now() + interval '28 days'),
  ('STD-GAMMA-003', 'std',   'Do''stim uchun',           30, 30000, now() + interval '30 days'),
  ('TRIAL-ZZZ-001', 'trial', 'Sinov kaliti',             3,  10000, now() + interval '2 days'),
  ('ADMIN-X9Z',     'admin', 'Admin kalit',             365, 0,     now() + interval '365 days');

-- Seed ads
insert into public.ads (title, url, position, clicks) values
  ('Mostbet — Yengilmaz Koeffitsientlar', 'https://mostbet.com', 'top', 142),
  ('1xBet — 500,000 so''m bonus',         'https://1xbet.com',   'mid', 89);

-- Seed past results
insert into public.past_results (home_team, away_team, prediction, actual, correct, confidence, match_date) values
  ('Liverpool',   'Man Utd',   '1',  '1', true,  82, '2026-06-08'),
  ('PSG',         'Lyon',      '1X', '1', true,  74, '2026-06-08'),
  ('Bayern',      'Leipzig',   '1',  '1', true,  88, '2026-06-09'),
  ('Atletico',    'Getafe',    '1X', 'X', true,  70, '2026-06-09'),
  ('Inter',       'Roma',      '1',  'X', false, 75, '2026-06-10'),
  ('Dortmund',    'Wolfsburg', '1',  '1', true,  79, '2026-06-10'),
  ('Barcelona',   'Betis',     '1X', '1', true,  72, '2026-06-11'),
  ('Chelsea',     'Wolves',    '1X', '2', false, 65, '2026-06-11'),
  ('Real Madrid', 'Celta',     '1',  '1', true,  85, '2026-06-12'),
  ('Arsenal',     'Brighton',  '1X', 'X', true,  68, '2026-06-12'),
  ('Man City',    'Everton',   '1',  '1', true,  91, '2026-06-13'),
  ('Juventus',    'Lazio',     '1X', '1', true,  77, '2026-06-13');
