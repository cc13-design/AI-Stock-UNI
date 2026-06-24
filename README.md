# AI Stock Universe v2 — Phase 11

## Phase 11: Real Data Source Pipeline

This phase connects the deployment-ready Next.js architecture from Phase 10 to a real market-data pipeline.

The pipeline is designed to keep the app independent from any single data vendor:

```txt
Cron Route → Provider Registry → Source Adapter → Normalize → Validate → Upsert → Snapshot Calculators → Freshness API → Frontend
```

## What is included

```txt
ai-stock-universe-v2-phase11/
├─ app/api/cron/daily-refresh/route.ts
├─ app/api/data/refresh-preview/route.ts
├─ app/api/system/freshness/route.ts
├─ lib/pipeline/
│  ├─ pipeline-runner.ts
│  ├─ normalize.ts
│  ├─ validate.ts
│  ├─ provider-registry.ts
│  ├─ types.ts
│  ├─ providers/
│  │  ├─ twse-openapi-provider.ts
│  │  ├─ csv-fallback-provider.ts
│  │  └─ provider-interface.ts
│  └─ calculators/
│     ├─ market-snapshot-calculator.ts
│     ├─ sector-snapshot-calculator.ts
│     └─ freshness-calculator.ts
├─ lib/db/
│  ├─ supabase-server.ts
│  └─ repositories.ts
├─ database/
│  └─ migration_phase11.sql
├─ data/
│  ├─ provider_registry.json
│  ├─ stock_universe_tw_core.csv
│  ├─ sector_mapping_tw.json
│  ├─ sample_twse_stock_day_all.json
│  └─ sample_normalized_prices_daily.json
├─ outputs/
│  ├─ sample_daily_refresh_result.json
│  ├─ sample_data_quality_report.json
│  └─ sample_freshness_payload.json
├─ docs/
│  ├─ PHASE_11_REAL_DATA_PIPELINE.md
│  ├─ PROVIDER_STRATEGY.md
│  ├─ DEPLOY_TO_VERCEL.md
│  └─ FAILURE_MODES.md
├─ api/
│  └─ API_PHASE11.md
├─ frontend-contracts/
│  └─ phase11-contracts.ts
├─ preview/
│  └─ index.html
└─ scripts/
   └─ run-local-refresh-preview.mjs
```

## Environment variables

```env
DATA_ADAPTER_MODE=database
MARKET_DATA_PROVIDER=twse_openapi
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
CRON_SECRET=
MARKET_SNAPSHOT_STALE_MINUTES=1440
PRICE_DATA_STALE_MINUTES=1440
```

## Local preview

```bash
node scripts/run-local-refresh-preview.mjs
```

## Vercel cron

```txt
GET /api/cron/daily-refresh
Authorization: Bearer <CRON_SECRET>
```

## Notes

Phase 11 does not turn the system into a trading recommendation product. It establishes a repeatable data update pipeline and health-check layer. All market conclusions should still pass through the analysis/report/backtest layers from Phase 3–6.
