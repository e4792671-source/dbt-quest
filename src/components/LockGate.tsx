"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useProfile } from "@/lib/useProfile";
import { answersToUnlock, isUnlocked } from "@/lib/unlocks";

/**
 * Enforces module gating on the page itself, so a locked module can't be
 * reached by typing the URL directly.
 */
export default function LockGate({
  moduleId,
  moduleTitle,
  children,
}: {
  moduleId: string;
  moduleTitle: string;
  children: ReactNode;
}) {
  const { profile, ready } = useProfile();

  if (!ready) {
    return (
      <div className="panel w-full max-w-md p-8 text-center text-[var(--ink-dim)]">
        Loading…
      </div>
    );
  }

  const answeredCount = profile.answered.length;
  if (isUnlocked(moduleId, answeredCount)) return <>{children}</>;

  const need = answersToUnlock(moduleId, answeredCount);

  return (
    <div className="panel w-full max-w-md p-8 text-center">
      <div className="text-4xl mb-3">🔒</div>
      <h2 className="font-heading text-xl font-bold mb-2">
        {moduleTitle} is locked
      </h2>
      <p className="text-[var(--ink-dim)]">
        Answer <strong className="text-[var(--xp-gold)]">{need} more</strong>{" "}
        practice question{need === 1 ? "" : "s"} correctly in the trees you&apos;ve
        already opened, and this one unlocks.
      </p>
      <div className="mt-5 flex flex-wrap gap-3 justify-center">
        <Link
          href="/skills/distress-tolerance"
          className="btn-primary font-heading px-5 py-3"
        >
          Practise Distress Tolerance
        </Link>
        <Link href="/" className="btn-game font-heading px-5 py-3">
          Back to Quest
        </Link>
      </div>
    </div>
  );
}
