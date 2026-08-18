"use client";

import { useState } from "react";
import type { Question } from "@/lib/curriculum";
import type { Lesson } from "@/lib/lessons";
import { useProfile } from "@/lib/useProfile";
import Quiz from "./Quiz";

/**
 * Lesson first, practice second. You should be able to read the lesson in
 * under a minute and then answer the questions from understanding rather
 * than guessing.
 */
export default function ChapterContent({
  lesson,
  questions,
  accent,
}: {
  lesson: Lesson | undefined;
  questions: Question[];
  accent: string;
}) {
  const [practising, setPractising] = useState(false);
  const { profile, ready } = useProfile();

  if (practising || !lesson) {
    return <Quiz questions={questions} accent={accent} />;
  }

  const done = ready
    ? questions.filter((q) => profile.answered.includes(q.id)).length
    : 0;
  const allDone = questions.length > 0 && done === questions.length;

  return (
    <div className="w-full max-w-xl flex flex-col gap-4">
      {/* hook */}
      <div
        className="panel p-6 border-l-4"
        style={{ borderLeftColor: accent }}
      >
        <p className="font-heading text-xl leading-snug" style={{ color: accent }}>
          {lesson.hook}
        </p>
      </div>

      {/* the actual information */}
      <div className="panel p-6">
        <div className="flex flex-col gap-4">
          {lesson.body.map((para, i) => (
            <p key={i} className="text-[17px] leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* named tools */}
      <div className="panel p-6">
        <h2 className="font-heading text-lg font-bold mb-4">
          What this chapter gives you
        </h2>
        <div className="flex flex-col gap-3">
          {lesson.keyPoints.map((kp) => (
            <div
              key={kp.name}
              className="rounded-2xl bg-black/25 border border-white/5 p-4"
            >
              <div
                className="font-heading font-bold text-sm mb-1"
                style={{ color: accent }}
              >
                {kp.name}
              </div>
              <p className="text-[15px] text-[var(--ink-dim)] leading-relaxed">
                {kp.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* one real-world rep */}
      <div className="panel p-6">
        <div className="font-heading text-sm text-[var(--xp-gold)] mb-2">
          Try this
        </div>
        <p className="text-[17px] leading-relaxed">{lesson.tryThis}</p>
      </div>

      {/* into the quiz */}
      <button
        onClick={() => setPractising(true)}
        className="btn-primary font-heading py-4 text-center text-base"
      >
        {allDone
          ? "Practise again →"
          : done > 0
            ? `Continue practice (${done}/${questions.length}) →`
            : `Start practice · ${questions.length} question${questions.length === 1 ? "" : "s"} →`}
      </button>
      <p className="text-center text-sm text-[var(--ink-dim)] -mt-1">
        {allDone
          ? "You've earned the XP here — replaying is free practice."
          : "15 XP per question you get right first try."}
      </p>
    </div>
  );
}
