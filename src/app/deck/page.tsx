"use client";

import Link from "next/link";
import { MODULES, CAPSTONE } from "@/lib/curriculum";
import { useProfile } from "@/lib/useProfile";

/**
 * Coping Deck — every question you've answered correctly becomes a card you
 * can pull up later. The collectible mechanic and the clinical tool are the
 * same object on purpose.
 */
export default function DeckPage() {
  const { profile, ready } = useProfile();

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  const earned = new Set(profile.answered);
  const cards = [...MODULES, CAPSTONE].flatMap((m) =>
    m.chapters.flatMap((c) =>
      c.questions
        .filter((q) => earned.has(q.id))
        .map((q) => ({
          id: q.id,
          moduleTitle: m.title,
          color: m.color,
          chapterTitle: c.title,
          takeaway: q.why,
        })),
    ),
  );

  const totalCards = [...MODULES, CAPSTONE].reduce(
    (n, m) => n + m.chapters.reduce((k, c) => k + c.questions.length, 0),
    0,
  );

  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--xp-gold)]">
          Coping Deck
        </h1>
        <p className="mt-2 text-[var(--ink-dim)] max-w-md">
          Cards you&apos;ve earned by practising. Come back here when you need a
          reminder in the moment.
        </p>
        <p className="mt-1 font-heading text-sm text-[var(--ink-dim)]">
          {cards.length} / {totalCards} collected
        </p>
      </div>

      {cards.length === 0 ? (
        <div className="panel w-full max-w-md p-8 text-center">
          <div className="text-4xl mb-3">🃏</div>
          <p className="text-[var(--ink-dim)]">
            Your deck is empty. Answer practice questions in any skill tree to
            start earning cards.
          </p>
          <Link
            href="/skills/distress-tolerance"
            className="btn-primary font-heading inline-block mt-5 px-6 py-3"
          >
            Start practising
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-xl grid gap-3 sm:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.id}
              className="panel p-5 border-l-4"
              style={{ borderLeftColor: c.color }}
            >
              <div
                className="font-heading text-xs uppercase tracking-wide"
                style={{ color: c.color }}
              >
                {c.moduleTitle}
              </div>
              <div className="text-xs text-[var(--ink-dim)] mt-0.5">
                {c.chapterTitle}
              </div>
              <p className="mt-3 text-sm">{c.takeaway}</p>
            </div>
          ))}
        </div>
      )}

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}
