# Phase 10 - Database, Cron, Deployment Readiness

Phase 10 turns the Phase 9 Next.js prototype into a deployment-ready skeleton.

## Scope

- Environment variable contract
- Supabase / PostgreSQL service client
- Repository layer
- Adapter mode switching: `mock` or `database`
- Data freshness API
- Protected cron refresh route
- Vercel cron configuration
- Database migration baseline
- Deployment checklist scripts

## Runtime modes

```txt
DATA_ADAPTER_MODE=mock      # local JSON fixtures
DATA_ADAPTER_MODE=database  # Supabase/PostgreSQL repository layer
```

The app remains usable in mock mode. Database mode requires the migration and environment variables.

## Key routes

```txt
GET /api/data/health
GET /api/system/freshness
GET /api/stocks?market=TW
GET /api/prices/daily?ticker=2330
GET /api/cron/daily-refresh
```

## Cron route behavior

`/api/cron/daily-refresh` is protected by `CRON_SECRET` in production. In Phase 10 it records job status and exposes the wiring point for Phase 11 provider ingestion.

## Next phase

Phase 11 should connect a live provider ingestion job to the cron route, write normalized OHLCV rows, recalculate market snapshots, and refresh AI report context.
