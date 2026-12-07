import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Cookie-free Supabase client for public read-only data.
 * Safe to use inside unstable_cache (no request-scoped APIs like cookies()).
 */
export function createPublicClient() {
  return createSupabaseClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
  );
}
