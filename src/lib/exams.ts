import "server-only";
import type { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import { gradeExam, type ExamAnswers, type SelfScores } from "./grading";
import type { ExamTask } from "@/content/types";

export async function loadAttempt(userId: string, attemptId: string) {
  const a = await prisma.examAttempt.findFirst({ where: { id: attemptId, userId }, include: { exam: true } });
  if (!a) return null;
  return { ...a, tasks: a.exam.tasks as unknown as ExamTask[] };
}

export async function gradeAndStore(attemptId: string, tasks: ExamTask[], maxPoints: number, answers: ExamAnswers, self: SelfScores, extra: Record<string, unknown> = {}) {
  const g = gradeExam({ tasks, maxPoints }, answers, self);
  await prisma.examAttempt.update({
    where: { id: attemptId },
    data: {
      ...extra,
      answers,
      selfScores: self,
      score: g.score,
      grade: g.grade,
      breakdown: { byTask: g.byTask, byChapter: g.byChapter, parts: g.parts, openPending: g.openPending } as unknown as Prisma.InputJsonValue,
    },
  });
  return g;
}
