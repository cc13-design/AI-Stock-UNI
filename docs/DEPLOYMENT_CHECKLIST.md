# Deployment Checklist

## Local

1. Copy `.env.example` to `.env.local`.
2. Keep `DATA_ADAPTER_MODE=mock` until the database is ready.
3. Run `npm install`.
4. Run `npm run typecheck`.
5. Run `npm run dev`.

## Database

1. Create a Supabase or PostgreSQL project.
2. Apply `database/migration_phase10.sql`.
3. Fill in Supabase URL and keys in `.env.local` or Vercel Environment Variables.
4. Set `DATA_ADAPTER_MODE=database`.
5. Check `/api/data/health`.
6. Check `/api/system/freshness`.

## Vercel

1. Add environment variables.
2. Deploy from the project root.
3. Confirm `vercel.json` includes the cron path.
4. Set a long random `CRON_SECRET`.
5. Confirm `/api/cron/daily-refresh` rejects unauthorized requests.
6. Trigger the cron route manually with a Bearer token before relying on schedule.

## Production gates

- No hardcoded service role key.
- Cron route protected.
- Data freshness API returns expected status.
- Database mode fails loudly if env vars are missing.
- Mock mode still works for presentation and design checks.
