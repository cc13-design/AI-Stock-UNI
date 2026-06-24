import { NextResponse } from 'next/server';
import sample from '../../../../outputs/sample_freshness_payload.json' assert { type: 'json' };

export const dynamic = 'force-dynamic';

export async function GET() {
  // Phase 11 default response for mock/preview mode.
  // In database mode, replace this with SELECT * FROM data_freshness.
  return NextResponse.json({
    ...sample,
    servedAt: new Date().toISOString(),
    adapterMode: process.env.DATA_ADAPTER_MODE ?? 'preview'
  });
}
