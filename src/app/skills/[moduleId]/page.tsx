import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule } from "@/lib/curriculum";
import LockGate from "@/components/LockGate";
import ChapterList from "@/components/ChapterList";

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
        <ChapterList mod={mod} />
      </LockGate>

      <Link href="/" className="btn-game font-heading px-6 py-3 inline-block">
        ← Back to Quest
      </Link>
    </main>
  );
}
