"use client";
import Link from "next/link";
import { ArrowRight, BookOpen, Brain, CalendarClock, ClipboardCheck, Flame, Target, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { computeStats } from "@/lib/stats";
import { examPaperSync } from "@/lib/content";
import { useHydrated, useUser } from "@/store/user-store";
import { examMeta, studyPlan } from "@/content/examAnalysis";
import { formatGrade } from "@/lib/grading";
import { formatDateTime, formatNumber, formatPercent } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FadeIn } from "@/components/common/fade-in";
import { ActivityChart, CardStatusChart, ExamScoreChart } from "@/components/dashboard/charts";

export function Dashboard() {
  const hydrated = useHydrated();
  const sections = useUser((u) => u.sections);
  const quizAttempts = useUser((u) => u.quizAttempts);
  const cardsState = useUser((u) => u.cards);
  const examsState = useUser((u) => u.exams);
  const activities = useUser((u) => u.activities);
  const name = useUser((u) => u.name);
  const lastPath = useUser((u) => u.lastPath);
  const s = useMemo(
    () => computeStats(hydrated ? { sections, quizAttempts, cards: cardsState, exams: examsState, activities } : { sections: {}, quizAttempts: [], cards: {}, exams: {}, activities: [] }),
    [hydrated, sections, quizAttempts, cardsState, examsState, activities],
  );
  const user = hydrated ? { name, lastPath } : null;
  const runningAttempt = hydrated ? Object.values(examsState).filter((e) => e.status === "IN_PROGRESS").sort((a, b) => b.updatedAt - a.updatedAt)[0] : undefined;
  const running = runningAttempt ? { ...runningAttempt, exam: { slug: runningAttempt.examSlug, title: examPaperSync(runningAttempt.examSlug)?.title ?? runningAttempt.examSlug } } : null;
  const daysLeft = Math.ceil((new Date(examMeta.date).getTime() - Date.now()) / 86_400_000);
  const week = Math.min(studyPlan.length, Math.max(1, studyPlan.length - Math.floor(daysLeft / 7)));
  const nextChapter = s.chapterStats.find((c) => c.sectionProgress < 1);
  const cardData = [
    { name: "Neu", value: s.cards.NEU },
    { name: "Lernen", value: s.cards.LERNEN },
    { name: "Wiederholen", value: s.cards.WIEDERHOLEN },
    { name: "Beherrscht", value: s.cards.BEHERRSCHT },
  ];
  const examData = [...s.exams].reverse().map((e, i) => ({ label: `#${i + 1}`, punkte: e.score ?? 0, note: e.grade ?? 5 }));

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Hallo{user?.name ? `, ${user.name}` : ""}! 👋</h1>
            <p className="text-muted-foreground">
              {daysLeft > 0 ? `Noch ${daysLeft} Tage bis zur Klausur` : "Die Klausur ist erreicht"} · {examMeta.dateLabel}
            </p>
          </div>
          {user?.lastPath && user.lastPath !== "/" && (
            <Button asChild variant="outline">
              <Link href={user.lastPath}>
                Weiterlernen, wo du aufgehört hast <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </FadeIn>

      {running && (
        <FadeIn delay={0.05}>
          <Card className="border-warning/50 bg-warning/5">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="flex items-center gap-2 text-sm">
                <ClipboardCheck className="h-4 w-4 text-warning" />
                Laufende Prüfung: <b>{running.exam.title}</b> – noch {Math.floor(running.remainingSec / 60)} Minuten
              </p>
              <Button asChild size="sm">
                <Link href={`/klausuren/${running.exam.slug}/pruefung?versuch=${running.id}`}>Fortsetzen</Link>
              </Button>
            </CardContent>
          </Card>
        </FadeIn>
      )}

      <FadeIn delay={0.1}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={BookOpen} label="Lernfortschritt" value={formatPercent(s.overallProgress)} sub={`${s.doneSections}/${s.totalSections} Abschnitte`} progress={s.overallProgress * 100} />
          <StatCard icon={Brain} label="Karteikarten fällig" value={String(s.dueCount)} sub={`${s.cards.BEHERRSCHT} von ${s.totalCards} beherrscht`} href="/karteikarten" />
          <StatCard icon={Target} label="Quiz-Trefferquote" value={s.quizAccuracy === null ? "–" : formatPercent(s.quizAccuracy)} sub={`${s.quizAnswered} Fragen beantwortet`} href="/quiz" />
          <StatCard icon={ClipboardCheck} label="Ø Note Probeklausuren" value={s.avgGrade === null ? "–" : formatGrade(s.avgGrade)} sub={`${s.exams.length} Klausur(en) geschrieben`} href="/klausuren" />
        </div>
      </FadeIn>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Fortschritt je Kapitel</CardTitle>
            <CardDescription>Abschnitte gelernt · Quiz-Trefferquote · Gewicht in der Klausur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {s.chapterStats.map((c) => (
              <Link key={c.slug} href={`/kapitel/${c.slug}`} className="block space-y-1 rounded-md p-1 hover:bg-accent/50">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium">
                    {c.number}. {c.title}
                  </span>
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    {c.accuracy !== null && <span>Quiz {formatPercent(c.accuracy)}</span>}
                    {c.examShare > 0 && <Badge variant="info">{formatPercent(c.examShare)} der Punkte</Badge>}
                    <span>
                      {c.sectionsDone}/{c.sectionsTotal}
                    </span>
                  </span>
                </div>
                <Progress value={c.sectionProgress * 100} />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarClock className="h-4 w-4" /> Dein Lernplan
            </CardTitle>
            <CardDescription>Woche {week} von {studyPlan.length} bis zur Klausur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {studyPlan.map((p) => (
              <Link
                key={p.week}
                href={p.chapter === "grundlagen" ? "/klausuren" : `/kapitel/${p.chapter}`}
                className={`block rounded-md border p-2 text-sm transition-colors hover:bg-accent ${p.week === week ? "border-primary bg-primary/5" : p.week < week ? "opacity-60" : ""}`}
              >
                <span className="font-semibold">Woche {p.week}:</span> {p.focus}
              </Link>
            ))}
            {nextChapter && (
              <Button asChild className="w-full">
                <Link href={`/kapitel/${nextChapter.slug}`}>
                  Weiter mit Kapitel {nextChapter.number} <ArrowRight />
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-success" /> Stärken
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {s.strengths.length ? (
              s.strengths.map((w) => (
                <p key={w.slug} className="flex justify-between">
                  <span>{w.title}</span>
                  <span className="font-semibold text-success">{formatPercent(w.mastery)}</span>
                </p>
              ))
            ) : (
              <p className="text-muted-foreground">Beantworte Quizfragen oder schreibe eine Probeklausur, damit Stärken sichtbar werden.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingDown className="h-4 w-4 text-destructive" /> Schwächen
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {s.weaknesses.length ? (
              s.weaknesses.map((w) => (
                <div key={w.slug} className="flex items-center justify-between gap-2">
                  <span>{w.title}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold text-destructive">{formatPercent(w.mastery)}</span>
                    <Link href={`/quiz?kapitel=${w.slug}`} className="text-xs text-primary hover:underline">
                      üben
                    </Link>
                  </span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">Noch keine Schwächen erkannt.</p>
            )}
            {s.wrongRecently > 0 && (
              <Link href="/quiz" className="block pt-1 text-xs text-primary hover:underline">
                {s.wrongRecently} Fragen zuletzt falsch beantwortet → im Quiz „Nur Fehler wiederholen“
              </Link>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Flame className="h-4 w-4 text-warning" /> Zuletzt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {s.activities.length ? (
              s.activities.slice(0, 6).map((a) => (
                <Link key={a.id} href={a.href} className="flex justify-between gap-2 hover:text-primary">
                  <span className="truncate">{a.label}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatDateTime(a.createdAt)}</span>
                </Link>
              ))
            ) : (
              <p className="text-muted-foreground">Noch keine Aktivitäten – leg los mit Kapitel 0!</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quizaktivität (14 Tage)</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityChart data={s.daily} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Karteikarten nach Status</CardTitle>
          </CardHeader>
          <CardContent>
            <CardStatusChart data={cardData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Klausurergebnisse</CardTitle>
          </CardHeader>
          <CardContent>
            {examData.length ? (
              <ExamScoreChart data={examData} />
            ) : (
              <div className="flex h-56 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                Noch keine Klausur geschrieben.
                <Button asChild size="sm" variant="outline">
                  <Link href="/klausuren">Probeklausur starten</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      {s.exams.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Letzte Klausuren</CardTitle>
          </CardHeader>
          <CardContent className="divide-y text-sm">
            {s.exams.slice(0, 5).map((e) => (
              <Link key={e.id} href={`/klausuren/${e.slug}/ergebnis/${e.id}`} className="flex justify-between gap-2 py-2 hover:text-primary">
                <span>{e.title}</span>
                <span className="tabular-nums">
                  {formatNumber(e.score ?? 0)} P. · Note {formatGrade(e.grade ?? 5)}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, progress, href }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; sub: string; progress?: number; href?: string }) {
  const body = (
    <Card className="h-full transition-shadow hover:shadow-md">
      <CardContent className="space-y-2 p-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          {label}
          <Icon className="h-4 w-4" />
        </div>
        <p className="text-3xl font-bold tabular-nums">{value}</p>
        <p className="text-xs text-muted-foreground">{sub}</p>
        {progress !== undefined && <Progress value={progress} />}
      </CardContent>
    </Card>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}
