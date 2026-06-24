-- AI Stock Universe v2 Phase 10
-- PostgreSQL / Supabase deployment baseline.

create table if not exists sectors (
  id bigserial primary key,
  market text not null default 'TW',
  code text not null,
  name text not null,
  primary_element text,
  secondary_element text,
  created_at timestamptz not null default now(),
  unique (market, code)
);

create table if not exists stocks (
  ticker text primary key,
  name text not null,
  market text not null default 'TW',
  sector text,
  primary_element text,
  secondary_element text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists prices_daily (
  date date not null,
  ticker text not null references stocks(ticker),
  open numeric,
  high numeric,
  low numeric,
  close numeric,
  volume numeric,
  turnover numeric,
  provider text default 'manual',
  created_at timestamptz not null default now(),
  primary key (date, ticker)
);

create index if not exists idx_prices_daily_ticker_date on prices_daily (ticker, date desc);

create table if not exists market_snapshots (
  id bigserial primary key,
  market text not null default 'TW',
  as_of timestamptz not null,
  market_phase text,
  trend_score numeric,
  pressure_score numeric,
  breadth_score numeric,
  risk_appetite_score numeric,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_market_snapshots_market_asof on market_snapshots (market, as_of desc);

create table if not exists sector_snapshots (
  id bigserial primary key,
  market text not null default 'TW',
  sector text not null,
  as_of timestamptz not null,
  strength_score numeric,
  pressure_score numeric,
  breadth_score numeric,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (market, sector, as_of)
);

create table if not exists data_jobs (
  id bigserial primary key,
  job_name text not null,
  status text not null check (status in ('started', 'success', 'failed')),
  message text,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  payload jsonb not null default '{}'::jsonb
);

create index if not exists idx_data_jobs_started on data_jobs (started_at desc);

create or replace view data_freshness as
select
  (select max(as_of) from market_snapshots) as latest_market_snapshot_at,
  (select max(date) from prices_daily) as latest_price_date,
  (select max(finished_at) from data_jobs where status = 'success') as latest_successful_job_at;

-- Minimal seed data for local database validation.
insert into stocks (ticker, name, market, sector, primary_element, secondary_element, is_active)
values
  ('2330', '台積電', 'TW', '半導體', '火', '金', true),
  ('2454', '聯發科', 'TW', 'IC設計', '火', '水', true),
  ('3017', '奇鋐', 'TW', '散熱', '火', '金', true),
  ('4991', '環宇-KY', 'TW', '化合物半導體', '火', '土', true)
on conflict (ticker) do update set
  name = excluded.name,
  market = excluded.market,
  sector = excluded.sector,
  primary_element = excluded.primary_element,
  secondary_element = excluded.secondary_element,
  is_active = excluded.is_active,
  updated_at = now();
