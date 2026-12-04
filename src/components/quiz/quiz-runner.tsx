"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { checkQuizAnswer } from "@/lib/grading";
import { difficultyLabel, formatPercent, questionTypeLabel, shuffle } from "@/lib/utils";
import { usePrefs } from "@/store/prefs-store";
import { useQuizStore, type QuizAnswer } from "@/store/quiz-store";
import type { QuizQuestion } from "@/lib/content";
import { QuestionView } from "./question-view";

type Mode = "zufall" | "fehler" | "neu";

export function QuizRunner({ questions, chapters }: { questions: QuizQuestion[]; chapters: { slug: string; title: string; number: number }[] }) {
  const params = useSearchParams();
  const prefs = usePrefs((s) => s.quiz);
  const setPrefs = usePrefs((s) => s.setQuiz);
  const { session, start, answer, draft, goto, reset } = useQuizStore();
  const [mode, setMode] = useState<Mode>("zufall");
  const [history, setHistory] = useState<{ wrong: string[]; answered: string[] } | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const byId = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  useEffect(() => {
    setHydrated(true);
    fetch("/api/quiz")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setHistory(d))
      .catch(() => {});
  }, []);

  // Direktlink auf eine Frage (aus der Suche) oder Typ-Vorauswahl
  useEffect(() => {
    const single = params.get("frage");
    if (single && byId.has(single)) start([single], "Einzelfrage");
    const typ = params.get("typ");
    if (typ && ["MC", "TF", "CLOZE", "CALC"].includes(typ)) setPrefs({ type: typ });
    const kap = params.get("kapitel");
    if (kap) setPrefs({ chapter: kap });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const pool = useMemo(() => {
    let p = questions.filter(
      (q) => (prefs.chapter === "alle" || q.chapter === prefs.chapter) && (prefs.type === "alle" || q.type === prefs.type) && (prefs.difficulty === "alle" || q.difficulty === prefs.difficulty),
    );
    if (mode === "fehler" && history) p = p.filter((q) => history.wrong.includes(q.id));
    if (mode === "neu" && history) p = p.filter((q) => !history.answered.includes(q.id));
    return p;
  }, [questions, prefs, mode, history]);

  const begin = () => {
    const ids = shuffle(pool).slice(0, prefs.count).map((q) => q.id);
    const chapterName = prefs.chapter === "alle" ? "Alle Kapitel" : chapters.find((c) => c.slug === prefs.chapter)?.title ?? prefs.chapter;
    start(ids, `Quiz ${chapterName}`);
  };

  if (!hydrated) return null;

  // ───── Startbildschirm ─────
  if (!session || session.ids.some((id) => !byId.has(id))) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quiz zusammenstellen</CardTitle>
          <CardDescription>
            {questions.length} Fragen: Multiple Choice, Richtig/Falsch (inkl. aller R/F-Aussagen der Altklausuren), Lückentexte und Rechenaufgaben.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="q-chapter">Kapitel</Label>
              <Select id="q-chapter" value={prefs.chapter} onChange={(e) => setPrefs({ chapter: e.target.value })}>
                <option value="alle">Alle Kapitel</option>
                {chapters.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.number}. {c.title}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-type">Fragetyp</Label>
              <Select id="q-type" value={prefs.type} onChange={(e) => setPrefs({ type: e.target.value })}>
                <option value="alle">Alle Typen</option>
                {Object.entries(questionTypeLabel).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-diff">Schwierigkeit</Label>
              <Select id="q-diff" value={prefs.difficulty} onChange={(e) => setPrefs({ difficulty: e.target.value })}>
                <option value="alle">Alle Stufen</option>
                {Object.entries(difficultyLabel).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-count">Anzahl</Label>
              <Select id="q-count" value={prefs.count} onChange={(e) => setPrefs({ count: Number(e.target.value) })}>
                {[5, 10, 15, 20, 30, 50].map((n) => (
                  <option key={n} value={n}>
                    {n} Fragen
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["zufall", "Zufällig"],
                ["fehler", `Nur Fehler wiederholen${history ? ` (${history.wrong.length})` : ""}`],
                ["neu", "Nur unbeantwortete"],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <Button key={m} type="button" variant={mode === m ? "default" : "outline"} size="sm" onClick={() => setMode(m)}>
                {label}
              </Button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{pool.length} passende Fragen</p>
            <Button onClick={begin} disabled={pool.length === 0}>
              <Play /> Quiz starten
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const ids = session.ids;
  const done = ids.every((id) => session.results[id] !== undefined);
  const correctCount = ids.filter((id) => session.results[id]).length;

  // ───── Ergebnis ─────
  if (done && session.index >= ids.length) {
    const ratio = correctCount / ids.length;
    const wrongIds = ids.filter((id) => !session.results[id]);
    return (
      <Card>
        <CardHeader className="items-center text-center">
          <Trophy className="h-10 w-10 text-warning" />
          <CardTitle className="text-2xl">
            {correctCount} von {ids.length} richtig
          </CardTitle>
          <CardDescription>
            {formatPercent(ratio)} · {ratio >= 0.8 ? "Sehr gut – klausurreif!" : ratio >= 0.5 ? "Solide – wiederhole die Fehler." : "Lies die Abschnitte noch einmal und wiederhole dann."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {wrongIds.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-semibold">Falsch beantwortet:</p>
              <ul className="space-y-1 text-sm">
                {wrongIds.map((id) => {
                  const q = byId.get(id)!;
                  return (
                    <li key={id}>
                      <button className="text-left text-primary hover:underline" onClick={() => goto(ids.indexOf(id))}>
                        {q.prompt.replace(/[$*_`]/g, "").slice(0, 110)}…
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            {wrongIds.length > 0 && (
              <Button variant="outline" onClick={() => start(shuffle(wrongIds), `${session.label} – Fehler`)}>
                <RotateCcw /> Fehler wiederholen
              </Button>
            )}
            <Button onClick={reset}>Neues Quiz</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const index = Math.min(session.index, ids.length - 1);
  const q = byId.get(ids[index])!;
  const value = session.answers[q.id];
  const result = session.results[q.id];

  const submit = () => {
    if (value === undefined || value === null || value === "") return;
    const correct = checkQuizAnswer(q, value);
    answer(q.id, value, correct);
    fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "answer", questionId: q.id, answer: value }) }).catch(() => {});
    const allDone = ids.every((id) => (id === q.id ? true : session.results[id] !== undefined));
    if (allDone)
      fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "finish", total: ids.length, correct: correctCount + (correct ? 1 : 0), label: session.label }),
      }).catch(() => {});
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="info">
            Frage {index + 1}/{ids.length}
          </Badge>
          <Badge variant="outline">{questionTypeLabel[q.type]}</Badge>
          <Badge variant={q.difficulty === "SCHWER" ? "destructive" : q.difficulty === "MITTEL" ? "warning" : "success"}>{difficultyLabel[q.difficulty]}</Badge>
          <Badge variant="secondary">{q.chapterTitle}</Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={reset}>
          Quiz beenden
        </Button>
      </div>
      <Progress value={(Object.keys(session.results).filter((id) => ids.includes(id)).length / ids.length) * 100} />
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardContent className="p-5">
              <QuestionView q={q} value={value} onChange={(v: QuizAnswer) => draft(q.id, v)} result={result} />
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" onClick={() => goto(Math.max(0, index - 1))} disabled={index === 0}>
          <ArrowLeft /> Zurück
        </Button>
        {result === undefined ? (
          <Button onClick={submit} disabled={value === undefined || value === null || value === ""}>
            Antwort prüfen
          </Button>
        ) : (
          <Button onClick={() => goto(index + 1)}>
            {index + 1 >= ids.length ? "Auswertung" : "Weiter"} <ArrowRight />
          </Button>
        )}
      </div>
    </div>
  );
}
