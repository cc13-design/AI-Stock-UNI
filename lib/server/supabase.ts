import { createClient } from "@supabase/supabase-js";
import { getOptionalEnv, getRequiredEnv } from "./env";

export function createSupabaseServiceClient() {
  const url = getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL");
  const key = getRequiredEnv("SUPABASE_SERVICE_ROLE_KEY");
  const schema = getOptionalEnv("DATABASE_SCHEMA", "public");

  return createClient(url, key, {
    db: { schema },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
