"use client";

import Link from "next/link";
import { useProfile } from "@/lib/useProfile";
import {
  activeDates,
  levelProgress,
  rankTitle,
  streakFromDates,
} from "@/lib/progress";

export default function ProfileBar() {
  const { profile, ready } = useProfile();

  // Reserve the same height pre-hydration so the page doesn't jump.
  if (!ready) {
    return <div className="h-[68px] shrink-0" aria-hidden />;
  }

  const prog = levelProgress(profile.xp);
  const { streak } = streakFromDates(activeDates(profile));
  const named = profile.handle.length > 0;

  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-[rgba(23,18,37,0.72)] border-b border-white/10">
      <div className="mx-auto max-w-3xl px-4 py-3 flex items-center gap-3">
        <Link href="/profile" className="flex items-center gap-3 min-w-0 group">
          <span className="text-2xl leading-none shrink-0">{profile.avatar}</span>
          <span className="min-w-0">
            <span className="flex items-baseline gap-2">
              <span className="font-heading font-bold truncate group-hover:text-[var(--xp-gold)] transition-colors">
                {named ? profile.handle : "Set your handle"}
              </span>
              <span className="text-xs text-[var(--ink-dim)] shrink-0 hidden sm:inline">
                {rankTitle(prog.level)}
              </span>
            </span>
            <span className="block text-xs text-[var(--ink-dim)]">
              Lv. {prog.level}
              {prog.isMaxLevel
                ? " · max level"
                : ` · ${prog.xpToNextLevel} XP to Lv. ${prog.level + 1}`}
            </span>
          </span>
        </Link>

        <div className="flex-1 min-w-[40px]">
          <div className="xp-bar-track !h-2.5">
            <div className="xp-bar-fill" style={{ width: `${prog.pct}%` }} />
          </div>
        </div>

        <div
          className="font-heading text-sm shrink-0 tabular-nums"
          title={`${streak} day streak`}
        >
          <span className={streak > 0 ? "" : "opacity-40"}>🔥</span>{" "}
          <span className="text-[var(--xp-gold)]">{streak}</span>
        </div>

        {/* Always reachable, never the loudest thing on the page. */}
        <Link
          href="/crisis"
          aria-label="Get help now"
          title="Get help now"
          className="shrink-0 w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[var(--ink-dim)] hover:text-[var(--crisis-red)] hover:border-[var(--crisis-red)] transition-colors"
        >
          <span aria-hidden>♡</span>
        </Link>
      </div>
    </header>
  );
}
