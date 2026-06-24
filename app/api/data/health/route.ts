import { NextResponse } from "next/server";
import { adapterStatus, loadIntegratedSnapshot } from "@/lib/data-adapter";
import { getAdapterMode } from "@/lib/server/env";
import { loadLiveFreshness } from "@/lib/live-data-adapter";

export async function GET() {
  const mode = getAdapterMode();

  if (mode === "database") {
    try {
      const freshness = await loadLiveFreshness();
      return NextResponse.json({ ok: true, mode, adapter: adapterStatus, freshness });
    } catch (error) {
      return NextResponse.json(
        { ok: false, mode, adapter: adapterStatus, error: error instanceof Error ? error.message : "Unknown database adapter error" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    mode,
    adapter: adapterStatus,
    snapshot: loadIntegratedSnapshot()
  });
}
