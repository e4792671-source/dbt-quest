// Commitment domain types and pure logic. No I/O — safe on client or server.

export type CommitmentStatus = "upcoming" | "made_it" | "missed";

export type Commitment = {
  id: string;
  title: string;
  why: string | null;
  category: string | null;
  location: string | null;
  startsAt: string; // ISO
  endsAt: string | null;
  remind24h: boolean;
  remindMorning: boolean;
  remind1h: boolean;
  status: CommitmentStatus;
};

export const CATEGORIES = [
  { id: "training", label: "Personal training", emoji: "🏋️" },
  { id: "tutoring", label: "Tutoring", emoji: "📖" },
  { id: "school", label: "School", emoji: "🎒" },
  { id: "work", label: "Work", emoji: "💼" },
  { id: "social", label: "Social", emoji: "👥" },
  { id: "appointment", label: "Appointment", emoji: "📅" },
  { id: "other", label: "Other", emoji: "📌" },
];

export function categoryOf(id: string | null) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

/** Default length when no end time is given, so overlap logic has something to work with. */
export const DEFAULT_DURATION_MIN = 60;

export function endOf(c: Commitment): Date {
  if (c.endsAt) return new Date(c.endsAt);
  return new Date(new Date(c.startsAt).getTime() + DEFAULT_DURATION_MIN * 60_000);
}

/**
 * Pairs of commitments whose times overlap.
 *
 * This is the "doesn't see overlapping commitments until it's too late"
 * problem from the brief — the whole point is that the clash surfaces when the
 * second thing is added, not on the day.
 */
export function findConflicts(list: Commitment[]): [Commitment, Commitment][] {
  const active = list
    .filter((c) => c.status !== "missed")
    .slice()
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

  const clashes: [Commitment, Commitment][] = [];
  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i];
      const b = active[j];
      const aStart = new Date(a.startsAt).getTime();
      const bStart = new Date(b.startsAt).getTime();
      // Sorted by start, so b never starts before a.
      if (bStart >= endOf(a).getTime()) break; // no later b can overlap a either
      if (bStart < endOf(a).getTime() && aStart < endOf(b).getTime()) {
        clashes.push([a, b]);
      }
    }
  }
  return clashes;
}

/** Ids involved in any clash — used to flag rows in the list. */
export function conflictedIds(list: Commitment[]): Set<string> {
  const ids = new Set<string>();
  for (const [a, b] of findConflicts(list)) {
    ids.add(a.id);
    ids.add(b.id);
  }
  return ids;
}

export function isPast(c: Commitment, now = new Date()): boolean {
  return endOf(c).getTime() < now.getTime();
}

/** Past commitments still marked upcoming — she hasn't said whether she made it. */
export function needsOutcome(list: Commitment[], now = new Date()): Commitment[] {
  return list
    .filter((c) => c.status === "upcoming" && isPast(c, now))
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
}

export function upcoming(list: Commitment[], days = 7, now = new Date()): Commitment[] {
  const horizon = now.getTime() + days * 86_400_000;
  return list
    .filter((c) => !isPast(c, now) && new Date(c.startsAt).getTime() <= horizon)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

/** "in 3 hours", "tomorrow", "in 2 days" — friendlier than a raw timestamp. */
export function relativeTime(iso: string, now = new Date()): string {
  const diff = new Date(iso).getTime() - now.getTime();
  const mins = Math.round(diff / 60_000);
  if (mins < 0) {
    const past = Math.abs(mins);
    if (past < 60) return `${past}m ago`;
    if (past < 1440) return `${Math.round(past / 60)}h ago`;
    return `${Math.round(past / 1440)}d ago`;
  }
  if (mins < 60) return `in ${mins}m`;
  if (mins < 1440) return `in ${Math.round(mins / 60)}h`;
  const days = Math.round(mins / 1440);
  return days === 1 ? "tomorrow" : `in ${days} days`;
}

export function formatWhen(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Tokens are worth real money — see the brief. */
export const TOKENS_PER_COMMITMENT = 5;
export const TOKENS_PER_REPAIR = 10;
export const TOKEN_VALUE_USD = 0.25;

export function tokensToUsd(tokens: number): string {
  return `$${(tokens * TOKEN_VALUE_USD).toFixed(2)}`;
}
