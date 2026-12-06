"use client";
// Karteikarten-Sitzung im Browser (ersetzt /api/cards)
import { chaptersSync, flashcards } from "./content";
import { initialState, schedule, type CardStatus, type Rating, type SrsState } from "./srs";
import { useUser, type StoredCardState } from "@/store/user-store";

const NEW_PER_SESSION = 20;

export interface DeckCard {
  id: string;
  front: string;
  back: string;
  tags: string[];
  chapter: { slug: string; title: string; number: number };
  state: (Omit<SrsState, "due"> & { due: string }) | null;
}

export interface DeckResponse {
  counts: Record<CardStatus | "faellig", number>;
  total: number;
  cards: DeckCard[];
}

const toSrs = (s: StoredCardState): SrsState => ({ status: s.status, ease: s.ease, interval: s.interval, repetitions: s.repetitions, lapses: s.lapses, step: s.step, due: new Date(s.due) });

export function loadDeck(chapter: string, tag: string, mode: string): DeckResponse {
  const now = Date.now();
  const states = useUser.getState().cards;
  const chapters = new Map(chaptersSync().map((c) => [c.slug, { slug: c.slug, title: c.title, number: c.number }]));
  const withState = flashcards
    .filter((c) => (chapter === "alle" || c.chapter === chapter) && (tag === "alle" || c.tags.includes(tag)))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((c) => ({ ...c, st: states[c.id] ?? null }));
  let selected: typeof withState;
  if (mode === "alle") selected = withState;
  else if (mode.startsWith("status:")) {
    const st = mode.slice(7);
    selected = withState.filter((c) => (c.st?.status ?? "NEU") === st);
  } else {
    const due = withState.filter((c) => c.st && c.st.status !== "NEU" && c.st.due <= now).sort((a, b) => a.st!.due - b.st!.due);
    const fresh = withState.filter((c) => !c.st || c.st.status === "NEU").slice(0, NEW_PER_SESSION);
    selected = [...due, ...fresh];
  }
  const counts = { NEU: 0, LERNEN: 0, WIEDERHOLEN: 0, BEHERRSCHT: 0, faellig: 0 };
  for (const c of withState) {
    counts[c.st?.status ?? "NEU"] += 1;
    if (c.st && c.st.status !== "NEU" && c.st.due <= now) counts.faellig += 1;
  }
  return {
    counts,
    total: withState.length,
    cards: selected.map((c) => ({
      id: c.id,
      front: c.front,
      back: c.back,
      tags: c.tags,
      chapter: chapters.get(c.chapter)!,
      state: c.st ? { ...toSrs(c.st), due: new Date(c.st.due).toISOString() } : null,
    })),
  };
}

export function rateCard(id: string, rating: Rating): SrsState {
  const st = useUser.getState();
  const prev = st.cards[id] ? toSrs(st.cards[id]) : initialState();
  const next = schedule(prev, rating);
  st.setCard(id, { ...next, due: next.due.getTime(), lastReview: Date.now() });
  return next;
}

export function finishCardSession(n: number) {
  if (n > 0) useUser.getState().logActivity("karten", `${n} Karteikarten wiederholt`, "/karteikarten");
}
