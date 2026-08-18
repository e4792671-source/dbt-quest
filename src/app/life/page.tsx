"use client";

import Link from "next/link";
import { useState } from "react";
import { useProfile } from "@/lib/useProfile";
import { XP_PER_POSITIVE, todayKey } from "@/lib/progress";

/**
 * Accumulating positives + building mastery. Both are named DBT emotion
 * regulation skills, and both are about raising your baseline rather than
 * managing a crisis — the "life worth living" half of the therapy.
 */
export default function LifePage() {
  const { profile, ready, addPositive, removePositive, setValues } = useProfile();
  const [text, setText] = useState("");
  const [kind, setKind] = useState<"positive" | "mastery">("positive");
  const [flash, setFlash] = useState<string | null>(null);
  const [valuesDraft, setValuesDraft] = useState<string | null>(null);

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  const today = todayKey();
  const todayCount = profile.positives.filter((p) => p.date === today).length;
  const payingXp = todayCount < 3;
  const valuesValue = valuesDraft ?? profile.values;

  function submit() {
    const gained = addPositive(text, kind);
    setFlash(gained > 0 ? `+${gained} XP` : "Logged");
    setText("");
    setTimeout(() => setFlash(null), 1800);
  }

  // Group by date, newest first.
  const byDate = profile.positives.reduce<Record<string, typeof profile.positives>>(
    (acc, p) => {
      (acc[p.date] ||= []).push(p);
      return acc;
    },
    {},
  );
  const dates = Object.keys(byDate).sort().reverse();

  return (
    <main className="flex-1 flex flex-col items-center gap-5 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--emotion-violet)]">
          Building A Life
        </h1>
        <p className="mt-2 text-[var(--ink-dim)] max-w-md">
          Stacking small good things on purpose is an actual skill, not a
          consolation prize. It&apos;s what gives hard days something to push
          against.
        </p>
      </div>

      {/* logger */}
      <div className="panel w-full max-w-xl p-6">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setKind("positive")}
            className={`btn-game p-3 text-left ${kind === "positive" ? "border-[var(--emotion-violet)]" : ""}`}
          >
            <div className="text-xl mb-1">☀️</div>
            <div className="font-heading text-sm">Something good</div>
            <div className="text-xs text-[var(--ink-dim)] mt-0.5">
              However small it was
            </div>
          </button>
          <button
            onClick={() => setKind("mastery")}
            className={`btn-game p-3 text-left ${kind === "mastery" ? "border-[var(--emotion-violet)]" : ""}`}
          >
            <div className="text-xl mb-1">🛠️</div>
            <div className="font-heading text-sm">Felt capable</div>
            <div className="text-xs text-[var(--ink-dim)] mt-0.5">
              Something you pulled off
            </div>
          </button>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          placeholder={
            kind === "positive"
              ? "coffee in the sun before anyone texted me"
              : "finally rang the dentist"
          }
          className="mt-4 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--emotion-violet)] transition-colors resize-y"
        />

        <button
          onClick={submit}
          disabled={text.trim().length === 0}
          className="btn-primary font-heading w-full mt-3 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {flash
            ? flash
            : payingXp
              ? `Log it · +${XP_PER_POSITIVE} XP`
              : "Log it"}
        </button>
        <p className="mt-2 text-xs text-[var(--ink-dim)] text-center">
          {payingXp
            ? `XP for the first 3 each day (${todayCount}/3 so far)`
            : "You've had today's XP for this — keep logging anyway, it's the point"}
        </p>
      </div>

      {/* values */}
      <div className="panel w-full max-w-xl p-6">
        <h2 className="font-heading text-lg font-bold">
          🧭 What are you building toward?
        </h2>
        <p className="text-sm text-[var(--ink-dim)] mt-1">
          Not goals for the app — the actual thing this is all in service of.
        </p>
        <textarea
          value={valuesValue}
          onChange={(e) => setValuesDraft(e.target.value)}
          rows={3}
          maxLength={280}
          placeholder="being someone my friends can rely on. finishing things I start."
          className="mt-3 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--emotion-violet)] transition-colors resize-y"
        />
        <button
          onClick={() => {
            setValues(valuesValue);
            setValuesDraft(null);
          }}
          className="btn-game font-heading mt-3 px-5 py-2.5 text-sm"
        >
          Save
        </button>
      </div>

      {/* history */}
      {dates.length > 0 && (
        <div className="w-full max-w-xl">
          <h2 className="font-heading text-lg font-bold mb-3 px-1">
            {profile.positives.length} logged
          </h2>
          <div className="flex flex-col gap-4">
            {dates.slice(0, 14).map((d) => (
              <div key={d}>
                <div className="text-xs text-[var(--ink-dim)] mb-2 px-1">
                  {d === today ? "Today" : d}
                </div>
                <div className="flex flex-col gap-2">
                  {byDate[d].map((p) => (
                    <div
                      key={p.id}
                      className="panel p-4 flex items-start gap-3"
                    >
                      <span className="text-lg shrink-0">
                        {p.kind === "mastery" ? "🛠️" : "☀️"}
                      </span>
                      <p className="text-[15px] min-w-0 flex-1">{p.text}</p>
                      <button
                        onClick={() => removePositive(p.id)}
                        aria-label="Delete entry"
                        className="text-xs text-[var(--ink-dim)] hover:text-[var(--crisis-red)] shrink-0"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}
