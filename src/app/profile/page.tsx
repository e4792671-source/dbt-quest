"use client";

import Link from "next/link";
import { useState } from "react";
import { AVATARS, useProfile } from "@/lib/useProfile";
import {
  activeDates,
  levelProgress,
  rankTitle,
  streakFromDates,
  xpForLevel,
} from "@/lib/progress";
import { allQuestionIds } from "@/lib/curriculum";
import { BADGES } from "@/lib/badges";

export default function ProfilePage() {
  const { profile, ready, setHandle, setAvatar, reset, exportJson } = useProfile();
  const [draft, setDraft] = useState<string | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  const prog = levelProgress(profile.xp);
  const { streak } = streakFromDates(activeDates(profile));
  const totalQuestions = allQuestionIds().length;
  const earnedBadges = BADGES.filter((b) => b.earned(profile));
  const handleValue = draft ?? profile.handle;

  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-10">
      <h1 className="font-heading text-3xl font-extrabold text-[var(--xp-gold)]">
        Your Profile
      </h1>

      {/* identity */}
      <div className="panel w-full max-w-md p-6">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{profile.avatar}</div>
          <div className="min-w-0">
            <div className="font-heading text-xl font-bold truncate">
              {profile.handle || "Unnamed traveller"}
            </div>
            <div className="text-sm text-[var(--ink-dim)]">
              {rankTitle(prog.level)} · Lv. {prog.level}
            </div>
          </div>
        </div>

        <label className="block mt-6 text-sm text-[var(--ink-dim)]" htmlFor="handle">
          Handle
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="handle"
            value={handleValue}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={20}
            placeholder="pick a handle"
            className="flex-1 rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)] transition-colors"
          />
          <button
            onClick={() => {
              setHandle(handleValue);
              setDraft(null);
            }}
            disabled={handleValue.trim().length === 0}
            className="btn-primary font-heading px-5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Save
          </button>
        </div>
        <p className="mt-2 text-xs text-[var(--ink-dim)]">
          Up to 20 characters. Nothing leaves this device.
        </p>

        <div className="mt-6 text-sm text-[var(--ink-dim)]">Avatar</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {AVATARS.map((a) => (
            <button
              key={a}
              onClick={() => setAvatar(a)}
              aria-label={`Choose ${a} avatar`}
              className={`text-2xl w-12 h-12 rounded-2xl border transition-all ${
                profile.avatar === a
                  ? "border-[var(--xp-gold)] bg-[rgba(255,200,87,0.15)] scale-105"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* progression */}
      <div className="panel w-full max-w-md p-6">
        <h2 className="font-heading text-lg font-bold mb-4">Progression</h2>

        <div className="flex items-baseline justify-between font-heading text-sm">
          <span className="text-[var(--xp-gold)]">Lv. {prog.level}</span>
          <span className="text-[var(--ink-dim)]">
            {prog.isMaxLevel
              ? "max level reached"
              : `${prog.xpIntoLevel} / ${prog.xpForThisLevel} XP`}
          </span>
        </div>
        <div className="xp-bar-track mt-2">
          <div className="xp-bar-fill" style={{ width: `${prog.pct}%` }} />
        </div>
        {!prog.isMaxLevel && (
          <p className="mt-2 text-sm text-[var(--ink-dim)]">
            {prog.xpToNextLevel} XP to reach Lv. {prog.level + 1} (needs{" "}
            {xpForLevel(prog.level + 1)} total)
          </p>
        )}

        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <Stat label="Total XP" value={profile.xp.toLocaleString()} />
          <Stat label="Day streak" value={`🔥 ${streak}`} />
          <Stat
            label="Questions answered"
            value={`${profile.answered.length} / ${totalQuestions}`}
          />
          <Stat label="Daily quests done" value={String(profile.questDays.length)} />
          <Stat label="Diary entries" value={String(profile.diary.length)} />
          <Stat label="Good things logged" value={String(profile.positives.length)} />
        </dl>
      </div>

      {/* badges */}
      <Link href="/badges" className="panel w-full max-w-md p-6 block">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">Badges</h2>
          <span className="text-sm text-[var(--ink-dim)]">
            {earnedBadges.length} / {BADGES.length} →
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {earnedBadges.length === 0 ? (
            <p className="text-sm text-[var(--ink-dim)]">
              None yet — they arrive on their own as you use the app.
            </p>
          ) : (
            earnedBadges.map((b) => (
              <span key={b.id} className="text-2xl" title={b.name}>
                {b.emoji}
              </span>
            ))
          )}
        </div>
      </Link>

      {/* danger zone */}
      <div className="panel w-full max-w-md p-6">
        <h2 className="font-heading text-lg font-bold mb-1">Your data</h2>
        <p className="text-sm text-[var(--ink-dim)]">
          Everything is stored only in this browser — nothing is sent anywhere.
          Save a copy if you&apos;d like to keep it, or take it to a therapist.
        </p>

        <button
          onClick={() => {
            const blob = new Blob([exportJson()], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `dbt-quest-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="btn-game font-heading mt-4 px-5 py-3 w-full"
        >
          ⬇ Download my data
        </button>

        <p className="text-sm text-[var(--ink-dim)] mt-5">
          Clearing is permanent and cannot be undone.
        </p>
        {!confirmingReset ? (
          <button
            onClick={() => setConfirmingReset(true)}
            className="btn-game font-heading mt-4 px-5 py-3 text-[var(--crisis-red)]"
          >
            Reset all progress
          </button>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={() => {
                reset();
                setDraft(null);
                setConfirmingReset(false);
              }}
              className="btn-game font-heading px-5 py-3 border-[var(--crisis-red)] text-[var(--crisis-red)]"
            >
              Yes, erase everything
            </button>
            <button
              onClick={() => setConfirmingReset(false)}
              className="btn-game font-heading px-5 py-3"
            >
              Cancel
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-black/25 border border-white/5 p-3">
      <dt className="text-[var(--ink-dim)] text-xs">{label}</dt>
      <dd className="font-heading text-lg mt-0.5">{value}</dd>
    </div>
  );
}
