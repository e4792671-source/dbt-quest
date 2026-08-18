"use client";

import { useProfile } from "@/lib/useProfile";

const MOOD_EMOJI = ["", "😞", "😕", "😐", "🙂", "😄"];

/**
 * Diary history, framed as noticing what helps rather than as monitoring for
 * danger. The comparison at the bottom is the whole point: seeing that days
 * you used skills tended to go better is what makes logging worth doing.
 */
export default function DiaryHistory() {
  const { profile, ready } = useProfile();
  if (!ready || profile.diary.length === 0) return null;

  const entries = [...profile.diary].sort((a, b) => (a.date < b.date ? 1 : -1));
  const recent = entries.slice(0, 14);

  const withSkills = entries.filter((e) => e.skillsUsed.trim().length > 0);
  const withoutSkills = entries.filter((e) => e.skillsUsed.trim().length === 0);
  const avg = (xs: typeof entries) =>
    xs.length ? xs.reduce((n, e) => n + e.mood, 0) / xs.length : 0;

  const skillAvg = avg(withSkills);
  const noSkillAvg = avg(withoutSkills);
  // Only claim a pattern once there's enough on both sides to mean anything.
  const showPattern = withSkills.length >= 3 && withoutSkills.length >= 3;

  return (
    <div className="panel w-full max-w-md p-5">
      <h2 className="font-heading text-lg font-bold mb-1">Your last two weeks</h2>
      <p className="text-sm text-[var(--ink-dim)] mb-4">
        {entries.length} card{entries.length === 1 ? "" : "s"} logged
      </p>

      {/* mood bars, oldest on the left */}
      <div className="flex items-end gap-1 h-24">
        {[...recent].reverse().map((e) => (
          <div
            key={e.date}
            className="flex-1 rounded-t-md transition-all"
            style={{
              height: `${(e.mood / 5) * 100}%`,
              background:
                e.skillsUsed.trim().length > 0
                  ? "linear-gradient(180deg, var(--xp-gold), var(--xp-gold-dark))"
                  : "rgba(180,169,214,0.35)",
            }}
            title={`${e.date} · mood ${e.mood}/5${e.skillsUsed ? ` · ${e.skillsUsed}` : ""}`}
          />
        ))}
      </div>
      <div className="flex justify-between text-xs text-[var(--ink-dim)] mt-2">
        <span>{recent[recent.length - 1]?.date.slice(5)}</span>
        <span className="text-[var(--xp-gold)]">gold = used a skill</span>
        <span>{recent[0]?.date.slice(5)}</span>
      </div>

      {showPattern && (
        <div className="mt-4 rounded-2xl bg-black/25 border border-white/5 p-4">
          <div className="text-sm">
            Days you used a skill averaged{" "}
            <strong className="text-[var(--xp-gold)]">
              {skillAvg.toFixed(1)}/5
            </strong>
            . Days you didn&apos;t averaged{" "}
            <strong>{noSkillAvg.toFixed(1)}/5</strong>.
          </div>
          {skillAvg > noSkillAvg + 0.3 && (
            <p className="text-xs text-[var(--ink-dim)] mt-2">
              That&apos;s your own evidence that the skills do something. Worth
              remembering on a day you can&apos;t be bothered.
            </p>
          )}
        </div>
      )}

      {/* recent entries */}
      <div className="mt-4 flex flex-col gap-2">
        {recent.slice(0, 5).map((e) => (
          <div key={e.date} className="flex items-start gap-3 text-sm">
            <span className="text-lg shrink-0">{MOOD_EMOJI[e.mood] ?? "😐"}</span>
            <div className="min-w-0">
              <div className="text-xs text-[var(--ink-dim)]">{e.date}</div>
              {e.skillsUsed && <div className="truncate">{e.skillsUsed}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
