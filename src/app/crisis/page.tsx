export default function Crisis() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      <h1 className="pixel-font text-xl text-[var(--crisis-red)]">
        YOU DON&apos;T HAVE TO FIGHT THIS ALONE
      </h1>

      <p className="max-w-md text-lg text-[var(--ink)]">
        This app is a skills-practice tool. It is not therapy and not a crisis
        service. If you are in danger or thinking about suicide, use one of
        these right now:
      </p>

      <div className="pixel-panel w-full max-w-md p-5 text-left space-y-4">
        <div>
          <div className="pixel-font text-[10px] text-[var(--xp-gold)]">US / CANADA</div>
          <div className="text-lg">Call or text 988 (Suicide & Crisis Lifeline)</div>
        </div>
        <div>
          <div className="pixel-font text-[10px] text-[var(--xp-gold)]">UK / ROI</div>
          <div className="text-lg">Call 116 123 (Samaritans)</div>
        </div>
        <div>
          <div className="pixel-font text-[10px] text-[var(--xp-gold)]">EMERGENCY</div>
          <div className="text-lg">Call 911 / 999 / 112, or go to your nearest ER</div>
        </div>
      </div>

      <p className="max-w-md text-base text-[var(--ink-dim)]">
        If it&apos;s safe to, a TIPP skill (cold water, intense exercise, paced
        breathing) can help right now while you reach out.
      </p>

      <a href="/" className="pixel-btn pixel-font text-[10px] px-5 py-3">
        ← BACK TO QUEST
      </a>
    </main>
  );
}
