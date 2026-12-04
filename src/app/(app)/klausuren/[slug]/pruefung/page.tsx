import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { requireUserId } from "@/lib/auth";
import { loadAttempt } from "@/lib/exams";
import { toPublicTasks } from "@/lib/exam-public";
import { ExamRunner } from "@/components/exam/exam-runner";
import type { ExamAnswers } from "@/lib/grading";

export const metadata: Metadata = { title: "Prüfungsmodus" };
export const dynamic = "force-dynamic";

export default async function ExamModePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ versuch?: string }> }) {
  const { slug } = await params;
  const { versuch } = await searchParams;
  const userId = await requireUserId();
  if (!versuch) redirect(`/klausuren/${slug}`);
  const a = await loadAttempt(userId, versuch);
  if (!a || a.exam.slug !== slug) notFound();
  if (a.status === "SUBMITTED") redirect(`/klausuren/${slug}/ergebnis/${a.id}`);
  return (
    <ExamRunner
      slug={slug}
      attemptId={a.id}
      title={a.exam.title}
      maxPoints={a.exam.maxPoints}
      tasks={toPublicTasks(a.tasks)}
      initialAnswers={(a.answers ?? {}) as ExamAnswers}
      initialRemaining={a.remainingSec}
    />
  );
}
