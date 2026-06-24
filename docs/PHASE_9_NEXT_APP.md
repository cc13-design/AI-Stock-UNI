# Phase 9 - Next.js Integrated App

## Purpose

The purpose of Phase 9 is to move from separated phase packages and static HTML prototypes into a formal web app structure.

Phase 9 is not the final production system. It is the first **runnable app skeleton**.

## Key design decisions

### 1. Frontend-first integration

The project keeps the luxury UI language established in earlier previews:

- monochrome black / white / gray palette
- floating glass cards
- cinematic glow
- premium spacing
- dashboard-first information hierarchy

### 2. Adapter-first data access

The frontend does not directly depend on any external data vendor. Data is loaded through internal API routes, which currently read local JSON fixtures.

Future replacement path:

```txt
local JSON → provider adapter → database → cache → API route → frontend
```

### 3. Page-level modules

The app is organized by user workflow:

- Integrated Dashboard
- Market Intelligence
- Sector Universe
- Stock Lab
- AI Reports
- Backtest Lab
- Wu Xing Cycle Lab
- System Pipeline

## Next phase

Phase 10 should connect database persistence, cron refresh, and deployable environment configuration.
