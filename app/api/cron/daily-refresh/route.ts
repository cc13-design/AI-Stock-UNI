import { NextRequest, NextResponse } from "next/server";
import { getAdapterMode, getOptionalEnv } from "@/lib/server/env";
import { upsertMarketRefreshJob } from "@/lib/repositories/market-repository";

function isAuthorized(request: NextRequest) {
  const secret = getOptionalEnv("CRON_SECRET");
  if (!secret || secret === "replace-with-a-long-random-secret") {
    return process.env.NODE_ENV !== "production";
  }
  const auth = request.headers.get("authorization") ?? "";
  return auth === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized cron request" }, { status: 401 });
  }

  const mode = getAdapterMode();
  const startedAt = new Date().toISOString();

  if (mode === "database") {
    try {
      await upsertMarketRefreshJob({
        jobName: "daily-market-refresh",
        status: "started",
        message: "Cron started. Phase 10 placeholder: connect source ingestion in Phase 11.",
        startedAt
      });

      await upsertMarketRefreshJob({
        jobName: "daily-market-refresh",
        status: "success",
        message: "Refresh route executed. Ingestion provider is ready to be wired to TWSE/vendor source.",
        startedAt,
        finishedAt: new Date().toISOString()
      });
    } catch (error) {
      return NextResponse.json({ ok: false, mode, error: error instanceof Error ? error.message : "Unknown cron error" }, { status: 500 });
    }
  }

  return NextResponse.json({
    ok: true,
    mode,
    job: "daily-market-refresh",
    startedAt,
    finishedAt: new Date().toISOString(),
    next: "Wire Phase 8 provider ingestion into this route."
  });
}
