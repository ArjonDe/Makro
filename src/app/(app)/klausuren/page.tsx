import Link from "next/link";
import type { Metadata } from "next";
import { ClipboardCheck, FileText } from "lucide-react";
import { getExamPapers } from "@/lib/content";
import { formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { ExamListStatus } from "@/components/exam/exam-attempts";

export const metadata: Metadata = { title: "Klausuren" };

export default async function ExamsPage() {
  const papers = await getExamPapers();
  const groups = [
    { kind: "ALTKLAUSUR", title: "Altklausuren (Original-Aufgaben mit Musterlösung)", icon: FileText },
    { kind: "PROBEKLAUSUR", title: "Probeklausuren (neu erstellt im Stil der Altklausuren)", icon: ClipboardCheck },
  ] as const;
  return (
    <div className="space-y-8">
      <PageHeader
        title="Klausuren"
        description="Schreibe Klausuren unter echten Bedingungen: 90 Minuten Timer, 90 Punkte, automatische Korrektur aller Rechen-, R/F- und Pfeilaufgaben, Selbstbewertung der offenen Teile, Note nach dem Notenschlüssel und Fehleranalyse. Laufende Versuche werden in deinem Browser gespeichert und lassen sich jederzeit fortsetzen."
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
                return (
                  <Link key={p.slug} href={`/klausuren/${p.slug}`} className="group">
                    <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-md">
                      <CardHeader>
                        <div className="flex flex-wrap gap-2">
                          {p.year && <Badge variant="secondary">{p.year}</Badge>}
                          <Badge variant="outline">
                            {p.durationMin} min · {formatNumber(p.maxPoints)} P.
                          </Badge>
                        </div>
                        <CardTitle className="pt-1 text-base group-hover:text-primary">{p.title}</CardTitle>
                        <CardDescription className="line-clamp-3">{p.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ExamListStatus slug={p.slug} />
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
