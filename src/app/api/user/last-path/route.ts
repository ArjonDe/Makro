import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";

export async function GET() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { lastPath: true } });
  return NextResponse.json({ path: u?.lastPath ?? null });
}

const schema = z.object({ path: z.string().startsWith("/").max(500) });

export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const body = await parseBody(req, schema);
  if (!body) return badRequest();
  await prisma.user.update({ where: { id: userId }, data: { lastPath: body.path } });
  return NextResponse.json({ ok: true });
}
