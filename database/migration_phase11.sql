-- AI Stock Universe v2 — Phase 11
-- Real data pipeline tables / hardening migration

create table if not exists provider_runs (
  id bigserial primary key,
  provider_id text not null,
  market text not null,
  data_type text not null,
  status text not null check (status in ('success', 'failed', 'partial')),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  source_url text,
  row_count integer default 0,
  error_count integer default 0,
  warning_count integer default 0,
  quality_report jsonb default '{}'::jsonb,
  result_payload jsonb default '{}'::jsonb
);

alter table prices_daily
  add column if not exists name text,
  add column if not exists previous_close numeric,
  add column if not exists change numeric,
  add column if not exists change_pct numeric,
  add column if not exists source_provider text,
  add column if not exists source_updated_at timestamptz;

create unique index if not exists prices_daily_market_ticker_date_uq
  on prices_daily (market, ticker, trade_date);

create table if not exists market_snapshots (
  id bigserial primary key,
  market text not null,
  snapshot_date date not null,
  market_phase text not null,
  pressure_score numeric,
  breadth_score numeric,
  risk_appetite_score numeric,
  trend_score numeric,
  advancing_count integer,
  declining_count integer,
  unchanged_count integer,
  updated_at timestamptz not null default now(),
  unique(market, snapshot_date)
);

create table if not exists sector_snapshots (
  id bigserial primary key,
  market text not null,
  snapshot_date date not null,
  sector_name text not null,
  avg_change_pct numeric,
  strength_score numeric,
  constituent_count integer,
  leading_tickers text[] default '{}',
  updated_at timestamptz not null default now(),
  unique(market, snapshot_date, sector_name)
);

create or replace view data_freshness as
select
  'prices_daily' as dataset,
  market,
  max(trade_date)::text as latest_date,
  max(source_updated_at) as latest_updated_at,
  count(*) as row_count
from prices_daily
group by market
union all
select
  'market_snapshots' as dataset,
  market,
  max(snapshot_date)::text as latest_date,
  max(updated_at) as latest_updated_at,
  count(*) as row_count
from market_snapshots
group by market
union all
select
  'sector_snapshots' as dataset,
  market,
  max(snapshot_date)::text as latest_date,
  max(updated_at) as latest_updated_at,
  count(*) as row_count
from sector_snapshots
group by market;

create index if not exists provider_runs_market_started_idx on provider_runs (market, started_at desc);
create index if not exists market_snapshots_latest_idx on market_snapshots (market, snapshot_date desc);
create index if not exists sector_snapshots_latest_idx on sector_snapshots (market, snapshot_date desc);
