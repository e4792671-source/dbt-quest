export default function Crisis() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--crisis-red)]">
        You don&apos;t have to fight this alone
      </h1>

      <p className="max-w-md text-lg text-[var(--ink)]">
        This app is a skills-practice tool. It is not therapy and not a crisis
        service. If you are in danger or thinking about suicide, use one of
        these right now:
      </p>

      <div className="panel w-full max-w-md p-5 text-left space-y-4">
        <div>
          <div className="font-heading text-sm text-[var(--xp-gold)]">US / Canada</div>
          <div className="text-lg">Call or text 988 (Suicide & Crisis Lifeline)</div>
        </div>
        <div>
          <div className="font-heading text-sm text-[var(--xp-gold)]">UK / ROI</div>
          <div className="text-lg">Call 116 123 (Samaritans)</div>
        </div>
        <div>
          <div className="font-heading text-sm text-[var(--xp-gold)]">Emergency</div>
          <div className="text-lg">Call 911 / 999 / 112, or go to your nearest ER</div>
        </div>
      </div>

      <p className="max-w-md text-base text-[var(--ink-dim)]">
        If it&apos;s safe to, a TIPP skill (cold water, intense exercise, paced
        breathing) can help right now while you reach out.
      </p>

      <a href="/" className="btn-game font-heading px-6 py-3 inline-block">
        ← Back to Quest
      </a>
    </main>
  );
}
