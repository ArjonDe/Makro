"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Clock, Loader2, Send } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatDuration, formatNumber } from "@/lib/utils";
import { useExamStore } from "@/store/exam-store";
import type { ExamAnswers } from "@/lib/grading";
import type { PublicPart, PublicTask } from "@/lib/exam-public";

const ARROW_OPTIONS = ["↑", "↓", "–", "?"] as const;
const SAVE_EVERY_MS = 15_000;

function isAnswered(part: PublicPart, answers: ExamAnswers) {
  const has = (k: string) => answers[k] !== undefined && answers[k] !== null && answers[k] !== "";
  switch (part.kind) {
    case "numeric":
      return (part.fields ?? []).every((f) => has(`${part.id}.${f.key}`));
    case "arrows":
      return (part.arrows?.cells ?? []).every((c) => has(c.key));
    default:
      return has(part.id);
  }
}

export function ExamRunner({
  slug,
  attemptId,
  title,
  maxPoints,
  tasks,
  initialAnswers,
  initialRemaining,
}: {
  slug: string;
  attemptId: string;
  title: string;
  maxPoints: number;
  tasks: PublicTask[];
  initialAnswers: ExamAnswers;
  initialRemaining: number;
}) {
  const router = useRouter();
  const { answers, remainingSec, dirty, lastSaved, init, setAnswer, tick, markSaved } = useExamStore();
  const [ready, setReady] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const submittedRef = useRef(false);

  useEffect(() => {
    init(attemptId, initialAnswers, initialRemaining);
    setReady(true);
  }, [attemptId, initialAnswers, initialRemaining, init]);

  const save = useCallback(async () => {
    const s = useExamStore.getState();
    if (!s.attemptId || submittedRef.current) return;
    try {
      const r = await fetch(`/api/exams/${s.attemptId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: s.answers, remainingSec: s.remainingSec }),
        keepalive: true,
      });
      setSaveError(!r.ok);
      if (r.ok) markSaved();
    } catch {
      setSaveError(true);
    }
  }, [markSaved]);

  const submit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    const s = useExamStore.getState();
    const r = await fetch(`/api/exams/${attemptId}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: s.answers, remainingSec: s.remainingSec }),
    });
    if (r.ok) router.replace(`/klausuren/${slug}/ergebnis/${attemptId}`);
    else {
      submittedRef.current = false;
      setSubmitting(false);
      setSaveError(true);
    }
  }, [attemptId, router, slug]);

  // Timer
  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => tick(), 1000);
    return () => clearInterval(t);
  }, [ready, tick]);

  // Automatische Abgabe bei Zeitablauf
  useEffect(() => {
    if (ready && remainingSec <= 0 && !submittedRef.current) void submit();
  }, [ready, remainingSec, submit]);

  // Regelmäßiges Speichern (Antworten und Restzeit)
  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => void save(), SAVE_EVERY_MS);
    const onHide = () => {
      if (document.visibilityState === "hidden") void save();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", save);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", save);
      void save();
    };
  }, [ready, save]);

  // Bei Änderungen zügig speichern
  useEffect(() => {
    if (!dirty) return;
    const t = setTimeout(() => void save(), 2000);
    return () => clearTimeout(t);
  }, [answers, dirty, save]);

  if (!ready) return null;

  const allParts = tasks.flatMap((t) => t.parts);
  const answeredCount = allParts.filter((p) => isAnswered(p, answers)).length;
  const lowTime = remainingSec < 10 * 60;

  return (
    <div className="space-y-6">
      <div className="sticky top-14 z-30 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
        <div className="min-w-0">
          <p className="truncate font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">
            {answeredCount}/{allParts.length} Teilaufgaben bearbeitet · {formatNumber(maxPoints)} Punkte ·{" "}
            {saveError ? <span className="text-destructive">Speichern fehlgeschlagen – Verbindung prüfen</span> : lastSaved ? `gespeichert ${lastSaved.toLocaleTimeString("de-DE")}` : "wird automatisch gespeichert"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-lg font-bold tabular-nums", lowTime ? "bg-destructive/10 text-destructive" : "bg-muted")}>
            <Clock className="h-4 w-4" />
            {formatDuration(remainingSec)}
          </span>
          <Button onClick={() => setConfirm(true)} disabled={submitting}>
            {submitting ? <Loader2 className="animate-spin" /> : <Send />}
            Abgeben
          </Button>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Aufgaben">
        {tasks.map((t) => {
          const done = t.parts.every((p) => isAnswered(p, answers));
          return (
            <a key={t.id} href={`#${t.id}`} className={cn("rounded-md border px-3 py-1 text-sm", done ? "border-success bg-success/10 text-success" : "hover:bg-accent")}>
              A{t.number} · {formatNumber(t.points)} P.
            </a>
          );
        })}
      </nav>

      <div className="rounded-lg border border-warning/40 bg-warning/5 p-3 text-sm">
        Zahlen mit Komma oder Punkt eingeben (z. B. <code>1234,56</code>). Runden: Ergebnisse auf 2, Quoten auf 4 Nachkommastellen. Offene Teilaufgaben bewertest du nach der Abgabe selbst anhand der Musterlösung.
      </div>

      {tasks.map((t) => (
        <Card key={t.id} id={t.id} className="scroll-mt-32">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>
                Aufgabe {t.number}: {t.title}
              </CardTitle>
              <Badge variant="info">{formatNumber(t.points)} Punkte</Badge>
            </div>
            {t.intro && <Markdown className="pt-2">{t.intro}</Markdown>}
          </CardHeader>
          <CardContent className="space-y-6">
            {t.parts.map((p) => (
              <div key={p.id} className="space-y-3 border-t pt-4 first:border-0 first:pt-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="font-semibold">{p.label}</span>
                    <Markdown className="flex-1">{p.prompt}</Markdown>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                    {isAnswered(p, answers) && <CheckCircle2 className="h-3.5 w-3.5 text-success" />}
                    {formatNumber(p.points)} P.
                  </span>
                </div>
                <PartInput part={p} answers={answers} setAnswer={setAnswer} />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-end">
        <Button size="lg" onClick={() => setConfirm(true)} disabled={submitting}>
          <Send /> Klausur abgeben
        </Button>
      </div>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Klausur abgeben?</DialogTitle>
            <DialogDescription>
              Du hast {answeredCount} von {allParts.length} Teilaufgaben bearbeitet. Restzeit: {formatDuration(remainingSec)}. Nach der Abgabe sind keine Änderungen mehr möglich.
            </DialogDescription>
          </DialogHeader>
          {answeredCount < allParts.length && (
            <p className="flex items-center gap-2 text-sm text-warning">
              <AlertTriangle className="h-4 w-4" /> Es sind noch Teilaufgaben offen.
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setConfirm(false)}>
              Weiterschreiben
            </Button>
            <Button
              onClick={() => {
                setConfirm(false);
                void submit();
              }}
            >
              Jetzt abgeben
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PartInput({ part, answers, setAnswer }: { part: PublicPart; answers: ExamAnswers; setAnswer: (k: string, v: ExamAnswers[string]) => void }) {
  switch (part.kind) {
    case "numeric":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {part.fields?.map((f) => {
            const k = `${part.id}.${f.key}`;
            return (
              <label key={f.key} className="space-y-1 text-sm">
                <Markdown inline className="text-sm">
                  {f.label}
                </Markdown>
                <span className="flex items-center gap-2">
                  <Input inputMode="decimal" value={(answers[k] as string) ?? ""} onChange={(e) => setAnswer(k, e.target.value)} className="max-w-[200px]" />
                  {f.unit && <span className="text-muted-foreground">{f.unit}</span>}
                </span>
              </label>
            );
          })}
        </div>
      );
    case "tf":
      return (
        <div className="flex gap-2">
          {[true, false].map((v) => (
            <Button key={String(v)} type="button" variant={answers[part.id] === v ? "default" : "outline"} onClick={() => setAnswer(part.id, v)}>
              {v ? "Richtig" : "Falsch"}
            </Button>
          ))}
        </div>
      );
    case "mc":
      return (
        <div className="grid gap-2">
          {part.options?.map((o, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setAnswer(part.id, i)}
              className={cn("flex items-start gap-2 rounded-md border p-2 text-left text-sm", answers[part.id] === i ? "border-primary bg-primary/5" : "hover:bg-accent")}
            >
              <span className="font-semibold">{String.fromCharCode(97 + i)})</span>
              <Markdown inline>{o}</Markdown>
            </button>
          ))}
        </div>
      );
    case "arrows": {
      const a = part.arrows!;
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm">
            <thead>
              <tr>
                <th />
                {a.cols.map((c) => (
                  <th key={c} className="px-2 py-1">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.rows.map((r) => (
                <tr key={r} className="border-t">
                  <td className="py-2 pr-2 text-left">{r}</td>
                  {a.cols.map((c) => {
                    const cell = a.cells.find((x) => x.row === r && x.col === c);
                    if (!cell) return <td key={c} />;
                    return (
                      <td key={c} className="px-1 py-1">
                        <div className="inline-flex rounded-md border">
                          {ARROW_OPTIONS.map((o) => (
                            <button
                              key={o}
                              type="button"
                              aria-label={`${r}, ${c}: ${o}`}
                              onClick={() => setAnswer(cell.key, o)}
                              className={cn("h-8 w-7 text-base first:rounded-l-md last:rounded-r-md", answers[cell.key] === o ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
                            >
                              {o}
                            </button>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 text-xs text-muted-foreground">↑ steigt · ↓ sinkt · – unverändert · ? unbestimmt</p>
        </div>
      );
    }
    case "open":
      return (
        <Textarea
          rows={6}
          value={(answers[part.id] as string) ?? ""}
          onChange={(e) => setAnswer(part.id, e.target.value)}
          placeholder="Deine Antwort (Stichpunkte genügen). Grafiken skizzierst du auf Papier und beschreibst hier kurz die Verschiebungen."
        />
      );
  }
}
