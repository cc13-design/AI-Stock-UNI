import { NextRequest, NextResponse } from "next/server";
import { loadDailyPrices } from "@/lib/data-adapter";
import { getAdapterMode } from "@/lib/server/env";
import { loadLiveDailyPrices } from "@/lib/live-data-adapter";

export async function GET(request: NextRequest) {
  const ticker = request.nextUrl.searchParams.get("ticker") ?? undefined;
  const mode = getAdapterMode();

  if (mode === "database") {
    try {
      const rows = await loadLiveDailyPrices(ticker);
      return NextResponse.json({ ticker: ticker ?? "ALL", mode, rows });
    } catch (error) {
      return NextResponse.json({ ticker: ticker ?? "ALL", mode, error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
    }
  }

  return NextResponse.json({ ticker: ticker ?? "ALL", mode, rows: loadDailyPrices(ticker) });
}
