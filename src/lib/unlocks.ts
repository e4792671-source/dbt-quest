// Gating rules. Modules unlock by PRACTICE (questions answered correctly),
// not by reading and not by level — levels are the long-haul prestige track,
// so gating content behind them would lock the app for weeks.

export const UNLOCK_AT_ANSWERED: Record<string, number> = {
  "distress-tolerance": 0,
  mindfulness: 0,
  "emotion-regulation": 6,
  "interpersonal-effectiveness": 12,
  capstone: 20,
};

export function unlockThreshold(moduleId: string): number {
  return UNLOCK_AT_ANSWERED[moduleId] ?? 0;
}

export function isUnlocked(moduleId: string, answeredCount: number): boolean {
  return answeredCount >= unlockThreshold(moduleId);
}

export function answersToUnlock(
  moduleId: string,
  answeredCount: number,
): number {
  return Math.max(0, unlockThreshold(moduleId) - answeredCount);
}
