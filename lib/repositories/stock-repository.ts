import { createSupabaseServiceClient } from "@/lib/server/supabase";

export async function fetchStocksFromDatabase(market = "TW") {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("stocks")
    .select("ticker,name,market,sector,primary_element,secondary_element,is_active")
    .eq("market", market)
    .eq("is_active", true)
    .order("ticker");

  if (error) throw error;
  return data ?? [];
}

export async function fetchDailyPricesFromDatabase(ticker?: string) {
  const supabase = createSupabaseServiceClient();
  let query = supabase
    .from("prices_daily")
    .select("date,ticker,open,high,low,close,volume,turnover")
    .order("date", { ascending: false })
    .limit(500);

  if (ticker) query = query.eq("ticker", ticker);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}
