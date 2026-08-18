import Link from "next/link";
import SkillTreeMap from "@/components/SkillTreeMap";
import DailyQuest from "@/components/DailyQuest";

const TOOLS = [
  {
    href: "/life",
    emoji: "☀️",
    title: "Building a life",
    sub: "Log the good and the capable",
  },
  {
    href: "/plan",
    emoji: "📅",
    title: "What's coming up",
    sub: "Commitments and reminders",
  },
  {
    href: "/tools/dear-man",
    emoji: "💬",
    title: "Say it properly",
    sub: "Build a script for a real conversation",
  },
  {
    href: "/diary",
    emoji: "📔",
    title: "Diary card",
    sub: "How today went, and what helped",
  },
  {
    href: "/deck",
    emoji: "🃏",
    title: "Coping deck",
    sub: "Cards you've earned",
  },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-10">
      {/* title */}
      <div className="text-center">
        <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[var(--xp-gold)] drop-shadow-[0_4px_16px_rgba(255,200,87,0.35)]">
          DBT Quest
        </h1>
        <p className="mt-2 text-lg text-[var(--ink-dim)]">
          practice real skills. level up for real.
        </p>
      </div>

      {/* commitments first — missing one is the cycle this app interrupts */}
      <Link
        href="/plan"
        className="btn-game w-full max-w-md p-5 text-left border-l-4 border-l-[var(--xp-gold)]"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📅</span>
          <div className="min-w-0">
            <div className="font-heading font-bold">What&apos;s coming up</div>
            <div className="text-sm text-[var(--ink-dim)]">
              Your commitments, reminders, and tokens
            </div>
          </div>
        </div>
      </Link>

      {/* today's rep — the reason to open the app on an ordinary day */}
      <DailyQuest />

      <SkillTreeMap />

      {/* tools */}
      <div className="w-full max-w-md grid grid-cols-2 gap-3">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="btn-game p-4 text-left">
            <div className="text-xl mb-2">{t.emoji}</div>
            <div className="font-heading text-sm font-bold leading-tight">
              {t.title}
            </div>
            <div className="text-xs text-[var(--ink-dim)] mt-1 leading-snug">
              {t.sub}
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/badges"
        className="btn-game font-heading px-6 py-3 text-sm w-full max-w-md text-center"
      >
        🏅 Badges
      </Link>
    </main>
  );
}
