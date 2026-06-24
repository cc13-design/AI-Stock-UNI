import { NextResponse } from 'next/server';
import { runDailyRefresh } from '../../../../lib/pipeline/pipeline-runner';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const result = await runDailyRefresh({
    market: 'TW',
    providerId: 'csv_fallback',
    mode: 'preview',
    tradeDate: '2026-06-23'
  });

  return NextResponse.json(result);
}
