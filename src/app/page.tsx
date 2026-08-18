const MODULES = [
  { id: "mindfulness", label: "Mindfulness", color: "var(--mind-teal)", unlocked: true },
  { id: "distress", label: "Distress Tolerance", color: "var(--distress-orange)", unlocked: true },
  { id: "emotion", label: "Emotion Regulation", color: "var(--emotion-violet)", unlocked: false },
  { id: "interpersonal", label: "Interpersonal Effectiveness", color: "var(--interpersonal-green)", unlocked: false },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10">
      {/* title */}
      <div className="text-center">
        <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[var(--xp-gold)] drop-shadow-[0_4px_16px_rgba(255,200,87,0.35)]">
          DBT Quest
        </h1>
        <p className="mt-2 text-lg text-[var(--ink-dim)]">
          practice real skills. level up for real.
        </p>
      </div>

      {/* player status panel */}
      <div className="panel w-full max-w-md p-5">
        <div className="flex items-center justify-between font-heading text-sm text-[var(--xp-gold)]">
          <span>Lv. 1</span>
          <span>40 / 100 XP</span>
        </div>
        <div className="xp-bar-track mt-3">
          <div className="xp-bar-fill" style={{ width: "40%" }} />
        </div>
        <div className="mt-4 flex items-center justify-between text-lg">
          <span className="text-[var(--ink-dim)]">Streak</span>
          <span className="font-heading text-[var(--xp-gold)]">🔥 3 days</span>
        </div>
      </div>

      {/* overworld map placeholder */}
      <div className="panel w-full max-w-md p-5">
        <h2 className="font-heading text-lg text-[var(--ink)] mb-4">
          Skill Trees
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {MODULES.map((m) => (
            <button
              key={m.id}
              className={`btn-game node-card p-4 text-left ${!m.unlocked ? "node-locked" : ""}`}
            >
              <div
                className="w-8 h-8 mb-3 rounded-full"
                style={{
                  background: m.unlocked
                    ? `radial-gradient(circle at 30% 30%, white, ${m.color})`
                    : "var(--ink-dim)",
                }}
              />
              <div className="text-sm font-semibold leading-tight">
                {m.unlocked ? m.label : "Locked"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* primary actions */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <button className="btn-primary font-heading py-4 text-center text-base">
          ▶ Today&apos;s Diary Card
        </button>
        <button className="btn-game font-heading py-4 text-center text-base">
          🃏 Coping Deck
        </button>
      </div>

      {/* crisis link, always visible, never hidden behind a menu */}
      <a
        href="/crisis"
        className="mt-1 text-sm text-[var(--crisis-red)] underline underline-offset-4"
      >
        Need help right now? Tap here.
      </a>
    </main>
  );
}
