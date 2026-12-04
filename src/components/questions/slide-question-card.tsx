"use client";
import { useState } from "react";
import { Markdown } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { FavoriteButton } from "@/components/common/favorite-button";

interface SQ {
  id: string;
  source: string;
  question: string;
  short: string;
  long: string;
  model: string;
  examAnswer: string;
}

const views = [
  ["short", "Kurzantwort"],
  ["long", "Ausführlich"],
  ["model", "Modell/Grafik"],
  ["examAnswer", "Klausurantwort"],
] as const;

export function SlideQuestionCard({ q, favorite, chapterTitle }: { q: SQ; favorite: boolean; chapterTitle?: string }) {
  const [view, setView] = useState<(typeof views)[number][0] | null>(null);
  return (
    <Card id={q.id} className="scroll-mt-20">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{q.id}</Badge>
            <Badge variant="secondary">{q.source}</Badge>
            {chapterTitle && <Badge variant="info">{chapterTitle}</Badge>}
          </div>
          <FavoriteButton item={{ itemType: "frage", itemKey: q.id, label: `${q.id}: ${q.question.slice(0, 80)}`, href: `/fragen#${q.id}` }} initial={favorite} />
        </div>
        <CardTitle className="pt-1 text-base leading-snug">
          <Markdown inline>{q.question}</Markdown>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {views.map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setView(view === k ? null : k)}
              className={cn("rounded-md border px-3 py-1 text-sm transition-colors", view === k ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent")}
            >
              {label}
            </button>
          ))}
        </div>
        {view === null ? (
          <p className="text-sm text-muted-foreground">Überlege zuerst selbst eine Antwort – dann aufdecken.</p>
        ) : (
          <div className="rounded-lg bg-muted/40 p-4">
            <Markdown>{q[view]}</Markdown>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
