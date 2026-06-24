# App Structure

```txt
app/
├─ page.tsx
├─ market/page.tsx
├─ sectors/page.tsx
├─ stocks/page.tsx
├─ reports/page.tsx
├─ backtest/page.tsx
├─ wuxing/page.tsx
├─ system/page.tsx
└─ api/
   ├─ data/health/route.ts
   ├─ stocks/route.ts
   └─ prices/daily/route.ts

components/
├─ layout/
├─ ui/
└─ dashboard/

lib/
├─ types.ts
├─ mock-data.ts
├─ data-adapter.ts
└─ api-client.ts
```

## Design principle

Pages should stay thin. Data shape, interpretation, and future provider logic should live in `lib/`, engines, or API routes.
