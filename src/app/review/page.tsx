"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProfile } from "@/lib/useProfile";
import { dueForReview, REVIEW_SESSION_SIZE, REVIEW_AFTER_DAYS } from "@/lib/review";
import { XP_PER_REVIEW } from "@/lib/progress";

export default function ReviewPage() {
  const { profile, ready, recordReview } = useProfile();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [sessionXp, setSessionXp] = useState(0);

  // Frozen at mount so answering doesn't reshuffle the queue mid-session.
  const session = useMemo(
    () =>
      ready
        ? dueForReview(profile.answered, profile.reviewed).slice(0, REVIEW_SESSION_SIZE)
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready],
  );

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  if (session.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-5 px-4 py-10 text-center">
        <div className="text-5xl">✅</div>
        <h1 className="font-heading text-2xl font-bold">Nothing due yet</h1>
        <p className="text-[var(--ink-dim)] max-w-sm">
          Things you learn come back for review after {REVIEW_AFTER_DAYS} days.
          Spacing it out is what makes it stick — and it keeps earning you XP
          long after you first learned it.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/" className="btn-primary font-heading px-6 py-3">
            Back to Quest
          </Link>
        </div>
      </main>
    );
  }

  if (index >= session.length) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-5 px-4 py-10 text-center">
        <div className="text-5xl">🧠</div>
        <h1 className="font-heading text-2xl font-bold">Review done</h1>
        <p className="text-[var(--ink-dim)]">
          {sessionXp > 0 ? `+${sessionXp} XP from this session.` : "Nothing new this time — the reps still count."}
        </p>
        <Link href="/" className="btn-primary font-heading px-6 py-3">
          Back to Quest
        </Link>
      </main>
    );
  }

  const item = session[index];
  const q = item.question;
  const revealed = picked !== null;
  const isCorrect = picked === q.answer;

  function choose(i: number) {
    if (revealed) return;
    setPicked(i);
    const gained = recordReview(q.id, i === q.answer);
    setSessionXp((x) => x + gained);
  }

  return (
    <main className="flex-1 flex flex-col items-center gap-5 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-2xl font-extrabold text-[var(--xp-gold)]">
          Review
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-dim)]">
          {index + 1} of {session.length} · +{XP_PER_REVIEW} XP each
        </p>
      </div>

      <div className="panel w-full max-w-xl p-6">
        <div className="flex items-center justify-between mb-4 text-sm">
          <span style={{ color: item.color }} className="font-heading">
            {item.moduleTitle}
          </span>
          <span className="text-[var(--ink-dim)]">
            last seen {item.lastSeenDaysAgo}d ago
          </span>
        </div>

        <h2 className="font-heading text-lg font-bold mb-4">{q.prompt}</h2>

        <div className="flex flex-col gap-2">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.answer;
            let style = "";
            if (revealed && isAnswer) {
              style = "border-[var(--interpersonal-green)] bg-[rgba(126,224,139,0.12)]";
            } else if (revealed && i === picked && !isAnswer) {
              style = "border-[var(--crisis-red)] bg-[rgba(255,107,129,0.12)]";
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={revealed}
                className={`btn-game p-4 text-left disabled:cursor-default ${style}`}
              >
                <span className="font-heading text-sm text-[var(--ink-dim)] mr-2">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {revealed && isAnswer && <span className="ml-2">✓</span>}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="mt-4">
            <div className="rounded-2xl p-4 border border-[var(--border)] bg-black/20">
              <div className="font-heading font-bold mb-1">
                {isCorrect ? (
                  <span style={{ color: "var(--interpersonal-green)" }}>
                    Still got it · +{XP_PER_REVIEW} XP
                  </span>
                ) : (
                  <span style={{ color: item.color }}>
                    Worth another look — no XP lost
                  </span>
                )}
              </div>
              <p className="text-[var(--ink-dim)]">{q.why}</p>
            </div>
            <button
              onClick={() => {
                setIndex((i) => i + 1);
                setPicked(null);
              }}
              className="btn-primary font-heading w-full mt-4 py-3"
            >
              {index === session.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        )}
      </div>

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}
