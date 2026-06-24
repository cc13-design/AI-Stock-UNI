from pathlib import Path
import json

checks = []

def check(name, condition, hint):
    checks.append((name, bool(condition), hint))

root = Path.cwd()
check("package.json", (root / "package.json").exists(), "Next.js package file exists")
check(".env.example", (root / ".env.example").exists(), "Environment contract exists")
check("vercel.json", (root / "vercel.json").exists(), "Cron schedule file exists")
check("database migration", (root / "database" / "migration_phase10.sql").exists(), "Database baseline exists")
check("cron route", (root / "app" / "api" / "cron" / "daily-refresh" / "route.ts").exists(), "Protected refresh endpoint exists")
check("freshness route", (root / "app" / "api" / "system" / "freshness" / "route.ts").exists(), "Freshness endpoint exists")

if (root / "vercel.json").exists():
    data = json.loads((root / "vercel.json").read_text())
    paths = [row.get("path") for row in data.get("crons", [])]
    check("vercel cron path", "/api/cron/daily-refresh" in paths, "Cron path is configured")

print("Phase 10 deployment checklist")
for name, ok, hint in checks:
    print(f"{'✅' if ok else '❌'} {name}: {hint}")

if not all(ok for _, ok, _ in checks):
    raise SystemExit(1)
