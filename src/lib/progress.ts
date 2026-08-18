// XP + level math. Pure functions, no state — safe on server or client.

export const XP_PER_CORRECT = 15;
/**
 * Correct only after a wrong guess. Partial credit, not a penalty: you still
 * gain, but full XP is reserved for actually knowing it — otherwise you could
 * guess wrong, read the revealed answer, retry, and farm full XP.
 */
export const XP_PER_CORRECT_RETRY = 5;
export const XP_PER_DIARY = 20;
/** Daily practice quest — a real-life rep, so it pays more than a question. */
export const XP_PER_QUEST = 25;
/** Logging something good or something that made you feel capable. */
export const XP_PER_POSITIVE = 8;
/** Spaced review of something you already learned. Renewable, so modest. */
export const XP_PER_REVIEW = 6;
/** Writing a full DEAR MAN script for a real conversation. */
export const XP_PER_DEARMAN = 30;

export const MAX_LEVEL = 50;

/**
 * Cumulative XP required to REACH a given level.
 * Quadratic curve, so levels get steadily much harder:
 *   Lv2 = 50    Lv3 = 200    Lv5 = 800
 *   Lv10 = 4,050    Lv20 = 18,050    Lv30 = 42,050
 * Questions alone can't carry you far — the daily loop (quest + diary +
 * positives ≈ 60–70 XP/day) is what actually moves the bar over time.
 */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return 50 * (level - 1) ** 2;
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && xpForLevel(level + 1) <= xp) level++;
  return level;
}

export type LevelProgress = {
  level: number;
  xpIntoLevel: number;
  xpForThisLevel: number;
  xpToNextLevel: number;
  pct: number;
  isMaxLevel: boolean;
};

export function levelProgress(xp: number): LevelProgress {
  const level = levelFromXp(xp);
  const floor = xpForLevel(level);
  const ceiling = xpForLevel(level + 1);
  const isMaxLevel = level >= MAX_LEVEL;

  if (isMaxLevel) {
    return {
      level,
      xpIntoLevel: 0,
      xpForThisLevel: 0,
      xpToNextLevel: 0,
      pct: 100,
      isMaxLevel: true,
    };
  }

  const xpIntoLevel = xp - floor;
  const xpForThisLevel = ceiling - floor;

  return {
    level,
    xpIntoLevel,
    xpForThisLevel,
    xpToNextLevel: ceiling - xp,
    pct: Math.min(100, (xpIntoLevel / xpForThisLevel) * 100),
    isMaxLevel: false,
  };
}

/** Rank title shown next to the handle. Cosmetic reward for the long climb. */
export function rankTitle(level: number): string {
  if (level >= 40) return "Skills Master";
  if (level >= 30) return "Wise Mind";
  if (level >= 22) return "Veteran";
  if (level >= 15) return "Practitioner";
  if (level >= 10) return "Steady Hand";
  if (level >= 6) return "Apprentice";
  if (level >= 3) return "Learner";
  return "Newcomer";
}

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function dayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function daysAgo(isoDate: string): number {
  const then = new Date(`${isoDate}T00:00:00`);
  const now = new Date(`${todayKey()}T00:00:00`);
  return Math.round((now.getTime() - then.getTime()) / 86_400_000);
}

/**
 * Streak = consecutive days with activity, counting back from today, with ONE
 * forgiven gap per streak.
 *
 * The grace day is deliberate. This audience is exactly the wrong audience for
 * loss-aversion mechanics — losing a month-long streak to one bad night is the
 * kind of punishment that makes people quit the tool they need. Missing a day
 * never subtracts XP and never wipes progress.
 */
export function streakFromDates(isoDates: string[]): {
  streak: number;
  usedGrace: boolean;
} {
  if (isoDates.length === 0) return { streak: 0, usedGrace: false };
  const days = new Set(isoDates);

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Anchor on today if logged, else yesterday, else the streak has ended.
  let cursor: Date;
  if (days.has(dayKey(today))) cursor = today;
  else if (days.has(dayKey(yesterday))) cursor = yesterday;
  else return { streak: 0, usedGrace: false };

  let streak = 0;
  let graceLeft = 1;
  let usedGrace = false;

  for (;;) {
    if (days.has(dayKey(cursor))) {
      streak++;
    } else if (graceLeft > 0) {
      // Only spend grace if the streak actually continues past the gap.
      const probe = new Date(cursor);
      probe.setDate(probe.getDate() - 1);
      if (!days.has(dayKey(probe))) break;
      graceLeft--;
      usedGrace = true;
    } else {
      break;
    }
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }

  return { streak, usedGrace };
}

/** Every date on which anything at all was done — drives the streak. */
export function activeDates(p: {
  diary: { date: string }[];
  questDays: string[];
  positives: { date: string }[];
}): string[] {
  return [
    ...p.diary.map((d) => d.date),
    ...p.questDays,
    ...p.positives.map((x) => x.date),
  ];
}
