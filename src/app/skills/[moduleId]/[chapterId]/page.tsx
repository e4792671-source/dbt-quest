import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule } from "@/lib/curriculum";

export default async function ChapterPage(
  props: PageProps<"/skills/[moduleId]/[chapterId]">,
) {
  const { moduleId, chapterId } = await props.params;
  const mod = getModule(moduleId);
  const chapter = mod?.chapters.find((c) => c.id === chapterId);
  if (!mod || !chapter) notFound();

  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      <div>
        <div className="font-heading text-sm text-[var(--xp-gold)] mb-2">{mod.title}</div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
          {chapter.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--ink-dim)] max-w-md mx-auto">{chapter.blurb}</p>
      </div>

      <div className="panel w-full max-w-md p-8">
        <p className="text-[var(--ink-dim)]">
          Skill cards for this chapter aren&apos;t written yet — this is where each
          individual skill (with its explanation, examples, and practice quest)
          will live once the content pass happens.
        </p>
      </div>

      <div className="flex gap-3">
        <Link href={`/skills/${mod.id}`} className="btn-game font-heading px-5 py-3">
          ← {mod.title}
        </Link>
        <Link href="/" className="btn-game font-heading px-5 py-3">
          Quest Home
        </Link>
      </div>
    </main>
  );
}
