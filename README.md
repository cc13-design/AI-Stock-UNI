# AI Stock Universe v2 - Phase 10

Phase 10 prepares the app for database connection, scheduled refresh, and deployment.

## Downloads

- ZIP package: `ai-stock-universe-v2-phase10.zip`
- HTML preview: `ai_stock_universe_v2_phase10_deployment_ready.html`

## What changed from Phase 9

- Added `.env.example`
- Added Supabase/PostgreSQL service client
- Added repository layer
- Added adapter switching by `DATA_ADAPTER_MODE`
- Added `/api/system/freshness`
- Added protected `/api/cron/daily-refresh`
- Added `vercel.json` cron configuration
- Added `database/migration_phase10.sql`
- Added deployment checklist scripts

## Local run

```bash
npm install
npm run dev
```

## Environment

```bash
cp .env.example .env.local
```

Start with:

```txt
DATA_ADAPTER_MODE=mock
```

Switch to:

```txt
DATA_ADAPTER_MODE=database
```

after applying `database/migration_phase10.sql` and setting Supabase environment variables.

## Useful checks

```bash
npm run check:env
npm run check:deploy
```
