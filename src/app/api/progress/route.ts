import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { logActivity } from "@/lib/activity";

export async function GET() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const rows = await prisma.sectionProgress.findMany({ where: { userId, completed: true }, select: { sectionKey: true } });
  return NextResponse.json({ completed: rows.map((r) => r.sectionKey) });
}

const schema = z.object({ sectionKey: z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+$/), completed: z.boolean(), label: z.string().max(300).optional() });

export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  if (b.completed) {
    await prisma.sectionProgress.upsert({
      where: { userId_sectionKey: { userId, sectionKey: b.sectionKey } },
      create: { userId, sectionKey: b.sectionKey, completed: true },
      update: { completed: true },
    });
    const [chapter, section] = b.sectionKey.split("/");
    await logActivity(userId, "abschnitt", `Abschnitt gelernt: ${b.label ?? section}`, `/kapitel/${chapter}#${section}`);
  } else {
    await prisma.sectionProgress.deleteMany({ where: { userId, sectionKey: b.sectionKey } });
  }
  return NextResponse.json({ ok: true });
}
