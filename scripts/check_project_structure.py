from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "package.json",
    "app/page.tsx",
    "app/api/data/health/route.ts",
    "app/api/stocks/route.ts",
    "app/api/prices/daily/route.ts",
    "lib/data-adapter.ts",
    "data/integrated_snapshot.json",
]

missing = [path for path in REQUIRED if not (ROOT / path).exists()]
if missing:
    print("Missing files:")
    for path in missing:
        print(f"- {path}")
    raise SystemExit(1)
print("Phase 9 project structure OK")
