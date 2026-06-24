import { NextResponse } from "next/server";
import { adapterStatus, loadIntegratedSnapshot } from "@/lib/data-adapter";
import { getAdapterMode, getFreshnessThresholds } from "@/lib/server/env";
import { loadLiveFreshness } from "@/lib/live-data-adapter";

function ageMinutes(isoOrDate?: string | null) {
  if (!isoOrDate) return null;
  const ts = new Date(isoOrDate).getTime();
  if (Number.isNaN(ts)) return null;
  return Math.round((Date.now() - ts) / 60000);
}

export async function GET() {
  const mode = getAdapterMode();
  const thresholds = getFreshnessThresholds();

  if (mode === "database") {
    try {
      const freshness = await loadLiveFreshness();
      const marketAge = ageMinutes(freshness.latestMarketSnapshot?.as_of);
      return NextResponse.json({
        ok: true,
        mode,
        thresholds,
        latest: freshness,
        stale: {
          marketSnapshot: marketAge === null ? true : marketAge > thresholds.marketSnapshotMinutes
        }
      });
    } catch (error) {
      return NextResponse.json({ ok: false, mode, error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
    }
  }

  const snapshot = loadIntegratedSnapshot();
  return NextResponse.json({
    ok: true,
    mode,
    thresholds,
    adapter: adapterStatus,
    latest: {
      marketSnapshot: snapshot.asOf,
      priceData: snapshot.asOf,
      recentJobs: [{ jobName: "mock-fixture", status: "success", finishedAt: snapshot.asOf }]
    },
    stale: { marketSnapshot: false, priceData: false }
  });
}
