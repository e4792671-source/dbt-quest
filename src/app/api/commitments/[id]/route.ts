import { supabaseAdmin, type CommitmentRow } from "@/lib/server/supabase";
import { TOKENS_PER_COMMITMENT } from "@/lib/commitments";
import { toCommitment } from "../route";

export const dynamic = "force-dynamic";

function ownerKeyFrom(request: Request): string | null {
  const key = new URL(request.url).searchParams.get("owner");
  if (!key || !/^[a-z0-9-]{8,64}$/i.test(key)) return null;
  return key;
}

/** Mark a commitment made / missed, or edit it. */
export async function PATCH(
  request: Request,
  ctx: RouteContext<"/api/commitments/[id]">,
) {
  const owner = ownerKeyFrom(request);
  if (!owner) return Response.json({ error: "bad owner key" }, { status: 400 });
  const { id } = await ctx.params;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }

  const db = supabaseAdmin();

  // Read first so we can't double-award tokens for the same commitment.
  const { data: existing, error: readErr } = await db
    .from("commitments")
    .select("*")
    .eq("id", id)
    .eq("owner_key", owner)
    .single();

  if (readErr || !existing) {
    return Response.json({ error: "not found" }, { status: 404 });
  }

  const prev = existing as CommitmentRow;
  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };

  if (typeof body.status === "string") {
    if (!["upcoming", "made_it", "missed"].includes(body.status)) {
      return Response.json({ error: "bad status" }, { status: 400 });
    }
    patch.status = body.status;
  }
  if (typeof body.title === "string" && body.title.trim()) {
    patch.title = body.title.trim().slice(0, 200);
  }
  if (typeof body.why === "string") patch.why = body.why.slice(0, 500);
  if (typeof body.startsAt === "string" && !Number.isNaN(Date.parse(body.startsAt))) {
    patch.starts_at = new Date(body.startsAt).toISOString();
  }

  const { data, error } = await db
    .from("commitments")
    .update(patch)
    .eq("id", id)
    .eq("owner_key", owner)
    .select("*")
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });

  // Award tokens on the transition into made_it, once.
  let awarded = 0;
  if (patch.status === "made_it" && prev.status !== "made_it") {
    const { error: tErr } = await db.from("token_ledger").insert({
      owner_key: owner,
      delta: TOKENS_PER_COMMITMENT,
      reason: `Made it: ${prev.title}`,
      commitment_id: id,
    });
    if (!tErr) awarded = TOKENS_PER_COMMITMENT;
  }

  return Response.json({
    commitment: toCommitment(data as CommitmentRow),
    tokensAwarded: awarded,
  });
}

export async function DELETE(
  request: Request,
  ctx: RouteContext<"/api/commitments/[id]">,
) {
  const owner = ownerKeyFrom(request);
  if (!owner) return Response.json({ error: "bad owner key" }, { status: 400 });
  const { id } = await ctx.params;

  const { error } = await supabaseAdmin()
    .from("commitments")
    .delete()
    .eq("id", id)
    .eq("owner_key", owner);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
