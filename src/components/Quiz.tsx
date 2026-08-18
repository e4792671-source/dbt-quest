"use client";

import { useState } from "react";
import type { Question } from "@/lib/curriculum";
import { useProfile } from "@/lib/useProfile";
import { XP_PER_CORRECT, XP_PER_CORRECT_RETRY } from "@/lib/progress";

type Props = {
  questions: Question[];
  accent: string;
};

export default function Quiz({ questions, accent }: Props) {
  const { profile, ready, awardForQuestion } = useProfile();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [gained, setGained] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  /** Has the current question been missed at least once? */
  const [missed, setMissed] = useState(false);

  if (!ready) {
    return (
      <div className="panel w-full max-w-xl p-8 text-center text-[var(--ink-dim)]">
        Loading…
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="panel w-full max-w-xl p-8 text-center text-[var(--ink-dim)]">
        No practice questions written for this chapter yet.
      </div>
    );
  }

  // Must come before reading questions[index] — once index passes the end,
  // questions[index] is undefined.
  if (index >= questions.length) {
    return (
      <div className="panel w-full max-w-xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-heading text-xl font-bold mb-2">
          Chapter practice done
        </h3>
        <p className="text-[var(--ink-dim)]">
          {sessionXp > 0
            ? `You earned ${sessionXp} XP this session.`
            : "You'd already earned the XP for these — no new XP, but the reps still count."}
        </p>
      </div>
    );
  }

  const q = questions[index];
  const answeredBefore = profile.answered.includes(q.id);
  const isCorrect = picked !== null && picked === q.answer;
  const isLast = index === questions.length - 1;

  function choose(i: number) {
    if (picked !== null) return; // lock in the choice until retry/next
    setPicked(i);
    if (i === q.answer) {
      const granted = awardForQuestion(q.id, !missed);
      setGained(granted);
      setSessionXp((x) => x + granted);
    } else {
      setMissed(true);
      setGained(0);
    }
  }

  function retry() {
    setPicked(null);
    setGained(0);
  }

  function next() {
    setIndex((i) => i + 1);
    setPicked(null);
    setGained(0);
    setMissed(false);
  }

  return (
    <div className="panel w-full max-w-xl p-6">
      {/* progress through the chapter */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <span className="text-[var(--ink-dim)]">
          Question {index + 1} of {questions.length}
        </span>
        <span className="font-heading text-[var(--xp-gold)]">
          {answeredBefore
            ? "✓ already earned"
            : missed
              ? `+${XP_PER_CORRECT_RETRY} XP on retry`
              : `+${XP_PER_CORRECT} XP`}
        </span>
      </div>

      <h3 className="font-heading text-lg font-bold mb-4">{q.prompt}</h3>

      <div className="flex flex-col gap-2">
        {q.options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === q.answer;
          const revealed = picked !== null;

          let style = "";
          if (revealed && isAnswer) {
            style = "border-[var(--interpersonal-green)] bg-[rgba(126,224,139,0.12)]";
          } else if (revealed && isPicked && !isAnswer) {
            style = "border-[var(--crisis-red)] bg-[rgba(255,107,129,0.12)]";
          }

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={revealed}
              className={`btn-game p-4 text-left text-base disabled:cursor-default ${style}`}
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

      {/* feedback — teaches on both right and wrong, never scolds */}
      {picked !== null && (
        <div className="mt-4">
          <div
            className="rounded-2xl p-4 border"
            style={{
              borderColor: isCorrect ? "var(--interpersonal-green)" : "var(--border)",
              background: "rgba(0,0,0,0.2)",
            }}
          >
            <div className="font-heading font-bold mb-1">
              {isCorrect ? (
                <span style={{ color: "var(--interpersonal-green)" }}>
                  Correct
                  {gained > 0
                    ? ` · +${gained} XP${missed ? " (retry credit)" : ""}`
                    : " · already earned"}
                </span>
              ) : (
                <span style={{ color: accent }}>Not quite — here&apos;s the idea</span>
              )}
            </div>
            <p className="text-[var(--ink-dim)]">{q.why}</p>
          </div>

          <div className="mt-4 flex gap-3">
            {!isCorrect && (
              <button onClick={retry} className="btn-game font-heading px-5 py-3">
                Try again
              </button>
            )}
            <button
              onClick={next}
              className={`${isCorrect ? "btn-primary" : "btn-game"} font-heading px-5 py-3`}
            >
              {isLast ? "Finish" : "Next question"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
