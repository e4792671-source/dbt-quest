import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the SECRET key.
 *
 * Every table has RLS enabled with no public policies, so the browser cannot
 * reach the database at all — all reads and writes go through our own API
 * routes. That matters most for the token ledger: tokens are worth real money,
 * so the balance must not be editable from devtools the way localStorage is.
 */
export function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase is not configured — NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set.",
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type CommitmentRow = {
  id: string;
  owner_key: string;
  title: string;
  why: string | null;
  category: string | null;
  location: string | null;
  starts_at: string;
  ends_at: string | null;
  remind_24h: boolean;
  remind_morning: boolean;
  remind_1h: boolean;
  status: "upcoming" | "made_it" | "missed";
  created_at: string;
  updated_at: string;
};
