import { NextResponse } from "next/server";
import { apiUserId } from "@/lib/auth";
import { unauthorized } from "@/lib/api";
import { search } from "@/lib/search";

export async function GET(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const q = new URL(req.url).searchParams.get("q") ?? "";
  const hits = await search(q.slice(0, 200), { limit: 30 });
  return NextResponse.json({ hits: hits.map(({ text: _t, ...h }) => h) });
}
