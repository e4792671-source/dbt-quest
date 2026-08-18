// XP + level math. Pure functions, no state — safe on server or client.

export const XP_PER_CORRECT = 15;
/**
 * Correct only after a wrong guess. Partial credit, not a penalty: you still
 * gain, but full XP is reserved for actually knowing it — otherwise you could
 * guess wrong, read the revealed answer, retry, and farm full XP.
 */
export const XP_PER_CORRECT_RETRY = 5;
export const XP_PER_DIARY = 20;
export const MAX_LEVEL = 50;

/**
 * Cumulative XP required to REACH a given level.
 * Quadratic curve, so levels get steadily much harder:
 *   Lv2 = 50    Lv3 = 200    Lv5 = 800
 *   Lv10 = 4,050    Lv20 = 18,050    Lv30 = 42,050
 * At 15 XP per correct answer that's ~4 correct answers for Lv2
 * but ~270 for Lv10 — climbing is meant to be a long haul.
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

/**
 * Streak = consecutive days with a diary entry, counting back from today.
 * Yesterday still counts as "alive" so the streak doesn't die mid-day.
 * Missing days never subtract XP — progress is only ever added.
 */
export function streakFromDates(isoDates: string[]): number {
  if (isoDates.length === 0) return 0;
  const days = new Set(isoDates);

  const today = new Date();
  const key = (d: Date) => d.toISOString().slice(0, 10);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Anchor on today if logged, else yesterday, else the streak is broken.
  let cursor: Date;
  if (days.has(key(today))) cursor = today;
  else if (days.has(key(yesterday))) cursor = yesterday;
  else return 0;

  let streak = 0;
  while (days.has(key(cursor))) {
    streak++;
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}
