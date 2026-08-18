import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule } from "@/lib/curriculum";
import { getLesson } from "@/lib/lessons";
import LockGate from "@/components/LockGate";
import ChapterContent from "@/components/ChapterContent";

export default async function ChapterPage(
  props: PageProps<"/skills/[moduleId]/[chapterId]">,
) {
  const { moduleId, chapterId } = await props.params;
  const mod = getModule(moduleId);
  const chapter = mod?.chapters.find((c) => c.id === chapterId);
  if (!mod || !chapter) notFound();

  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-10">
      <div className="text-center">
        <div className="font-heading text-sm mb-2" style={{ color: mod.color }}>
          {mod.title}
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
          {chapter.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--ink-dim)] max-w-md mx-auto">
          {chapter.blurb}
        </p>
      </div>

      <LockGate moduleId={mod.id} moduleTitle={mod.title}>
        <ChapterContent
          lesson={getLesson(mod.id, chapter.id)}
          questions={chapter.questions}
          accent={mod.color}
        />
      </LockGate>

      <div className="flex gap-3">
        <Link href={`/skills/${mod.id}`} className="btn-game font-heading px-5 py-3">
          ← {mod.title}
        </Link>
        <Link href="/" className="btn-game font-heading px-5 py-3">
          Quest Home
        </Link>
      </div>

      <a
        href="/crisis"
        className="text-sm text-[var(--crisis-red)] underline underline-offset-4"
      >
        Need help right now? Tap here.
      </a>
    </main>
  );
}
