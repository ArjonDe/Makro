import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getExamPaper } from "@/lib/content";
import { getFavoriteSet } from "@/lib/user-data";
import { formatGrade } from "@/lib/grading";
import { formatDateTime, formatNumber } from "@/lib/utils";
import { chapterTitles } from "@/content/chapters";
import { Markdown } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavoriteButton } from "@/components/common/favorite-button";
import { Reveal } from "@/components/common/reveal";
import { PartSolution } from "@/components/exam/solution";
import { StartExamButtons } from "@/components/exam/start-buttons";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = await getExamPaper(slug);
  return { title: e?.title ?? "Klausur" };
}

export default async function ExamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const userId = await requireUserId();
  const [exam, favs] = await Promise.all([getExamPaper(slug), getFavoriteSet(userId)]);
  if (!exam) notFound();
  const attempts = await prisma.examAttempt.findMany({ where: { userId, examId: exam.id }, orderBy: { startedAt: "desc" } });
  const running = attempts.find((a) => a.status === "IN_PROGRESS");
  const submitted = attempts.filter((a) => a.status === "SUBMITTED");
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
        <FavoriteButton item={{ itemType: "klausur", itemKey: exam.slug, label: exam.title, href: `/klausuren/${exam.slug}` }} initial={favs.has(`klausur:${exam.slug}`)} withLabel />
      </div>

      <Card>
        <CardContent className="space-y-4 p-6">
          <StartExamButtons slug={exam.slug} hasRunning={!!running} />
          {running && <p className="text-sm text-muted-foreground">Laufender Versuch: noch {Math.floor(running.remainingSec / 60)} Minuten, zuletzt gespeichert {formatDateTime(running.updatedAt)}.</p>}
          <p className="text-sm text-muted-foreground">Tipp: Schreibe zuerst unter Zeitdruck und sieh dir erst danach die Lösungen an.</p>
        </CardContent>
      </Card>

      {submitted.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Deine Versuche</CardTitle>
          </CardHeader>
          <CardContent className="divide-y text-sm">
            {submitted.map((a) => (
              <Link key={a.id} href={`/klausuren/${exam.slug}/ergebnis/${a.id}`} className="flex justify-between gap-2 py-2 hover:text-primary">
                <span>{a.submittedAt ? formatDateTime(a.submittedAt) : ""}</span>
                <span className="tabular-nums">
                  {formatNumber(a.score ?? 0)} / {formatNumber(exam.maxPoints)} P. · Note {formatGrade(a.grade ?? 5)}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}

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
