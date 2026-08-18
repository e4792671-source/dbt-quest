// Spaced review.
//
// Two problems this solves at once:
//   1. Retention. You answered a question once and never saw it again, which
//      is close to the worst possible way to remember anything.
//   2. The level ceiling. XP used to be finite — 29 questions and you're done
//      at about Lv 3. Review makes progression renewable without needing an
//      endless content treadmill.

import { MODULES, CAPSTONE, type Question } from "./curriculum";
import { daysAgo } from "./progress";

/** Days after learning before something is worth seeing again. */
export const REVIEW_AFTER_DAYS = 3;

export type ReviewItem = {
  question: Question;
  moduleId: string;
  moduleTitle: string;
  color: string;
  lastSeenDaysAgo: number;
};

/**
 * Everything learned at least REVIEW_AFTER_DAYS ago, oldest first.
 * Only questions already answered correctly are eligible — review is for
 * consolidating, not for meeting material cold.
 */
export function dueForReview(
  answered: string[],
  reviewed: Record<string, string>,
): ReviewItem[] {
  const answeredSet = new Set(answered);
  const items: ReviewItem[] = [];

  for (const mod of [...MODULES, CAPSTONE]) {
    for (const chapter of mod.chapters) {
      for (const question of chapter.questions) {
        if (!answeredSet.has(question.id)) continue;
        const last = reviewed[question.id];
        // No stamp means it predates review tracking — treat it as due.
        const age = last ? daysAgo(last) : REVIEW_AFTER_DAYS;
        if (age < REVIEW_AFTER_DAYS) continue;
        items.push({
          question,
          moduleId: mod.id,
          moduleTitle: mod.title,
          color: mod.color,
          lastSeenDaysAgo: age,
        });
      }
    }
  }

  return items.sort((a, b) => b.lastSeenDaysAgo - a.lastSeenDaysAgo);
}

/** Keep a session short enough to actually finish. */
export const REVIEW_SESSION_SIZE = 5;
