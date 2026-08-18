"use client";

import Link from "next/link";
import { useState } from "react";
import { useProfile } from "@/lib/useProfile";
import { XP_PER_DIARY, todayKey } from "@/lib/progress";
import { mentionsCrisis } from "@/lib/safety";
import DiaryHistory from "@/components/DiaryHistory";

const MOODS = [
  { value: 1, emoji: "😞", label: "Rough" },
  { value: 2, emoji: "😕", label: "Low" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😄", label: "Great" },
];

export default function DiaryPage() {
  const { profile, ready, saveDiary } = useProfile();
  const [mood, setMood] = useState(3);
  const [skillsUsed, setSkillsUsed] = useState("");
  const [urge, setUrge] = useState(0);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState<number | null>(null);

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  const alreadyToday = profile.diary.some((d) => d.date === todayKey());

  if (saved !== null) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        <div className="text-5xl">📔</div>
        <h1 className="font-heading text-2xl font-bold">Diary card saved</h1>
        <p className="text-[var(--ink-dim)] max-w-sm">
          {saved > 0
            ? `+${saved} XP. That's today logged — showing up is the whole skill.`
            : "Today was already logged, so no extra XP — but updating it still counts."}
        </p>
        <div className="flex gap-3">
          <Link href="/" className="btn-primary font-heading px-6 py-3">
            Back to Quest
          </Link>
          <Link href="/profile" className="btn-game font-heading px-6 py-3">
            View profile
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--xp-gold)]">
          Today&apos;s Diary Card
        </h1>
        <p className="mt-2 text-[var(--ink-dim)]">
          {alreadyToday
            ? "Already logged today — you can update it below."
            : `Log today to earn ${XP_PER_DIARY} XP and keep your streak.`}
        </p>
      </div>

      <div className="panel w-full max-w-md p-6">
        <div className="text-sm text-[var(--ink-dim)]">How was today overall?</div>
        <div className="mt-3 flex justify-between gap-2">
          {MOODS.map((m) => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              aria-label={m.label}
              className={`flex-1 rounded-2xl border py-3 transition-all ${
                mood === m.value
                  ? "border-[var(--xp-gold)] bg-[rgba(255,200,87,0.15)] scale-105"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="text-2xl">{m.emoji}</div>
              <div className="text-xs mt-1 text-[var(--ink-dim)]">{m.label}</div>
            </button>
          ))}
        </div>

        <label
          className="block mt-6 text-sm text-[var(--ink-dim)]"
          htmlFor="skills"
        >
          Which skills did you use today?
        </label>
        <input
          id="skills"
          value={skillsUsed}
          onChange={(e) => setSkillsUsed(e.target.value)}
          placeholder="e.g. TIPP, paced breathing"
          className="mt-2 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)] transition-colors"
        />

        <div className="mt-6 flex items-center justify-between">
          <label className="text-sm text-[var(--ink-dim)]" htmlFor="urge">
            Strongest urge to act on something today
          </label>
          <span className="font-heading text-sm text-[var(--xp-gold)] tabular-nums">
            {urge}/5
          </span>
        </div>
        <input
          id="urge"
          type="range"
          min={0}
          max={5}
          step={1}
          value={urge}
          onChange={(e) => setUrge(Number(e.target.value))}
          className="mt-2 w-full accent-[var(--xp-gold)]"
        />
        <div className="flex justify-between text-xs text-[var(--ink-dim)]">
          <span>none</span>
          <span>overwhelming</span>
        </div>

        <label className="block mt-5 text-sm text-[var(--ink-dim)]" htmlFor="note">
          Anything worth noting? (optional)
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={4}
          placeholder="Only you can see this."
          className="mt-2 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)] transition-colors resize-y"
        />

        {/* Surfaces support without blocking, judging, or nagging. */}
        {mentionsCrisis(`${note} ${skillsUsed}`) && (
          <div
            className="mt-4 rounded-2xl p-4 border"
            style={{
              borderColor: "var(--crisis-red)",
              background: "rgba(255,107,129,0.1)",
            }}
          >
            <div className="font-heading font-bold text-[var(--crisis-red)] mb-1">
              That sounds really heavy
            </div>
            <p className="text-sm text-[var(--ink)]">
              You can still save this — nothing here is going anywhere. But if
              things are that bad right now, please talk to someone tonight.
            </p>
            <a
              href="/crisis"
              className="btn-game font-heading inline-block mt-3 px-5 py-2.5 text-sm"
            >
              See who you can talk to →
            </a>
          </div>
        )}

        <button
          onClick={() => setSaved(saveDiary({ mood, skillsUsed, note, urge }))}
          className="btn-primary font-heading w-full mt-6 py-4"
        >
          Save today&apos;s card
        </button>
      </div>

      <DiaryHistory />

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}
