import { createSupabaseServiceClient } from "@/lib/server/supabase";

export async function fetchDataFreshness() {
  const supabase = createSupabaseServiceClient();

  const [market, price, jobs] = await Promise.all([
    supabase.from("market_snapshots").select("as_of,market").order("as_of", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("prices_daily").select("date,ticker").order("date", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("data_jobs").select("job_name,status,started_at,finished_at,message").order("started_at", { ascending: false }).limit(5)
  ]);

  if (market.error) throw market.error;
  if (price.error) throw price.error;
  if (jobs.error) throw jobs.error;

  return {
    latestMarketSnapshot: market.data,
    latestPriceDate: price.data,
    recentJobs: jobs.data ?? []
  };
}
