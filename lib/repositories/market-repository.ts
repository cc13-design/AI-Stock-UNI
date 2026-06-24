import { createSupabaseServiceClient } from "@/lib/server/supabase";

export async function fetchLatestMarketSnapshot(market = "TW") {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("market_snapshots")
    .select("*")
    .eq("market", market)
    .order("as_of", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function upsertMarketRefreshJob(payload: {
  jobName: string;
  status: "started" | "success" | "failed";
  message?: string;
  startedAt?: string;
  finishedAt?: string;
}) {
  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("data_jobs").insert({
    job_name: payload.jobName,
    status: payload.status,
    message: payload.message ?? null,
    started_at: payload.startedAt ?? new Date().toISOString(),
    finished_at: payload.finishedAt ?? null
  });
  if (error) throw error;
}
