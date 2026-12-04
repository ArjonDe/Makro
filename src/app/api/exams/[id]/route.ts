import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";

const answerValue = z.union([z.string().max(20000), z.number(), z.boolean(), z.null()]);
const schema = z.object({ answers: z.record(answerValue), remainingSec: z.number().int().min(0) });

/** Zwischenspeichern eines laufenden Versuchs (Antworten + Restzeit) */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const { id } = await params;
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  const r = await prisma.examAttempt.updateMany({ where: { id, userId, status: "IN_PROGRESS" }, data: { answers: b.answers, remainingSec: b.remainingSec } });
  if (r.count === 0) return badRequest("Versuch nicht gefunden oder bereits abgegeben");
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const { id } = await params;
  await prisma.examAttempt.deleteMany({ where: { id, userId } });
  return NextResponse.json({ ok: true });
}
