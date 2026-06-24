# Deploy Phase 11 to Vercel

## 1. Add environment variables

In Vercel Project Settings → Environment Variables:

```env
DATA_ADAPTER_MODE=database
MARKET_DATA_PROVIDER=twse_openapi
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
CRON_SECRET=...
PRICE_DATA_STALE_MINUTES=1440
MARKET_SNAPSHOT_STALE_MINUTES=1440
SECTOR_SNAPSHOT_STALE_MINUTES=1440
```

## 2. Run database migration

Apply:

```txt
database/migration_phase11.sql
```

## 3. Verify API routes

```txt
GET /api/data/refresh-preview
GET /api/system/freshness
GET /api/cron/daily-refresh
```

Cron route requires:

```txt
Authorization: Bearer <CRON_SECRET>
```

## 4. Production cron

`vercel.json` schedules a weekday refresh:

```json
{
  "path": "/api/cron/daily-refresh",
  "schedule": "30 9 * * 1-5"
}
```

Adjust schedule after confirming actual data availability time.
