import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { badRequest, parseBody } from "@/lib/api";

const schema = z.object({
  name: z.string().trim().max(80).optional(),
  email: z.string().email().transform((e) => e.toLowerCase().trim()),
  password: z.string().min(8).max(200),
});

export async function POST(req: Request) {
  const body = await parseBody(req, schema);
  if (!body) return badRequest("Bitte gültige E-Mail und ein Passwort mit mindestens 8 Zeichen angeben.");
  const exists = await prisma.user.findUnique({ where: { email: body.email } });
  if (exists) return NextResponse.json({ error: "Zu dieser E-Mail existiert bereits ein Konto." }, { status: 409 });
  const passwordHash = await bcrypt.hash(body.password, 12);
  await prisma.user.create({ data: { email: body.email, name: body.name || null, passwordHash } });
  return NextResponse.json({ ok: true }, { status: 201 });
}
