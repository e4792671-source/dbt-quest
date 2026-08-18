import { supabaseAdmin, type CommitmentRow } from "@/lib/server/supabase";
import { categoryOf, DEFAULT_DURATION_MIN } from "@/lib/commitments";

export const dynamic = "force-dynamic";

/**
 * iCalendar feed — this is how reminders actually reach the phone.
 *
 * Web push on iOS needs 16.4+, the PWA installed to the home screen, and
 * permission granted, and still isn't guaranteed to deliver. A subscribed
 * calendar is handled by iOS itself: alarms fire natively, offline, with no
 * permission prompt and no service worker. Subscribe once, works forever.
 *
 * VALARM triggers mirror the brief's three reminders: 24h before, the morning
 * of, and 1h before.
 */

function icsEscape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function stamp(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** RFC 5545 says lines shouldn't exceed 75 octets; long ones are folded. */
function fold(line: string): string {
  if (line.length <= 73) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 73));
  rest = rest.slice(73);
  while (rest.length > 72) {
    parts.push(" " + rest.slice(0, 72));
    rest = rest.slice(72);
  }
  if (rest.length) parts.push(" " + rest);
  return parts.join("\r\n");
}

/** Minutes before start for each enabled reminder on this commitment. */
function alarmOffsets(row: CommitmentRow): { minutes: number; label: string }[] {
  const out: { minutes: number; label: string }[] = [];
  if (row.remind_24h) out.push({ minutes: 24 * 60, label: "Tomorrow" });
  if (row.remind_1h) out.push({ minutes: 60, label: "In 1 hour" });

  if (row.remind_morning) {
    // 8am local-ish on the day of. Computed from the event's own date in UTC,
    // which is close enough for a nudge and avoids shipping a tz database.
    const start = new Date(row.starts_at);
    const morning = new Date(start);
    morning.setUTCHours(8, 0, 0, 0);
    const mins = Math.round((start.getTime() - morning.getTime()) / 60_000);
    // Only useful if the event is actually later than 8am and not already
    // covered by the 1h alarm.
    if (mins > 75) out.push({ minutes: mins, label: "Today" });
  }
  return out;
}

export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/calendar/[key]">,
) {
  const { key } = await ctx.params;
  if (!/^[a-z0-9-]{8,64}$/i.test(key)) {
    return new Response("not found", { status: 404 });
  }

  const { data, error } = await supabaseAdmin()
    .from("commitments")
    .select("*")
    .eq("owner_key", key)
    .neq("status", "missed")
    .order("starts_at", { ascending: true });

  if (error) return new Response("error", { status: 500 });

  const rows = (data ?? []) as CommitmentRow[];
  const now = new Date();

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//DBT Quest//Commitments//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:DBT Quest",
    // Ask subscribers to re-poll roughly every 30 minutes.
    "X-PUBLISHED-TTL:PT30M",
    "REFRESH-INTERVAL;VALUE=DURATION:PT30M",
  ];

  for (const row of rows) {
    const start = new Date(row.starts_at);
    const end = row.ends_at
      ? new Date(row.ends_at)
      : new Date(start.getTime() + DEFAULT_DURATION_MIN * 60_000);
    const cat = categoryOf(row.category);

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${row.id}@dbt-quest`);
    lines.push(`DTSTAMP:${stamp(now)}`);
    lines.push(`DTSTART:${stamp(start)}`);
    lines.push(`DTEND:${stamp(end)}`);
    lines.push(fold(`SUMMARY:${icsEscape(`${cat.emoji} ${row.title}`)}`));
    if (row.location) lines.push(fold(`LOCATION:${icsEscape(row.location)}`));
    if (row.why) {
      lines.push(fold(`DESCRIPTION:${icsEscape(`Why it matters: ${row.why}`)}`));
    }

    for (const alarm of alarmOffsets(row)) {
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push(fold(`DESCRIPTION:${icsEscape(`${alarm.label}: ${row.title}`)}`));
      lines.push(`TRIGGER:-PT${alarm.minutes}M`);
      lines.push("END:VALARM");
    }

    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "Content-Disposition": 'inline; filename="dbt-quest.ics"',
    },
  });
}
