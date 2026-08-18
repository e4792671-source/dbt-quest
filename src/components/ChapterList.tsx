"use client";

import Link from "next/link";
import type { Module } from "@/lib/curriculum";
import { useProfile } from "@/lib/useProfile";

export default function ChapterList({ mod }: { mod: Module }) {
  const { profile, ready } = useProfile();

  return (
    <div className="panel w-full max-w-md p-5">
      <h2 className="font-heading text-lg text-[var(--ink)] mb-4">Chapters</h2>
      <div className="flex flex-col gap-3">
        {mod.chapters.map((c, i) => {
          const done = ready
            ? c.questions.filter((q) => profile.answered.includes(q.id)).length
            : 0;
          const total = c.questions.length;
          const complete = total > 0 && done === total;

          return (
            <Link
              key={c.id}
              href={`/skills/${mod.id}/${c.id}`}
              className="btn-game p-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="font-heading text-sm w-6 shrink-0"
                  style={{ color: complete ? mod.color : "var(--xp-gold)" }}
                >
                  {complete ? "✓" : i + 1}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold">{c.title}</div>
                  <div className="text-sm text-[var(--ink-dim)]">{c.blurb}</div>
                </div>
                <div className="ml-auto text-xs text-[var(--ink-dim)] shrink-0 tabular-nums">
                  {done}/{total}
                </div>
              </div>
              {/* per-chapter progress */}
              <div className="mt-3 h-1.5 rounded-full bg-black/35 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: total > 0 ? `${(done / total) * 100}%` : "0%",
                    background: mod.color,
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
