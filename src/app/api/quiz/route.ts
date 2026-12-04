import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { checkQuizAnswer } from "@/lib/grading";
import { logActivity } from "@/lib/activity";
import type { QuizQuestionEntry } from "@/content/types";

const answerSchema = z.object({ action: z.literal("answer"), questionId: z.string(), answer: z.union([z.string(), z.number(), z.boolean(), z.null()]) });
const finishSchema = z.object({ action: z.literal("finish"), total: z.number().int().min(1), correct: z.number().int().min(0), label: z.string().max(200) });
const schema = z.discriminatedUnion("action", [answerSchema, finishSchema]);

export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  if (b.action === "finish") {
    await logActivity(userId, "quiz", `${b.label}: ${b.correct}/${b.total} richtig`, "/quiz");
    return NextResponse.json({ ok: true });
  }
  const q = await prisma.question.findUnique({ where: { id: b.questionId } });
  if (!q) return badRequest("Unbekannte Frage");
  const correct = checkQuizAnswer({ type: q.type, answer: q.answer as QuizQuestionEntry["answer"], tolerance: q.tolerance ?? undefined }, b.answer);
  await prisma.quizAttempt.create({ data: { userId, questionId: q.id, correct, answer: b.answer ?? "" } });
  return NextResponse.json({ correct, answer: q.answer, explanation: q.explanation });
}

/** Fragen-IDs, die zuletzt falsch beantwortet wurden (für „Fehler wiederholen“) */
export async function GET() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const attempts = await prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, select: { questionId: true, correct: true } });
  const latest = new Map<string, boolean>();
  for (const a of attempts) if (!latest.has(a.questionId)) latest.set(a.questionId, a.correct);
  return NextResponse.json({
    wrong: [...latest].filter(([, c]) => !c).map(([id]) => id),
    answered: [...latest.keys()],
  });
}
