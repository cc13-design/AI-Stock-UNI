from pathlib import Path

required = [
    "NEXT_PUBLIC_APP_ENV",
    "DATA_ADAPTER_MODE",
    "CRON_SECRET",
]

database_required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
]

example = Path(".env.example")
print("AI Stock Universe v2 Phase 10 environment check")
if not example.exists():
    raise SystemExit("Missing .env.example")

text = example.read_text(encoding="utf-8")
missing = [key for key in required if key not in text]
if missing:
    raise SystemExit(f"Missing required keys in .env.example: {missing}")

print("Required local keys are documented.")
print("Database mode also requires:")
for key in database_required:
    print(f"- {key}")
