import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { initialState, schedule, type Rating, type SrsState } from "@/lib/srs";
import { logActivity } from "@/lib/activity";

const NEW_PER_SESSION = 20;

/** Lernsitzung zusammenstellen: fällige Karten zuerst, dann neue Karten */
export async function GET(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const url = new URL(req.url);
  const chapter = url.searchParams.get("chapter");
  const tag = url.searchParams.get("tag");
  const mode = url.searchParams.get("mode") ?? "faellig"; // faellig | alle | status:<STATUS>
  const now = new Date();
  const where = {
    ...(chapter && chapter !== "alle" ? { chapter: { slug: chapter } } : {}),
    ...(tag && tag !== "alle" ? { tags: { has: tag } } : {}),
  };
  const cards = await prisma.flashcard.findMany({
    where,
    include: { states: { where: { userId } }, chapter: { select: { slug: true, title: true, number: true } } },
    orderBy: { id: "asc" },
  });
  const withState = cards.map((c) => ({ ...c, state: c.states[0] ?? null }));
  let selected: typeof withState;
  if (mode === "alle") selected = withState;
  else if (mode.startsWith("status:")) {
    const st = mode.slice(7);
    selected = withState.filter((c) => (c.state?.status ?? "NEU") === st);
  } else {
    const due = withState.filter((c) => c.state && c.state.status !== "NEU" && c.state.due <= now).sort((a, b) => +a.state!.due - +b.state!.due);
    const fresh = withState.filter((c) => !c.state || c.state.status === "NEU").slice(0, NEW_PER_SESSION);
    selected = [...due, ...fresh];
  }
  const counts = { NEU: 0, LERNEN: 0, WIEDERHOLEN: 0, BEHERRSCHT: 0, faellig: 0 };
  for (const c of withState) {
    counts[c.state?.status ?? "NEU"] += 1;
    if (c.state && c.state.status !== "NEU" && c.state.due <= now) counts.faellig += 1;
  }
  return NextResponse.json({
    counts,
    total: withState.length,
    cards: selected.map((c) => ({
      id: c.id,
      front: c.front,
      back: c.back,
      tags: c.tags,
      chapter: c.chapter,
      state: c.state ? { status: c.state.status, ease: c.state.ease, interval: c.state.interval, repetitions: c.state.repetitions, lapses: c.state.lapses, step: c.state.step, due: c.state.due } : null,
    })),
  });
}

const schema = z.object({ flashcardId: z.string(), rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]) });
const finishSchema = z.object({ finish: z.literal(true), reviewed: z.number().int().min(1) });

export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const raw = await req.json().catch(() => null);
  const fin = finishSchema.safeParse(raw);
  if (fin.success) {
    await logActivity(userId, "karten", `${fin.data.reviewed} Karteikarten wiederholt`, "/karteikarten");
    return NextResponse.json({ ok: true });
  }
  const b = schema.safeParse(raw);
  if (!b.success) return badRequest();
  const { flashcardId, rating } = b.data;
  const card = await prisma.flashcard.findUnique({ where: { id: flashcardId }, select: { id: true } });
  if (!card) return badRequest("Unbekannte Karte");
  const existing = await prisma.cardState.findUnique({ where: { userId_flashcardId: { userId, flashcardId } } });
  const prev: SrsState = existing
    ? { status: existing.status, ease: existing.ease, interval: existing.interval, repetitions: existing.repetitions, lapses: existing.lapses, step: existing.step, due: existing.due }
    : initialState();
  const next = schedule(prev, rating as Rating);
  const data = { status: next.status, ease: next.ease, interval: next.interval, repetitions: next.repetitions, lapses: next.lapses, step: next.step, due: next.due, lastReview: new Date() };
  await prisma.cardState.upsert({ where: { userId_flashcardId: { userId, flashcardId } }, create: { userId, flashcardId, ...data }, update: data });
  return NextResponse.json({ state: next });
}

/** Lernstand einer Karte zurücksetzen */
export async function DELETE(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const b = await parseBody(req, z.object({ flashcardId: z.string().optional(), all: z.boolean().optional() }));
  if (!b) return badRequest();
  if (b.all) await prisma.cardState.deleteMany({ where: { userId } });
  else if (b.flashcardId) await prisma.cardState.deleteMany({ where: { userId, flashcardId: b.flashcardId } });
  return NextResponse.json({ ok: true });
}
