"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProfile } from "@/lib/useProfile";
import { XP_PER_DEARMAN } from "@/lib/progress";

type StepKey = "describe" | "express" | "assert" | "reinforce";

const STEPS: {
  key: StepKey;
  letter: string;
  label: string;
  help: string;
  placeholder: string;
}[] = [
  {
    key: "describe",
    letter: "D",
    label: "Describe",
    help: "Just the facts, the way a camera would see them. Nothing they'd argue with — no 'always', no 'never', no blame yet.",
    placeholder: "The last three times we made plans, they were cancelled the same day.",
  },
  {
    key: "express",
    letter: "E",
    label: "Express",
    help: "How you feel about it. Use 'I feel…' rather than 'you make me…' — the second one starts a fight.",
    placeholder: "I feel like I'm not a priority, and it's been making me anxious about making plans at all.",
  },
  {
    key: "assert",
    letter: "A",
    label: "Assert",
    help: "The actual ask. Specific, out loud, no hinting. This is the step almost everyone skips.",
    placeholder: "Could you let me know by the morning if you're not going to make it?",
  },
  {
    key: "reinforce",
    letter: "R",
    label: "Reinforce",
    help: "What's in it for them or for the relationship if they say yes. Genuine, not a threat.",
    placeholder: "Then I can make other plans instead of waiting around, and I won't get weird about it.",
  },
];

export default function DearManPage() {
  const { profile, ready, saveDearMan, removeDearMan } = useProfile();
  const [situation, setSituation] = useState("");
  const [vals, setVals] = useState<Record<StepKey, string>>({
    describe: "",
    express: "",
    assert: "",
    reinforce: "",
  });
  const [saved, setSaved] = useState<number | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const script = useMemo(
    () =>
      [vals.describe, vals.express, vals.assert, vals.reinforce]
        .map((s) => s.trim())
        .filter(Boolean)
        .join(" "),
    [vals],
  );

  const filled = STEPS.filter((s) => vals[s.key].trim().length > 0).length;
  const canSave = filled === STEPS.length;

  function set(key: StepKey, v: string) {
    setVals((prev) => ({ ...prev, [key]: v }));
  }

  if (!ready) {
    return (
      <main className="flex-1 px-4 py-10 text-center text-[var(--ink-dim)]">
        Loading…
      </main>
    );
  }

  if (saved !== null) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-5 px-4 py-10 text-center">
        <div className="text-5xl">💬</div>
        <h1 className="font-heading text-2xl font-bold">Script saved</h1>
        <p className="text-[var(--ink-dim)] max-w-sm">
          +{saved} XP. Read it once before you say it — then say it in your own
          voice, not word for word.
        </p>
        <div className="panel max-w-xl p-5 text-left">
          <p className="text-[17px] leading-relaxed">{script}</p>
        </div>
        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={() => {
              setSaved(null);
              setSituation("");
              setVals({ describe: "", express: "", assert: "", reinforce: "" });
            }}
            className="btn-primary font-heading px-6 py-3"
          >
            Write another
          </button>
          <Link href="/" className="btn-game font-heading px-6 py-3">
            Back to Quest
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col items-center gap-5 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--interpersonal-green)]">
          Say It Properly
        </h1>
        <p className="mt-2 text-[var(--ink-dim)] max-w-md">
          Got something you need to ask someone? Build it line by line, and
          you&apos;ll end up with something you can actually send.
        </p>
      </div>

      <div className="panel w-full max-w-xl p-6">
        <label className="block text-sm text-[var(--ink-dim)]" htmlFor="situation">
          Who is this for, and about what?
        </label>
        <input
          id="situation"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="e.g. my flatmate, about the washing up"
          className="mt-2 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--interpersonal-green)] transition-colors"
        />
      </div>

      {STEPS.map((s) => (
        <div key={s.key} className="panel w-full max-w-xl p-6">
          <div className="flex items-start gap-3">
            <div
              className="font-heading font-extrabold text-2xl w-8 shrink-0"
              style={{ color: "var(--interpersonal-green)" }}
            >
              {s.letter}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-heading font-bold">{s.label}</div>
              <p className="text-sm text-[var(--ink-dim)] mt-1 leading-relaxed">
                {s.help}
              </p>
              <textarea
                value={vals[s.key]}
                onChange={(e) => set(s.key, e.target.value)}
                rows={2}
                placeholder={s.placeholder}
                className="mt-3 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--interpersonal-green)] transition-colors resize-y text-[15px]"
              />
            </div>
          </div>
        </div>
      ))}

      {/* live assembled script */}
      {script && (
        <div className="panel w-full max-w-xl p-6 border-l-4 border-l-[var(--interpersonal-green)]">
          <div className="font-heading text-sm text-[var(--interpersonal-green)] mb-2">
            Your script so far
          </div>
          <p className="text-[17px] leading-relaxed">{script}</p>
        </div>
      )}

      <div className="w-full max-w-xl">
        <button
          onClick={() => setSaved(saveDearMan({ situation, ...vals }))}
          disabled={!canSave}
          className="btn-primary font-heading w-full py-4 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {canSave
            ? `Save script · +${XP_PER_DEARMAN} XP`
            : `Fill all four steps (${filled}/4)`}
        </button>
      </div>

      {/* previous scripts */}
      {profile.dearMan.length > 0 && (
        <div className="w-full max-w-xl">
          <button
            onClick={() => setShowHistory((v) => !v)}
            className="btn-game font-heading w-full py-3 text-sm"
          >
            {showHistory ? "Hide" : "Show"} previous scripts (
            {profile.dearMan.length})
          </button>
          {showHistory && (
            <div className="mt-3 flex flex-col gap-3">
              {profile.dearMan.map((d) => (
                <div key={d.id} className="panel p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-heading text-sm text-[var(--interpersonal-green)]">
                        {d.situation || "Untitled"}
                      </div>
                      <div className="text-xs text-[var(--ink-dim)]">{d.date}</div>
                    </div>
                    <button
                      onClick={() => removeDearMan(d.id)}
                      className="text-xs text-[var(--ink-dim)] hover:text-[var(--crisis-red)] shrink-0"
                    >
                      delete
                    </button>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed">
                    {[d.describe, d.express, d.assert, d.reinforce]
                      .filter(Boolean)
                      .join(" ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}
