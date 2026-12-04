"use client";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Award, BookOpen, Brain, CheckCircle2, ChevronDown, CircleDashed, RotateCcw, Target, XCircle } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { formatGrade, gradeExam, type ExamAnswers, type SelfScores } from "@/lib/grading";
import { cn, formatDuration, formatNumber, formatPercent, parseGermanNumber } from "@/lib/utils";
import type { ExamPart, ExamTask } from "@/content/types";
import { ArrowTable, CorrectAnswer, PartSolution, fmtPoints } from "./solution";

export function ExamResult({
  attemptId,
  slug,
  title,
  maxPoints,
  durationMin,
  remainingSec,
  tasks,
  answers,
  initialSelf,
  chapterTitles,
}: {
  attemptId: string;
  slug: string;
  title: string;
  maxPoints: number;
  durationMin: number;
  remainingSec: number;
  tasks: ExamTask[];
  answers: ExamAnswers;
  initialSelf: SelfScores;
  chapterTitles: Record<string, string>;
}) {
  const [self, setSelf] = useState<SelfScores>(initialSelf);
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const g = useMemo(() => gradeExam({ tasks, maxPoints }, answers, self), [tasks, maxPoints, answers, self]);
  const partResult = useMemo(() => new Map(g.parts.map((p) => [p.partId, p])), [g]);

  const updateSelf = (partId: string, value: number) => {
    const next = { ...self, [partId]: value };
    setSelf(next);
    setSaving("saving");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const r = await fetch(`/api/exams/${attemptId}/self-score`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ selfScores: next }) });
      setSaving(r.ok ? "saved" : "idle");
    }, 600);
  };

  const passed = g.grade <= 4.0;
  const chapterData = Object.entries(g.byChapter).map(([k, v]) => ({
    key: k,
    name: k === "rf" ? "Richtig/Falsch" : chapterTitles[k] ?? k,
    quote: v.max ? Math.round((v.score / v.max) * 100) : 0,
    score: v.score,
    max: v.max,
  }));
  const weak = chapterData.filter((c) => c.key !== "rf" && c.max > 0 && c.score / c.max < 0.6).sort((a, b) => a.quote - b.quote);
  const mistakes = g.parts.filter((p) => p.score < p.max - 1e-6 && (p.auto || typeof self[p.partId] === "number"));
  const usedSec = durationMin * 60 - remainingSec;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-2">
          <CardContent className="flex items-center gap-5 p-6">
            <div className={cn("flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4", passed ? "border-success text-success" : "border-destructive text-destructive")}>
              <span className="text-2xl font-bold">{formatGrade(g.grade)}</span>
              <span className="text-[10px] uppercase">Note</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold">
                {formatNumber(g.score)} / {formatNumber(g.max)} Punkte
              </p>
              <p className="text-sm text-muted-foreground">
                {passed ? "Bestanden" : "Nicht bestanden"} · {formatPercent(g.score / g.max)} · Bearbeitungszeit {formatDuration(usedSec)}
              </p>
              {g.openPending > 0 && (
                <p className="text-sm text-warning">
                  {g.openPending} offene Teilaufgabe(n) noch nicht selbst bewertet – die Note ist vorläufig (offene Teile zählen bis dahin 0 Punkte).
                </p>
              )}
              {saving !== "idle" && <p className="text-xs text-muted-foreground">{saving === "saving" ? "speichert …" : "Bewertung gespeichert"}</p>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Automatisch korrigiert</p>
            <p className="text-2xl font-bold">
              {formatNumber(g.parts.filter((p) => p.auto).reduce((s, p) => s + p.score, 0))} /{" "}
              {formatNumber(g.parts.filter((p) => p.auto).reduce((s, p) => s + p.max, 0))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Selbst bewertet</p>
            <p className="text-2xl font-bold">
              {formatNumber(g.parts.filter((p) => !p.auto).reduce((s, p) => s + p.score, 0))} /{" "}
              {formatNumber(g.parts.filter((p) => !p.auto).reduce((s, p) => s + p.max, 0))}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Punkte je Aufgabe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {g.byTask.map((t) => (
              <a key={t.taskId} href={`#${t.taskId}`} className="block space-y-1 text-sm">
                <span className="flex justify-between gap-2">
                  <span className="truncate">
                    A{t.number} {t.title}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {formatNumber(t.score)}/{formatNumber(t.max)}
                  </span>
                </span>
                <Progress value={(t.score / t.max) * 100} indicatorClassName={t.score / t.max >= 0.6 ? "bg-success" : t.score / t.max >= 0.4 ? "bg-warning" : "bg-destructive"} />
              </a>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quote je Themenbereich</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer>
              <BarChart data={chapterData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} unit=" %" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                  formatter={(v, _n, item) => [`${v} % (${formatNumber(item.payload.score)}/${formatNumber(item.payload.max)} P.)`, "Quote"]}
                />
                <Bar dataKey="quote" radius={[0, 4, 4, 0]}>
                  {chapterData.map((c) => (
                    <Cell key={c.key} fill={c.quote >= 60 ? "hsl(var(--success))" : c.quote >= 40 ? "hsl(var(--warning))" : "hsl(var(--destructive))"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Target className="h-4 w-4" /> Fehleranalyse und Empfehlungen
          </CardTitle>
          <CardDescription>Abgeleitet aus deinen Punktverlusten.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-semibold">Größte Punktverluste</p>
            {mistakes.length === 0 ? (
              <p className="text-sm text-muted-foreground">Keine Punktverluste in den bewerteten Teilen – stark!</p>
            ) : (
              <ul className="space-y-1 text-sm">
                {[...mistakes]
                  .sort((a, b) => b.max - b.score - (a.max - a.score))
                  .slice(0, 8)
                  .map((m) => {
                    const t = tasks.find((x) => x.id === m.taskId)!;
                    const p = t.parts.find((x) => x.id === m.partId)!;
                    return (
                      <li key={m.partId} className="flex justify-between gap-2">
                        <a href={`#${m.partId}`} className="truncate text-primary hover:underline">
                          A{t.number} {p.label} – {t.title}
                        </a>
                        <span className="shrink-0 text-destructive">−{formatNumber(m.max - m.score)} P.</span>
                      </li>
                    );
                  })}
              </ul>
            )}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Das solltest du jetzt tun</p>
            <ul className="space-y-2 text-sm">
              {weak.map((w) => (
                <li key={w.key} className="rounded-md border p-2">
                  <p className="font-medium">
                    {w.name}: {w.quote} %
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <Link href={`/kapitel/${w.key}`} className="inline-flex items-center gap-1 text-primary hover:underline">
                      <BookOpen className="h-3.5 w-3.5" /> Kapitel wiederholen
                    </Link>
                    <Link href={`/quiz?kapitel=${w.key}`} className="inline-flex items-center gap-1 text-primary hover:underline">
                      <Target className="h-3.5 w-3.5" /> Quiz
                    </Link>
                    <Link href="/karteikarten" className="inline-flex items-center gap-1 text-primary hover:underline">
                      <Brain className="h-3.5 w-3.5" /> Karteikarten
                    </Link>
                  </div>
                </li>
              ))}
              {g.byChapter.rf && g.byChapter.rf.max > 0 && g.byChapter.rf.score / g.byChapter.rf.max < 0.7 && (
                <li className="rounded-md border p-2">
                  R/F-Block unter 70 %: Trainiere gezielt die{" "}
                  <Link href="/quiz?typ=TF" className="text-primary hover:underline">
                    Richtig/Falsch-Aussagen
                  </Link>{" "}
                  – achte auf vertauschte Begriffe.
                </li>
              )}
              {weak.length === 0 && <li className="text-muted-foreground">Alle Themenbereiche ≥ 60 %. Schreibe als Nächstes eine weitere Probeklausur unter Zeitdruck.</li>}
              {g.openPending > 0 && <li className="text-warning">Bewerte zuerst die offenen Teilaufgaben unten, damit die Analyse vollständig ist.</li>}
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline">
          <Link href={`/klausuren/${slug}`}>
            <RotateCcw /> Klausur erneut schreiben
          </Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/klausuren">Zur Klausurübersicht</Link>
        </Button>
      </div>

      <h2 className="pt-4 text-xl font-semibold">Korrektur im Detail – {title}</h2>
      {tasks.map((t) => (
        <Card key={t.id} id={t.id} className="scroll-mt-20">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">
                Aufgabe {t.number}: {t.title}
              </CardTitle>
              <Badge variant="info">
                {formatNumber(g.byTask.find((b) => b.taskId === t.id)?.score ?? 0)} / {formatNumber(t.points)} P.
              </Badge>
            </div>
            {t.intro && <Markdown className="pt-2 text-sm">{t.intro}</Markdown>}
          </CardHeader>
          <CardContent className="space-y-6">
            {t.parts.map((p) => (
              <PartReview key={p.id} part={p} answers={answers} result={partResult.get(p.id)!} selfScore={self[p.id]} onSelf={(v) => updateSelf(p.id, v)} />
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function PartReview({
  part,
  answers,
  result,
  selfScore,
  onSelf,
}: {
  part: ExamPart;
  answers: ExamAnswers;
  result: { score: number; max: number; auto: boolean; details: Record<string, boolean> };
  selfScore: number | undefined;
  onSelf: (v: number) => void;
}) {
  const [open, setOpen] = useState(part.kind === "open" || result.score < result.max);
  const full = result.score >= result.max - 1e-6;
  const Icon = !result.auto && selfScore === undefined ? CircleDashed : full ? CheckCircle2 : result.score > 0 ? Award : XCircle;
  const color = !result.auto && selfScore === undefined ? "text-warning" : full ? "text-success" : result.score > 0 ? "text-warning" : "text-destructive";
  return (
    <div id={part.id} className="scroll-mt-20 space-y-3 border-t pt-4 first:border-0 first:pt-0">
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-2">
          <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", color)} />
          <span className="font-semibold">{part.label}</span>
          <Markdown className="flex-1 text-sm">{part.prompt}</Markdown>
        </div>
        <span className={cn("shrink-0 text-sm font-semibold tabular-nums", color)}>
          {formatNumber(result.score)}/{formatNumber(result.max)}
        </span>
      </div>

      <div className="rounded-md bg-muted/50 p-3 text-sm">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deine Antwort</p>
        <GivenAnswer part={part} answers={answers} details={result.details} />
      </div>

      {part.kind === "open" && (
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-primary/40 bg-primary/5 p-3 text-sm">
          <span className="font-medium">Selbstbewertung nach Musterlösung:</span>
          <Input
            type="text"
            inputMode="decimal"
            className="h-8 w-20"
            defaultValue={selfScore !== undefined ? String(selfScore).replace(".", ",") : ""}
            placeholder="0"
            onBlur={(e) => {
              const n = parseGermanNumber(e.target.value);
              if (n !== null) onSelf(Math.min(part.points, Math.max(0, Math.round(n * 2) / 2)));
            }}
            aria-label="Selbst vergebene Punkte"
          />
          <span>von {fmtPoints(part.points)}</span>
          <div className="flex gap-1">
            {[0, 0.5, 1].map((f) => (
              <Button key={f} type="button" size="sm" variant="outline" onClick={() => onSelf(Math.round(part.points * f * 2) / 2)}>
                {f === 0 ? "0" : f === 1 ? "voll" : "halb"}
              </Button>
            ))}
          </div>
        </div>
      )}

      <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 text-sm text-primary hover:underline">
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        {open ? "Lösung ausblenden" : "Lösung anzeigen"}
      </button>
      {open && <PartSolution part={part} showAnswer={part.kind !== "arrows"} />}
    </div>
  );
}

function GivenAnswer({ part, answers, details }: { part: ExamPart; answers: ExamAnswers; details: Record<string, boolean> }) {
  switch (part.kind) {
    case "numeric":
      return (
        <table className="w-full">
          <tbody>
            {part.fields?.map((f) => {
              const v = answers[`${part.id}.${f.key}`];
              const ok = details[f.key];
              return (
                <tr key={f.key}>
                  <td className="py-0.5 pr-3">
                    <Markdown inline>{f.label}</Markdown>
                  </td>
                  <td className={cn("py-0.5 text-right tabular-nums", ok ? "text-success" : "text-destructive")}>
                    {v === undefined || v === "" ? "–" : String(v)}
                    {!ok && <span className="ml-2 text-xs text-muted-foreground">(richtig: {formatNumber(f.answer, 4)})</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    case "tf": {
      const v = answers[part.id];
      return (
        <p className={details[part.id] ? "text-success" : "text-destructive"}>
          {v === undefined || v === null ? "keine Antwort" : v ? "Richtig" : "Falsch"}
          {!details[part.id] && <span className="ml-2 text-xs text-muted-foreground">(korrekt: {part.tf ? "Richtig" : "Falsch"})</span>}
        </p>
      );
    }
    case "mc": {
      const v = answers[part.id];
      return (
        <div className={details[part.id] ? "text-success" : "text-destructive"}>
          {v === undefined || v === null ? "keine Antwort" : <Markdown inline>{part.options?.[Number(v)] ?? ""}</Markdown>}
          {!details[part.id] && (
            <div className="mt-1 text-xs text-muted-foreground">
              korrekt: <CorrectAnswer part={part} />
            </div>
          )}
        </div>
      );
    }
    case "arrows":
      return <ArrowTable part={part} given={answers} details={details} />;
    case "open": {
      const v = answers[part.id];
      return v ? <p className="whitespace-pre-wrap">{String(v)}</p> : <p className="text-muted-foreground">keine Antwort</p>;
    }
  }
}
