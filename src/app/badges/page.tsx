"use client";

import Link from "next/link";
import { BADGES } from "@/lib/badges";
import { useProfile } from "@/lib/useProfile";

export default function BadgesPage() {
  const { profile, ready } = useProfile();

  const earned = ready ? BADGES.filter((b) => b.earned(profile)) : [];
  const locked = ready ? BADGES.filter((b) => !b.earned(profile)) : BADGES;

  return (
    <main className="flex-1 flex flex-col items-center gap-5 px-4 py-10">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--xp-gold)]">
          Badges
        </h1>
        <p className="mt-2 text-[var(--ink-dim)]">
          {earned.length} of {BADGES.length} earned · none can ever be lost
        </p>
      </div>

      {earned.length > 0 && (
        <div className="w-full max-w-xl grid gap-3 sm:grid-cols-2">
          {earned.map((b) => (
            <div
              key={b.id}
              className="panel p-5 flex items-start gap-3 border-l-4 border-l-[var(--xp-gold)]"
            >
              <span className="text-3xl shrink-0">{b.emoji}</span>
              <div className="min-w-0">
                <div className="font-heading font-bold">{b.name}</div>
                <p className="text-sm text-[var(--ink-dim)] mt-0.5">{b.hint}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {locked.length > 0 && (
        <div className="w-full max-w-xl">
          <h2 className="font-heading text-sm text-[var(--ink-dim)] mb-3 px-1">
            Still to earn
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {locked.map((b) => (
              <div key={b.id} className="panel p-5 flex items-start gap-3 opacity-55">
                <span className="text-3xl shrink-0 grayscale">{b.emoji}</span>
                <div className="min-w-0">
                  <div className="font-heading font-bold">{b.name}</div>
                  <p className="text-sm text-[var(--ink-dim)] mt-0.5">{b.hint}</p>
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
