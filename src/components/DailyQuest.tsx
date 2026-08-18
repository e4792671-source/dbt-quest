"use client";

import { useState } from "react";
import { questForDate } from "@/lib/quests";
import { useProfile } from "@/lib/useProfile";
import { XP_PER_QUEST, todayKey } from "@/lib/progress";
import { MODULES } from "@/lib/curriculum";

/**
 * One small real-life rep per day. This is the habit engine — the thing that
 * makes the app part of an ordinary day rather than something you open only
 * when things are bad.
 */
export default function DailyQuest() {
  const { profile, ready, completeQuest } = useProfile();
  const [justDone, setJustDone] = useState(false);

  const today = todayKey();
  const quest = questForDate(today);
  const done = ready && profile.questDays.includes(today);
  const color =
    MODULES.find((m) => m.id === quest.module)?.color ?? "var(--xp-gold)";
  const moduleTitle = MODULES.find((m) => m.id === quest.module)?.title ?? "";

  return (
    <div
      className="panel w-full max-w-md p-5 border-l-4"
      style={{ borderLeftColor: color }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-heading text-xs uppercase tracking-wide" style={{ color }}>
          Today&apos;s practice
        </span>
        <span className="text-xs text-[var(--ink-dim)]">{moduleTitle}</span>
      </div>

      <h2 className="font-heading text-lg font-bold">{quest.title}</h2>
      <p className="text-[15px] text-[var(--ink-dim)] mt-1 leading-relaxed">
        {quest.detail}
      </p>

      {done ? (
        <div
          className="mt-4 rounded-2xl p-3 text-center font-heading text-sm"
          style={{
            background: "rgba(126,224,139,0.12)",
            color: "var(--interpersonal-green)",
          }}
        >
          {justDone ? `Done · +${XP_PER_QUEST} XP` : "✓ Done today"}
        </div>
      ) : (
        <button
          onClick={() => {
            completeQuest();
            setJustDone(true);
          }}
          className="btn-primary font-heading w-full mt-4 py-3"
        >
          I did this · +{XP_PER_QUEST} XP
        </button>
      )}
    </div>
  );
}
