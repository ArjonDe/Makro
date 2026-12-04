import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";

const schema = z.object({
  itemType: z.enum(["glossar", "formel", "kapitel", "abschnitt", "frage", "klausur", "karte", "quiz"]),
  itemKey: z.string().min(1).max(200),
  label: z.string().max(300).default(""),
  href: z.string().startsWith("/").max(500).default("/"),
});

export async function GET() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const favorites = await prisma.favorite.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ favorites });
}

export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, schema);
  if (!b) return badRequest();
  await prisma.favorite.upsert({
    where: { userId_itemType_itemKey: { userId, itemType: b.itemType, itemKey: b.itemKey } },
    create: { userId, ...b },
    update: { label: b.label, href: b.href },
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, schema.pick({ itemType: true, itemKey: true }));
  if (!b) return badRequest();
  await prisma.favorite.deleteMany({ where: { userId, itemType: b.itemType, itemKey: b.itemKey } });
  return NextResponse.json({ ok: true });
}
