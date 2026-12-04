import { NextResponse } from "next/server";
import type { ZodSchema } from "zod";

export function unauthorized() {
  return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
}

export function badRequest(message = "Ungültige Anfrage") {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function parseBody<T>(req: Request, schema: ZodSchema<T>): Promise<T | null> {
  try {
    const json = await req.json();
    const r = schema.safeParse(json);
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}
