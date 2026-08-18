import { supabaseAdmin, type CommitmentRow } from "@/lib/server/supabase";
import type { Commitment } from "@/lib/commitments";

export const dynamic = "force-dynamic";

export function toCommitment(r: CommitmentRow): Commitment {
  return {
    id: r.id,
    title: r.title,
    why: r.why,
    category: r.category,
    location: r.location,
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    remind24h: r.remind_24h,
    remindMorning: r.remind_morning,
    remind1h: r.remind_1h,
    status: r.status,
  };
}

function ownerKeyFrom(request: Request): string | null {
  const key = new URL(request.url).searchParams.get("owner");
  // Keys are generated client-side as random hex; reject anything else so a
  // malformed key can't be used to probe the table.
  if (!key || !/^[a-z0-9-]{8,64}$/i.test(key)) return null;
  return key;
}

export async function GET(request: Request) {
  const owner = ownerKeyFrom(request);
  if (!owner) return Response.json({ error: "bad owner key" }, { status: 400 });

  const { data, error } = await supabaseAdmin()
    .from("commitments")
    .select("*")
    .eq("owner_key", owner)
    .order("starts_at", { ascending: true });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ commitments: (data as CommitmentRow[]).map(toCommitment) });
}

export async function POST(request: Request) {
  const owner = ownerKeyFrom(request);
  if (!owner) return Response.json({ error: "bad owner key" }, { status: 400 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const startsAt = String(body.startsAt ?? "");
  if (!title) return Response.json({ error: "title is required" }, { status: 400 });
  if (Number.isNaN(Date.parse(startsAt))) {
    return Response.json({ error: "valid startsAt is required" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin()
    .from("commitments")
    .insert({
      owner_key: owner,
      title: title.slice(0, 200),
      why: body.why ? String(body.why).slice(0, 500) : null,
      category: body.category ? String(body.category).slice(0, 40) : "other",
      location: body.location ? String(body.location).slice(0, 200) : null,
      starts_at: new Date(startsAt).toISOString(),
      ends_at: body.endsAt && !Number.isNaN(Date.parse(String(body.endsAt)))
        ? new Date(String(body.endsAt)).toISOString()
        : null,
      remind_24h: body.remind24h !== false,
      remind_morning: body.remindMorning !== false,
      remind_1h: body.remind1h !== false,
    })
    .select("*")
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ commitment: toCommitment(data as CommitmentRow) });
}
