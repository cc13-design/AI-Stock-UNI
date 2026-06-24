# Phase 9 API Routes

## GET /api/data/health

Returns adapter status and integrated snapshot.

## GET /api/stocks?market=TW

Returns stock universe rows.

## GET /api/prices/daily?ticker=2330

Returns daily OHLCV rows for a ticker.

## Production upgrade path

Replace the local JSON loader in `lib/data-adapter.ts` with:

- Supabase client
- PostgreSQL query layer
- Redis cache
- provider adapter output tables
