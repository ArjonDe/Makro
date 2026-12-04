import { NextResponse } from "next/server";
import { z } from "zod";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { gradeAndStore, loadAttempt } from "@/lib/exams";
import { logActivity } from "@/lib/activity";
import { formatGrade, type ExamAnswers } from "@/lib/grading";

const answerValue = z.union([z.string().max(20000), z.number(), z.boolean(), z.null()]);
const schema = z.object({ answers: z.record(answerValue), remainingSec: z.number().int().min(0) });

/** Abgabe: automatische Korrektur aller geschlossenen Teilaufgaben */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const { id } = await params;
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  const a = await loadAttempt(userId, id);
  if (!a) return badRequest("Versuch nicht gefunden");
  if (a.status === "SUBMITTED") return NextResponse.json({ ok: true, alreadySubmitted: true });
  const g = await gradeAndStore(a.id, a.tasks, a.exam.maxPoints, b.answers as ExamAnswers, {}, { status: "SUBMITTED", submittedAt: new Date(), remainingSec: b.remainingSec });
  await logActivity(userId, "pruefung", `${a.exam.title}: ${g.score}/${g.max} Punkte (vorläufig ${formatGrade(g.grade)})`, `/klausuren/${a.exam.slug}/ergebnis/${a.id}`);
  return NextResponse.json({ ok: true, score: g.score, grade: g.grade });
}
