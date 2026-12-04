import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { requireUserId } from "@/lib/auth";
import { loadAttempt } from "@/lib/exams";
import { chapterTitles } from "@/content/chapters";
import { formatDateTime } from "@/lib/utils";
import { ExamResult } from "@/components/exam/exam-result";
import type { ExamAnswers, SelfScores } from "@/lib/grading";

export const metadata: Metadata = { title: "Auswertung" };
export const dynamic = "force-dynamic";

export default async function ExamResultPage({ params }: { params: Promise<{ slug: string; attemptId: string }> }) {
  const { slug, attemptId } = await params;
  const userId = await requireUserId();
  const a = await loadAttempt(userId, attemptId);
  if (!a || a.exam.slug !== slug) notFound();
  if (a.status !== "SUBMITTED") redirect(`/klausuren/${slug}/pruefung?versuch=${a.id}`);
  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        <Link href="/klausuren" className="hover:text-foreground">
          Klausuren
        </Link>{" "}
        /{" "}
        <Link href={`/klausuren/${slug}`} className="hover:text-foreground">
          {a.exam.title}
        </Link>{" "}
        / Auswertung
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Auswertung: {a.exam.title}</h1>
        {a.submittedAt && <p className="text-muted-foreground">Abgegeben am {formatDateTime(a.submittedAt)}</p>}
      </div>
      <ExamResult
        attemptId={a.id}
        slug={slug}
        title={a.exam.title}
        maxPoints={a.exam.maxPoints}
        durationMin={a.exam.durationMin}
        remainingSec={a.remainingSec}
        tasks={a.tasks}
        answers={(a.answers ?? {}) as ExamAnswers}
        initialSelf={(a.selfScores ?? {}) as SelfScores}
        chapterTitles={chapterTitles}
      />
    </div>
  );
}
