import { NextRequest, NextResponse } from "next/server";
import { loadStocks } from "@/lib/data-adapter";
import { getAdapterMode } from "@/lib/server/env";
import { loadLiveStocks } from "@/lib/live-data-adapter";

export async function GET(request: NextRequest) {
  const market = request.nextUrl.searchParams.get("market") ?? "TW";
  const mode = getAdapterMode();

  if (mode === "database") {
    try {
      const rows = await loadLiveStocks(market);
      return NextResponse.json({ market, mode, rows });
    } catch (error) {
      return NextResponse.json({ market, mode, error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
    }
  }

  return NextResponse.json({ market, mode, rows: loadStocks(market) });
}
