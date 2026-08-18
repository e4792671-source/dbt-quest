// Achievements. Deliberately reward *showing up* and *doing things in real
// life* rather than raw score — and nothing here is ever lost once earned.

import type { Profile } from "./useProfile";
import { activeDates, levelFromXp, streakFromDates } from "./progress";
import { allQuestionIds } from "./curriculum";

export type Badge = {
  id: string;
  emoji: string;
  name: string;
  hint: string;
  earned: (p: Profile) => boolean;
};

export const BADGES: Badge[] = [
  {
    id: "first-steps",
    emoji: "🌱",
    name: "First Steps",
    hint: "Answer your first practice question",
    earned: (p) => p.answered.length >= 1,
  },
  {
    id: "named-it",
    emoji: "🪪",
    name: "Named It",
    hint: "Choose a handle",
    earned: (p) => p.handle.trim().length > 0,
  },
  {
    id: "first-quest",
    emoji: "🎯",
    name: "Out In The World",
    hint: "Complete your first daily practice quest",
    earned: (p) => p.questDays.length >= 1,
  },
  {
    id: "week-streak",
    emoji: "🔥",
    name: "Seven Days",
    hint: "Reach a 7-day streak",
    earned: (p) => streakFromDates(activeDates(p)).streak >= 7,
  },
  {
    id: "month-streak",
    emoji: "🗓️",
    name: "Thirty Days",
    hint: "Reach a 30-day streak",
    earned: (p) => streakFromDates(activeDates(p)).streak >= 30,
  },
  {
    id: "ten-quests",
    emoji: "🏹",
    name: "Ten Reps",
    hint: "Complete 10 daily quests",
    earned: (p) => p.questDays.length >= 10,
  },
  {
    id: "first-dearman",
    emoji: "💬",
    name: "Said The Thing",
    hint: "Write your first DEAR MAN script",
    earned: (p) => p.dearMan.length >= 1,
  },
  {
    id: "ten-positives",
    emoji: "☀️",
    name: "Stacking Good",
    hint: "Log 10 positives or mastery moments",
    earned: (p) => p.positives.length >= 10,
  },
  {
    id: "mastery-five",
    emoji: "🛠️",
    name: "Capable",
    hint: "Log 5 things that made you feel capable",
    earned: (p) => p.positives.filter((x) => x.kind === "mastery").length >= 5,
  },
  {
    id: "diary-seven",
    emoji: "📔",
    name: "Keeping Track",
    hint: "Fill in 7 diary cards",
    earned: (p) => p.diary.length >= 7,
  },
  {
    id: "half-questions",
    emoji: "📚",
    name: "Halfway",
    hint: "Answer half of all practice questions",
    earned: (p) => p.answered.length >= Math.ceil(allQuestionIds().length / 2),
  },
  {
    id: "all-questions",
    emoji: "🧠",
    name: "Full Sweep",
    hint: "Answer every practice question correctly",
    earned: (p) => p.answered.length >= allQuestionIds().length,
  },
  {
    id: "level-five",
    emoji: "⭐",
    name: "Level 5",
    hint: "Reach level 5",
    earned: (p) => levelFromXp(p.xp) >= 5,
  },
  {
    id: "level-ten",
    emoji: "🌟",
    name: "Level 10",
    hint: "Reach level 10",
    earned: (p) => levelFromXp(p.xp) >= 10,
  },
  {
    id: "values-set",
    emoji: "🧭",
    name: "Pointed Somewhere",
    hint: "Write down what you're building toward",
    earned: (p) => p.values.trim().length > 0,
  },
];

/** Ids of every badge currently satisfied by this profile. */
export function earnedBadgeIds(p: Profile): string[] {
  return BADGES.filter((b) => b.earned(p)).map((b) => b.id);
}
