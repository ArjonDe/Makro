import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";

const schema = z.object({ slug: z.string(), restart: z.boolean().optional() });

/** Startet einen Prüfungsversuch oder setzt einen laufenden fort */
export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  const exam = await prisma.examPaper.findUnique({ where: { slug: b.slug }, select: { id: true, durationMin: true } });
  if (!exam) return badRequest("Unbekannte Klausur");
  const running = await prisma.examAttempt.findFirst({ where: { userId, examId: exam.id, status: "IN_PROGRESS" }, orderBy: { startedAt: "desc" } });
  if (running && !b.restart) return NextResponse.json({ attemptId: running.id, resumed: true });
  if (running && b.restart) await prisma.examAttempt.delete({ where: { id: running.id } });
  const a = await prisma.examAttempt.create({ data: { userId, examId: exam.id, remainingSec: exam.durationMin * 60 } });
  return NextResponse.json({ attemptId: a.id, resumed: false });
}
