import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule } from "@/lib/curriculum";
import LockGate from "@/components/LockGate";

export default async function ModulePage(
  props: PageProps<"/skills/[moduleId]">,
) {
  const { moduleId } = await props.params;
  const mod = getModule(moduleId);
  if (!mod) notFound();

  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10">
      <div className="text-center">
        <div
          className="w-12 h-12 mx-auto mb-3 rounded-full"
          style={{ background: `radial-gradient(circle at 30% 30%, white, ${mod.color})` }}
        />
        <h1 className="font-heading text-3xl font-extrabold" style={{ color: mod.color }}>
          {mod.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--ink-dim)] max-w-md">{mod.blurb}</p>
      </div>

      <LockGate moduleId={mod.id} moduleTitle={mod.title}>
        <div className="panel w-full max-w-md p-5">
          <h2 className="font-heading text-lg text-[var(--ink)] mb-4">Chapters</h2>
          <div className="flex flex-col gap-3">
            {mod.chapters.map((c, i) => (
              <Link key={c.id} href={`/skills/${mod.id}/${c.id}`} className="btn-game p-4">
                <div className="flex items-center gap-3">
                  <div className="font-heading text-sm text-[var(--xp-gold)] w-6">
                    {i + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold">{c.title}</div>
                    <div className="text-sm text-[var(--ink-dim)]">{c.blurb}</div>
                  </div>
                  <div className="ml-auto text-xs text-[var(--ink-dim)] shrink-0">
                    {c.questions.length} Q
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </LockGate>

      <Link href="/" className="btn-game font-heading px-6 py-3 inline-block">
        ← Back to Quest
      </Link>
    </main>
  );
}
