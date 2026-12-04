import Link from "next/link";
import type { Metadata } from "next";
import { ClipboardCheck, FileText } from "lucide-react";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getExamPapers } from "@/lib/content";
import { formatGrade } from "@/lib/grading";
import { formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Klausuren" };

export default async function ExamsPage() {
  const userId = await requireUserId();
  const [papers, attempts] = await Promise.all([
    getExamPapers(),
    prisma.examAttempt.findMany({ where: { userId }, orderBy: { startedAt: "desc" }, select: { id: true, examId: true, status: true, score: true, grade: true } }),
  ]);
  const byExam = new Map<string, typeof attempts>();
  for (const a of attempts) byExam.set(a.examId, [...(byExam.get(a.examId) ?? []), a]);
  const groups = [
    { kind: "ALTKLAUSUR", title: "Altklausuren (Original-Aufgaben mit Musterlösung)", icon: FileText },
    { kind: "PROBEKLAUSUR", title: "Probeklausuren (neu erstellt im Stil der Altklausuren)", icon: ClipboardCheck },
  ] as const;
  return (
    <div className="space-y-8">
      <PageHeader
        title="Klausuren"
        description="Schreibe Klausuren unter echten Bedingungen: 90 Minuten Timer, 90 Punkte, automatische Korrektur aller Rechen-, R/F- und Pfeilaufgaben, Selbstbewertung der offenen Teile, Note nach dem Notenschlüssel und Fehleranalyse. Laufende Versuche werden gespeichert und lassen sich nach erneutem Login fortsetzen."
      />
      {groups.map((g) => (
        <section key={g.kind} className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <g.icon className="h-5 w-5" /> {g.title}
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {papers
              .filter((p) => p.kind === g.kind)
              .map((p) => {
                const list = byExam.get(p.id) ?? [];
                const done = list.filter((a) => a.status === "SUBMITTED");
                const best = done.reduce<number | null>((m, a) => (a.score !== null && (m === null || a.score > m) ? a.score : m), null);
                const running = list.find((a) => a.status === "IN_PROGRESS");
                return (
                  <Link key={p.slug} href={`/klausuren/${p.slug}`} className="group">
                    <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-md">
                      <CardHeader>
                        <div className="flex flex-wrap gap-2">
                          {p.year && <Badge variant="secondary">{p.year}</Badge>}
                          <Badge variant="outline">
                            {p.durationMin} min · {formatNumber(p.maxPoints)} P.
                          </Badge>
                          {running && <Badge variant="warning">läuft</Badge>}
                        </div>
                        <CardTitle className="pt-1 text-base group-hover:text-primary">{p.title}</CardTitle>
                        <CardDescription className="line-clamp-3">{p.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="text-sm">
                        {done.length > 0 ? (
                          <p>
                            {done.length}× geschrieben · bestes Ergebnis <b>{formatNumber(best ?? 0)} P.</b> (Note {formatGrade(done.find((a) => a.score === best)?.grade ?? 5)})
                          </p>
                        ) : (
                          <p className="text-muted-foreground">noch nicht geschrieben</p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
