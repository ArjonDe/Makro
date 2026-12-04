import Link from "next/link";
import type { Metadata } from "next";
import { examMeta, formulaFrequency, patterns, pointsByChapter, studyPlan, taskTypes, topicFrequency } from "@/content/examAnalysis";
import { gradingScale } from "@/content/gradingScale";
import { formatNumber, formatPercent } from "@/lib/utils";
import { formatGrade } from "@/lib/grading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { ExamShareChart, ShareBarChart } from "@/components/dashboard/charts";

export const metadata: Metadata = { title: "Klausuranalyse" };

export default function ExamAnalysisPage() {
  const sorted = [...topicFrequency].sort((a, b) => b.points - a.points);
  return (
    <div className="space-y-6">
      <PageHeader title="Klausuranalyse" description="Auswertung der Altklausuren SoSe 2022–2025: Welche Themen wie oft und mit wie vielen Punkten geprüft wurden – und was das für deine Vorbereitung heißt." />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Termin", examMeta.dateLabel],
          ["Dauer / Punkte", `${examMeta.duration} Minuten · ${examMeta.points} Punkte`],
          ["Hilfsmittel", examMeta.aids],
          ["Runden", examMeta.rounding],
        ].map(([k, v]) => (
          <Card key={k}>
            <CardContent className="space-y-1 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{k}</p>
              <p className="text-sm">{v}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Punkte je Kapitel und Jahr</CardTitle>
            <CardDescription>R/F-Aussagen den Kapiteln zugeordnet</CardDescription>
          </CardHeader>
          <CardContent>
            <ExamShareChart data={pointsByChapter} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Durchschnittlicher Anteil an der Klausur</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pointsByChapter.map((p) => (
              <Link key={p.chapter} href={`/kapitel/${p.chapter}`} className="flex items-center justify-between gap-3 rounded-md p-1 text-sm hover:bg-accent">
                <span>{p.label}</span>
                <span className="flex items-center gap-2">
                  <span className="text-muted-foreground">Ø {formatNumber(p.avg, 1)} P.</span>
                  <Badge variant="info">{formatPercent(p.share)}</Badge>
                </span>
              </Link>
            ))}
            <div className="pt-2">
              <p className="mb-1 text-sm font-semibold">Aufgabentypen</p>
              <ShareBarChart data={taskTypes.map((t) => ({ name: t.type, value: Math.round(t.share * 100) }))} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Themen nach Häufigkeit und Punkten</CardTitle>
          <CardDescription>Klick auf ein Thema öffnet die passende Lernstelle.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-2 pr-3">Thema</th>
                <th className="py-2 pr-3">Jahre</th>
                <th className="py-2 pr-3 text-right">Punkte gesamt</th>
                <th className="py-2">Priorität</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((t) => (
                <tr key={t.topic} className="border-b last:border-0">
                  <td className="py-2 pr-3">
                    <Link href={t.href} className="text-primary hover:underline">
                      {t.topic}
                    </Link>
                  </td>
                  <td className="py-2 pr-3">{t.years.join(", ")}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{t.points}</td>
                  <td className="py-2">
                    <Badge variant={t.years.length >= 2 || t.points >= 30 ? "destructive" : t.points >= 15 ? "warning" : "secondary"}>
                      {t.years.length >= 2 || t.points >= 30 ? "sehr hoch" : t.points >= 15 ? "hoch" : "mittel"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Erkannte Muster</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm">
              {patterns.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Am häufigsten benötigte Formeln</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {formulaFrequency.map((f) => (
              <div key={f.formula} className="flex items-center justify-between gap-2 text-sm">
                <span>{f.formula}</span>
                <span className="flex gap-0.5" aria-label={`${f.count} von 4 Klausuren`}>
                  {Array.from({ length: 4 }, (_, i) => (
                    <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < f.count ? "bg-primary" : "bg-muted"}`} />
                  ))}
                </span>
              </div>
            ))}
            <Link href="/formeln" className="block pt-2 text-sm text-primary hover:underline">
              Zur Formeldatenbank →
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Empfohlener Lernplan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {studyPlan.map((p) => (
              <p key={p.week}>
                <span className="font-semibold">Woche {p.week}:</span> {p.focus}
              </p>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notenschlüssel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 text-sm sm:grid-cols-4">
              {gradingScale.map((g) => (
                <div key={g.grade} className="rounded-md border p-2 text-center">
                  <p className="font-bold">{formatGrade(g.grade)}</p>
                  <p className="text-xs text-muted-foreground">ab {g.min} P.</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
