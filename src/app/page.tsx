import Link from "next/link";
import SkillTreeMap from "@/components/SkillTreeMap";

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

      <SkillTreeMap />

      {/* primary actions */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <Link
          href="/diary"
          className="btn-primary font-heading py-4 text-center text-base"
        >
          ▶ Today&apos;s Diary Card
        </Link>
        <Link
          href="/deck"
          className="btn-game font-heading py-4 text-center text-base"
        >
          🃏 Coping Deck
        </Link>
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
