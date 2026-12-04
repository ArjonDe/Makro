import { Suspense } from "react";
import type { Metadata } from "next";
import { getChapters, getQuizQuestions } from "@/lib/content";
import { PageHeader } from "@/components/ui/page-header";
import { QuizRunner } from "@/components/quiz/quiz-runner";

export const metadata: Metadata = { title: "Quiz" };

export default async function QuizPage() {
  const [questions, chapters] = await Promise.all([getQuizQuestions(), getChapters()]);
  return (
    <div>
      <PageHeader title="Quiz" description="Multiple Choice, Richtig/Falsch, Lückentexte und Rechenaufgaben in drei Schwierigkeitsstufen. Jede Antwort wird gespeichert – „Nur Fehler wiederholen“ holt gezielt deine Schwachstellen zurück." />
      <Suspense fallback={null}>
        <QuizRunner questions={questions} chapters={chapters.map((c) => ({ slug: c.slug, title: c.title, number: c.number }))} />
      </Suspense>
    </div>
  );
}
