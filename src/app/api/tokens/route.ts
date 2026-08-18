import { supabaseAdmin } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

type LedgerRow = {
  id: string;
  delta: number;
  reason: string;
  created_at: string;
};

function ownerKeyFrom(request: Request): string | null {
  const key = new URL(request.url).searchParams.get("owner");
  if (!key || !/^[a-z0-9-]{8,64}$/i.test(key)) return null;
  return key;
}

/**
 * The token balance is derived by summing the ledger server-side — it is never
 * a number the client sends us. Tokens are worth real money, so a balance the
 * browser could set would be a balance anyone could set.
 */
export async function GET(request: Request) {
  const owner = ownerKeyFrom(request);
  if (!owner) return Response.json({ error: "bad owner key" }, { status: 400 });

  const { data, error } = await supabaseAdmin()
    .from("token_ledger")
    .select("id, delta, reason, created_at")
    .eq("owner_key", owner)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) return Response.json({ error: error.message }, { status: 500 });

  const rows = (data ?? []) as LedgerRow[];
  const balance = rows.reduce((n, r) => n + r.delta, 0);

  return Response.json({ balance, entries: rows });
}
