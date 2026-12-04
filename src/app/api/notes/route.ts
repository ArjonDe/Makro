import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { logActivity } from "@/lib/activity";

export async function GET(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const pageKey = new URL(req.url).searchParams.get("pageKey");
  if (pageKey) {
    const note = await prisma.note.findUnique({ where: { userId_pageKey: { userId, pageKey } } });
    return NextResponse.json({ note });
  }
  const notes = await prisma.note.findMany({ where: { userId }, orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ notes });
}

const schema = z.object({ pageKey: z.string().min(1).max(300), title: z.string().max(300), content: z.string().max(100_000) });

export async function PUT(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const body = await parseBody(req, schema);
  if (!body) return badRequest();
  const where = { userId_pageKey: { userId, pageKey: body.pageKey } };
  if (!body.content.trim()) {
    await prisma.note.deleteMany({ where: { userId, pageKey: body.pageKey } });
    return NextResponse.json({ ok: true, deleted: true });
  }
  const existed = await prisma.note.findUnique({ where, select: { id: true } });
  const note = await prisma.note.upsert({
    where,
    create: { userId, pageKey: body.pageKey, title: body.title, content: body.content },
    update: { content: body.content, title: body.title },
  });
  if (!existed) await logActivity(userId, "notiz", `Notiz: ${body.title}`, `/${body.pageKey === "dashboard" ? "" : body.pageKey}`);
  return NextResponse.json({ ok: true, updatedAt: note.updatedAt });
}

export async function DELETE(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const body = await parseBody(req, z.object({ pageKey: z.string() }));
  if (!body) return badRequest();
  await prisma.note.deleteMany({ where: { userId, pageKey: body.pageKey } });
  return NextResponse.json({ ok: true });
}
