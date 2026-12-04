import type { Metadata } from "next";
import { requireUserId } from "@/lib/auth";
import { getChapters, getSlideQuestions } from "@/lib/content";
import { getFavoriteSet } from "@/lib/user-data";
import { PageHeader } from "@/components/ui/page-header";
import { SlideQuestionCard } from "@/components/questions/slide-question-card";

export const metadata: Metadata = { title: "Folienfragen" };

export default async function SlideQuestionsPage() {
  const userId = await requireUserId();
  const [qs, chapters, favs] = await Promise.all([getSlideQuestions(), getChapters(), getFavoriteSet(userId)]);
  return (
    <div>
      <PageHeader
        title="Fragen aus den Folien"
        description={`Alle ${qs.length} Fragen, die in den Vorlesungsfolien gestellt werden – jeweils mit Kurzantwort, ausführlicher Erklärung, Modellbezug und einer Musterantwort in Klausurqualität. Jede Frage gibt es auch als Karteikarte.`}
      />
      <div className="mb-6 flex flex-wrap gap-2 text-sm">
        {chapters
          .filter((c) => qs.some((q) => q.chapter.slug === c.slug))
          .map((c) => (
            <a key={c.slug} href={`#kap-${c.slug}`} className="rounded-md border px-3 py-1 hover:bg-accent">
              {c.number}. {c.title}
            </a>
          ))}
      </div>
      <div className="space-y-8">
        {chapters.map((c) => {
          const list = qs.filter((q) => q.chapter.slug === c.slug);
          if (!list.length) return null;
          return (
            <section key={c.slug} id={`kap-${c.slug}`} className="scroll-mt-20 space-y-4">
              <h2 className="text-xl font-semibold">
                Kapitel {c.number}: {c.title}
              </h2>
              {list.map((q) => (
                <SlideQuestionCard key={q.id} q={q} favorite={favs.has(`frage:${q.id}`)} />
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}
