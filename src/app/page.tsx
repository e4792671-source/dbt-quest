const MODULES = [
  { id: "mindfulness", label: "Mindfulness", color: "var(--mind-teal)", unlocked: true },
  { id: "distress", label: "Distress Tolerance", color: "var(--distress-orange)", unlocked: true },
  { id: "emotion", label: "Emotion Regulation", color: "var(--emotion-violet)", unlocked: false },
  { id: "interpersonal", label: "Interpersonal Effectiveness", color: "var(--interpersonal-green)", unlocked: false },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-8 px-4 py-10">
      <div className="crt-overlay" />

      {/* title */}
      <div className="text-center">
        <h1 className="pixel-font text-2xl sm:text-3xl text-[var(--xp-gold)] drop-shadow-[3px_3px_0_rgba(0,0,0,0.6)]">
          DBT QUEST
        </h1>
        <p className="mt-3 text-lg text-[var(--ink-dim)]">
          practice real skills. level up for real.
        </p>
      </div>

      {/* player status panel */}
      <div className="pixel-panel w-full max-w-md p-4">
        <div className="flex items-center justify-between pixel-font text-[10px] text-[var(--xp-gold)]">
          <span>LV. 1</span>
          <span>XP 40 / 100</span>
        </div>
        <div className="xp-bar-track mt-2">
          <div className="xp-bar-fill" style={{ width: "40%" }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-lg">
          <span className="text-[var(--ink-dim)]">streak</span>
          <span className="text-[var(--xp-gold)]">🔥 3 days</span>
        </div>
      </div>

      {/* overworld map placeholder */}
      <div className="pixel-panel w-full max-w-md p-5">
        <h2 className="pixel-font text-[11px] text-[var(--ink)] mb-4">
          SKILL TREES
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {MODULES.map((m) => (
            <button
              key={m.id}
              className={`pixel-btn p-3 text-left ${!m.unlocked ? "node-locked" : ""}`}
              style={{ borderColor: m.unlocked ? (m.color as string) : undefined }}
            >
              <div
                className="w-4 h-4 mb-2"
                style={{ background: m.unlocked ? m.color : "var(--ink-dim)" }}
              />
              <div className="text-sm leading-tight">
                {m.unlocked ? m.label : "??? LOCKED"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* primary actions */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <button className="pixel-btn pixel-font text-[11px] py-4 text-center">
          ▶ TODAY&apos;S DIARY CARD
        </button>
        <button className="pixel-btn pixel-font text-[11px] py-4 text-center">
          🃏 COPING DECK
        </button>
      </div>

      {/* crisis link, always visible, never hidden behind a menu */}
      <a
        href="/crisis"
        className="mt-2 text-sm text-[var(--crisis-red)] underline underline-offset-4"
      >
        Need help right now? Tap here.
      </a>
    </main>
  );
}
