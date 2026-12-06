"use client";
// Klausurversuche aus dem Browser-Speicher anzeigen, fortsetzen und auswerten
import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { chapterTitles } from "@/content/chapters";
import { examPaperSync } from "@/lib/content";
import { toPublicTasks } from "@/lib/exam-public";
import { formatGrade } from "@/lib/grading";
import { formatDateTime, formatNumber } from "@/lib/utils";
import { useHydrated, useUser } from "@/store/user-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExamRunner } from "./exam-runner";
import { ExamResult } from "./exam-result";
import { StartExamButtons } from "./start-buttons";

function useAttempts(slug: string) {
  const hydrated = useHydrated();
  const exams = useUser((s) => s.exams);
  return useMemo(() => {
    const list = hydrated ? Object.values(exams).filter((a) => a.examSlug === slug).sort((a, b) => b.startedAt - a.startedAt) : [];
    return { running: list.find((a) => a.status === "IN_PROGRESS"), submitted: list.filter((a) => a.status === "SUBMITTED") };
  }, [hydrated, exams, slug]);
}

/** Status-Zeile auf der Klausurübersicht */
export function ExamListStatus({ slug }: { slug: string }) {
  const { running, submitted } = useAttempts(slug);
  const best = submitted.reduce<(typeof submitted)[number] | null>((m, a) => (a.score !== null && (!m || a.score > (m.score ?? -1)) ? a : m), null);
  return (
    <div className="space-y-1 text-sm">
      {running && <Badge variant="warning">läuft</Badge>}
      {submitted.length > 0 ? (
        <p>
          {submitted.length}× geschrieben · bestes Ergebnis <b>{formatNumber(best?.score ?? 0)} P.</b> (Note {formatGrade(best?.grade ?? 5)})
        </p>
      ) : (
        <p className="text-muted-foreground">noch nicht geschrieben</p>
      )}
    </div>
  );
}

/** Start/Fortsetzen und bisherige Versuche auf der Klausurseite */
export function ExamAttemptsPanel({ slug, maxPoints }: { slug: string; maxPoints: number }) {
  const { running, submitted } = useAttempts(slug);
  return (
    <>
      <Card>
        <CardContent className="space-y-4 p-6">
          <StartExamButtons slug={slug} hasRunning={!!running} />
          {running && (
            <p className="text-sm text-muted-foreground">
              Laufender Versuch: noch {Math.floor(running.remainingSec / 60)} Minuten, zuletzt gespeichert {formatDateTime(running.updatedAt)}.
            </p>
          )}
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
              <Link key={a.id} href={`/klausuren/${slug}/ergebnis?versuch=${a.id}`} className="flex justify-between gap-2 py-2 hover:text-primary">
                <span>{a.submittedAt ? formatDateTime(a.submittedAt) : ""}</span>
                <span className="tabular-nums">
                  {formatNumber(a.score ?? 0)} / {formatNumber(maxPoints)} P. · Note {formatGrade(a.grade ?? 5)}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </>
  );
}

function Missing({ slug, text }: { slug: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center text-muted-foreground">
      <p>{text}</p>
      <Button asChild>
        <Link href={`/klausuren/${slug}`}>Zur Klausur</Link>
      </Button>
    </div>
  );
}

/** Prüfungsmodus: lädt den Versuch aus ?versuch= */
export function ExamModeLoader({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const id = useSearchParams().get("versuch");
  const attempt = useUser((s) => (id ? s.exams[id] : undefined));
  const exam = examPaperSync(slug);
  const tasks = useMemo(() => (exam ? toPublicTasks(exam.tasks) : []), [exam]);
  // Startwerte nur einmal je Versuch festhalten (der Runner speichert selbst)
  const initial = useMemo(() => (attempt ? { answers: attempt.answers, remaining: attempt.remainingSec } : null), [attempt?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!hydrated) return null;
  if (!exam || !attempt || !initial || attempt.examSlug !== slug) return <Missing slug={slug} text="Dieser Prüfungsversuch wurde nicht gefunden." />;
  if (attempt.status === "SUBMITTED") return <Missing slug={slug} text="Dieser Versuch wurde bereits abgegeben." />;
  return <ExamRunner slug={slug} attemptId={attempt.id} title={exam.title} maxPoints={exam.maxPoints} tasks={tasks} initialAnswers={initial.answers} initialRemaining={initial.remaining} />;
}

/** Auswertung: lädt den Versuch aus ?versuch= */
export function ExamResultLoader({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const id = useSearchParams().get("versuch");
  const attempt = useUser((s) => (id ? s.exams[id] : undefined));
  const exam = examPaperSync(slug);
  if (!hydrated) return null;
  if (!exam || !attempt || attempt.examSlug !== slug) return <Missing slug={slug} text="Diese Auswertung wurde nicht gefunden." />;
  if (attempt.status !== "SUBMITTED")
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center text-muted-foreground">
        <p>Dieser Versuch läuft noch.</p>
        <Button asChild>
          <Link href={`/klausuren/${slug}/pruefung?versuch=${attempt.id}`}>Fortsetzen</Link>
        </Button>
      </div>
    );
  return (
    <div className="space-y-4">
      {attempt.submittedAt && <p className="text-muted-foreground">Abgegeben am {formatDateTime(attempt.submittedAt)}</p>}
      <ExamResult
        key={attempt.id}
        attemptId={attempt.id}
        slug={slug}
        title={exam.title}
        maxPoints={exam.maxPoints}
        durationMin={exam.durationMin}
        remainingSec={attempt.remainingSec}
        tasks={exam.tasks}
        answers={attempt.answers}
        initialSelf={attempt.selfScores}
        chapterTitles={chapterTitles}
      />
    </div>
  );
}
