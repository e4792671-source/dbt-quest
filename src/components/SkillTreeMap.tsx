"use client";

import Link from "next/link";
import { MODULES, CAPSTONE } from "@/lib/curriculum";
import { useProfile } from "@/lib/useProfile";
import { answersToUnlock, isUnlocked } from "@/lib/unlocks";
import { activeDates, levelProgress, streakFromDates } from "@/lib/progress";
import { dueForReview } from "@/lib/review";

export default function SkillTreeMap() {
  const { profile, ready } = useProfile();

  const answeredCount = profile.answered.length;
  const prog = levelProgress(profile.xp);
  const { streak, usedGrace } = streakFromDates(activeDates(profile));
  const dueCount = ready
    ? dueForReview(profile.answered, profile.reviewed).length
    : 0;

  return (
    <>
      {/* player status */}
      <div className="panel w-full max-w-md p-5">
        <div className="flex items-center justify-between font-heading text-sm text-[var(--xp-gold)]">
          <span>Lv. {ready ? prog.level : "—"}</span>
          <span>
            {ready
              ? prog.isMaxLevel
                ? `${profile.xp} XP · max`
                : `${prog.xpIntoLevel} / ${prog.xpForThisLevel} XP`
              : "…"}
          </span>
        </div>
        <div className="xp-bar-track mt-3">
          <div
            className="xp-bar-fill"
            style={{ width: ready ? `${prog.pct}%` : "0%" }}
          />
        </div>
        <div className="mt-4 flex items-center justify-between text-lg">
          <span className="text-[var(--ink-dim)]">Streak</span>
          <span className="font-heading text-[var(--xp-gold)]">
            🔥 {ready ? streak : 0} {streak === 1 ? "day" : "days"}
          </span>
        </div>
        {usedGrace && (
          <p className="mt-1 text-xs text-[var(--ink-dim)]">
            A missed day was forgiven — your streak is safe.
          </p>
        )}
      </div>

      {/* review, only when something is actually due */}
      {ready && dueCount > 0 && (
        <Link href="/review" className="btn-game w-full max-w-md p-4 text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <div className="min-w-0">
              <div className="font-heading font-bold">Review is ready</div>
              <div className="text-sm text-[var(--ink-dim)]">
                {dueCount} thing{dueCount === 1 ? "" : "s"} you learned a while
                back
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* skill trees */}
      <div className="panel w-full max-w-md p-5">
        <h2 className="font-heading text-lg text-[var(--ink)] mb-4">Skill Trees</h2>
        <div className="grid grid-cols-2 gap-3">
          {MODULES.map((m) => {
            const unlocked = ready && isUnlocked(m.id, answeredCount);
            const need = answersToUnlock(m.id, answeredCount);

            const inner = (
              <div
                className={`btn-game node-card p-4 h-full text-left ${
                  unlocked ? "" : "node-locked"
                }`}
              >
                <div
                  className="w-8 h-8 mb-3 rounded-full"
                  style={{
                    background: unlocked
                      ? `radial-gradient(circle at 30% 30%, white, ${m.color})`
                      : "var(--ink-dim)",
                  }}
                />
                <div className="text-sm font-semibold leading-tight">
                  {unlocked ? m.title : "🔒 Locked"}
                </div>
                {!unlocked && ready && (
                  <div className="text-xs text-[var(--ink-dim)] mt-1">
                    {need} more correct
                  </div>
                )}
              </div>
            );

            return unlocked ? (
              <Link key={m.id} href={`/skills/${m.id}`}>
                {inner}
              </Link>
            ) : (
              <div key={m.id}>{inner}</div>
            );
          })}
        </div>

        {/* capstone */}
        {(() => {
          const unlocked = ready && isUnlocked(CAPSTONE.id, answeredCount);
          const need = answersToUnlock(CAPSTONE.id, answeredCount);
          const inner = (
            <div
              className={`btn-game node-card p-4 ${unlocked ? "" : "node-locked"}`}
            >
              <div className="text-sm font-semibold leading-tight">
                🏆 {CAPSTONE.title}
              </div>
              {!unlocked && ready && (
                <div className="text-xs text-[var(--ink-dim)] mt-1">
                  {need} more correct answers to unlock
                </div>
              )}
            </div>
          );
          return (
            <div className="mt-3">
              {unlocked ? (
                <Link href={`/skills/${CAPSTONE.id}`}>{inner}</Link>
              ) : (
                inner
              )}
            </div>
          );
        })()}
      </div>
    </>
  );
}
