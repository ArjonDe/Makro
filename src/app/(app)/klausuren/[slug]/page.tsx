import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { examPapersSync, getExamPaper } from "@/lib/content";
import { formatNumber } from "@/lib/utils";
import { chapterTitles } from "@/content/chapters";
import { Markdown } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavoriteButton } from "@/components/common/favorite-button";
import { Reveal } from "@/components/common/reveal";
import { PartSolution } from "@/components/exam/solution";
import { ExamAttemptsPanel } from "@/components/exam/exam-attempts";

export const dynamicParams = false;
export function generateStaticParams() {
  return examPapersSync().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = await getExamPaper(slug);
  return { title: e?.title ?? "Klausur" };
}

export default async function ExamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exam = await getExamPaper(slug);
  if (!exam) notFound();
  return (
    <div className="space-y-6">
      <div className="text-sm text-muted-foreground">
        <Link href="/klausuren" className="hover:text-foreground">
          Klausuren
        </Link>{" "}
        / {exam.title}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant={exam.kind === "ALTKLAUSUR" ? "secondary" : "info"}>{exam.kind === "ALTKLAUSUR" ? "Altklausur" : "Probeklausur"}</Badge>
            <Badge variant="outline">
              {exam.durationMin} Minuten · {formatNumber(exam.maxPoints)} Punkte · {exam.tasks.length} Aufgaben
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{exam.title}</h1>
          <p className="max-w-3xl text-muted-foreground">{exam.description}</p>
        </div>
        <FavoriteButton item={{ itemType: "klausur", itemKey: exam.slug, label: exam.title, href: `/klausuren/${exam.slug}` }} withLabel />
      </div>

      <ExamAttemptsPanel slug={exam.slug} maxPoints={exam.maxPoints} />

      <h2 className="text-xl font-semibold">Aufgaben und Musterlösungen</h2>
      {exam.tasks.map((t) => (
        <Card key={t.id}>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">
                Aufgabe {t.number}: {t.title}
              </CardTitle>
              <div className="flex gap-2">
                <Badge variant="secondary">{chapterTitles[t.chapter]}</Badge>
                <Badge variant="info">{formatNumber(t.points)} P.</Badge>
              </div>
            </div>
            {t.intro && <Markdown className="pt-2">{t.intro}</Markdown>}
          </CardHeader>
          <CardContent className="space-y-5">
            {t.parts.map((p) => (
              <div key={p.id} className="space-y-2 border-t pt-4 first:border-0 first:pt-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="font-semibold">{p.label}</span>
                    <Markdown className="flex-1">{p.prompt}</Markdown>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatNumber(p.points)} P.</span>
                </div>
                {p.kind === "mc" && p.options && (
                  <ol className="list-[lower-alpha] space-y-1 pl-8 text-sm">
                    {p.options.map((o, i) => (
                      <li key={i}>
                        <Markdown inline>{o}</Markdown>
                      </li>
                    ))}
                  </ol>
                )}
                <Reveal label="Lösung anzeigen">
                  <PartSolution part={p} />
                </Reveal>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
