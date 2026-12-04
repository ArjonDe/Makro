import { NextResponse } from "next/server";
import { z } from "zod";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { gradeAndStore, loadAttempt } from "@/lib/exams";
import type { ExamAnswers, SelfScores } from "@/lib/grading";

const schema = z.object({ selfScores: z.record(z.number().min(0).max(100)) });

/** Selbstbewertung offener Teilaufgaben anhand der Musterlösung → Neuberechnung von Punkten und Note */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const { id } = await params;
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  const a = await loadAttempt(userId, id);
  if (!a || a.status !== "SUBMITTED") return badRequest("Versuch nicht gefunden oder noch nicht abgegeben");
  const merged = { ...(a.selfScores as SelfScores), ...b.selfScores };
  const g = await gradeAndStore(a.id, a.tasks, a.exam.maxPoints, a.answers as ExamAnswers, merged);
  return NextResponse.json({ ok: true, score: g.score, grade: g.grade, openPending: g.openPending });
}
