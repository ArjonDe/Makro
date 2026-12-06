import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getChapters } from "@/lib/content";
import { ChapterSectionStatus } from "@/components/chapter/section-progress";
import { formatPercent } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Kapitel" };

export default async function ChaptersPage() {
  const chapters = await getChapters();
  return (
    <div>
      <PageHeader title="Kapitel" description="Die komplette Vorlesung – von den Grundlagen bis zur offenen Volkswirtschaft. Jedes Kapitel mit Einführung, Lernzielen, ausführlichen Erklärungen, Zusammenfassung, Formeln, Glossar, Folienfragen und Übungen." />
      <div className="grid gap-4 md:grid-cols-2">
        {chapters.map((c) => {
          return (
            <Link key={c.slug} href={`/kapitel/${c.slug}`} className="group">
              <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">{c.number}</span>
                    {c.examShare > 0 && <Badge variant="info">{formatPercent(c.examShare)} der Klausurpunkte</Badge>}
                  </div>
                  <CardTitle className="pt-2">{c.title}</CardTitle>
                  <CardDescription>{c.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ChapterSectionStatus chapter={c.slug} sections={c.sections.map((s) => ({ slug: s.slug, title: s.title }))} />
                  <p className="flex gap-3 text-xs text-muted-foreground">
                    <span>{c._count.formulas} Formeln</span>
                    <span>{c._count.glossary} Begriffe</span>
                    <span>{c._count.questions} Quizfragen</span>
                    <span>{c._count.flashcards} Karten</span>
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Kapitel öffnen <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
