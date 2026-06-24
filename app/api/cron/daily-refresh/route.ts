import { NextRequest, NextResponse } from 'next/server';
import { runDailyRefresh } from '../../../../lib/pipeline/pipeline-runner';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const auth = request.headers.get('authorization') ?? '';
  return auth === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized cron request' }, { status: 401 });
  }

  try {
    const result = await runDailyRefresh({
      market: 'TW',
      providerId: process.env.MARKET_DATA_PROVIDER ?? 'twse_openapi',
      mode: process.env.DATA_ADAPTER_MODE === 'database' ? 'database' : 'preview'
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Unknown daily refresh error',
        finishedAt: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
