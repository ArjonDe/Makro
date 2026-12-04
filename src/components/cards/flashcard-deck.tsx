"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Loader2, PartyPopper, RotateCcw } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { previewIntervals, initialState, type CardStatus, type Rating, type SrsState } from "@/lib/srs";
import { cardStatusLabel, cn } from "@/lib/utils";
import { usePrefs } from "@/store/prefs-store";

interface DeckCard {
  id: string;
  front: string;
  back: string;
  tags: string[];
  chapter: { slug: string; title: string; number: number };
  state: (Omit<SrsState, "due"> & { due: string }) | null;
}

interface DeckResponse {
  counts: Record<CardStatus | "faellig", number>;
  total: number;
  cards: DeckCard[];
}

const ratingButtons: { r: Rating; label: string; variant: "destructive" | "outline" | "default" | "success"; key: string }[] = [
  { r: 1, label: "Nochmal", variant: "destructive", key: "1" },
  { r: 2, label: "Schwer", variant: "outline", key: "2" },
  { r: 3, label: "Gut", variant: "default", key: "3" },
  { r: 4, label: "Einfach", variant: "success", key: "4" },
];

const statusVariant: Record<CardStatus, "secondary" | "warning" | "info" | "success"> = { NEU: "secondary", LERNEN: "warning", WIEDERHOLEN: "info", BEHERRSCHT: "success" };

export function FlashcardDeck({ chapters }: { chapters: { slug: string; title: string; number: number }[] }) {
  const prefs = usePrefs((s) => s.cards);
  const setPrefs = usePrefs((s) => s.setCards);
  const [mode, setMode] = useState("faellig");
  const [data, setData] = useState<DeckResponse | null>(null);
  const [queue, setQueue] = useState<DeckCard[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const load = useCallback(async () => {
    setLoading(true);
    const qs = new URLSearchParams({ chapter: prefs.chapter, tag: prefs.tag, mode });
    const r = await fetch(`/api/cards?${qs}`);
    if (r.ok) {
      const d: DeckResponse = await r.json();
      setData(d);
      setQueue(d.cards);
      setFlipped(false);
    }
    setLoading(false);
  }, [prefs.chapter, prefs.tag, mode]);

  useEffect(() => {
    void load();
  }, [load]);

  const finishSession = useCallback((n: number) => {
    if (n > 0) fetch("/api/cards", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ finish: true, reviewed: n }) }).catch(() => {});
  }, []);

  const current = queue[0];
  const state: SrsState | null = useMemo(() => {
    if (!current) return null;
    return current.state ? { ...current.state, due: new Date(current.state.due) } : initialState();
  }, [current]);
  const preview = state ? previewIntervals(state) : null;

  const rate = useCallback(
    async (rating: Rating) => {
      if (!current || saving) return;
      setSaving(true);
      try {
        const r = await fetch("/api/cards", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ flashcardId: current.id, rating }) });
        if (!r.ok) return;
        const { state: next } = (await r.json()) as { state: SrsState & { due: string } };
        const updated: DeckCard = { ...current, state: { ...next, due: String(next.due) } };
        const n = reviewed + 1;
        setReviewed(n);
        setFlipped(false);
        // Karten in der Lernphase kommen in derselben Sitzung wieder (wie bei Anki)
        const rest = queue.slice(1);
        let nextQueue = rest;
        if (next.status === "LERNEN") {
          const pos = Math.min(rest.length, rating === 1 ? 3 : 6);
          nextQueue = [...rest.slice(0, pos), updated, ...rest.slice(pos)];
        }
        setQueue(nextQueue);
        if (nextQueue.length === 0) finishSession(n);
      } finally {
        setSaving(false);
      }
    },
    [current, saving, reviewed, queue, finishSession],
  );

  // Tastatur: Leertaste = umdrehen, 1–4 = bewerten
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ["1", "2", "3", "4"].includes(e.key)) void rate(Number(e.key) as Rating);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped, rate]);

  // Filter stammen aus dem lokal gespeicherten Zustand → erst nach dem Mounten rendern (keine Hydration-Abweichung)
  if (!mounted) return null;
  const counts = data?.counts;
  const tags = [
    ["alle", "Alle Karten"],
    ["glossar", "Begriffe"],
    ["formel", "Formeln"],
    ["folienfrage", "Folienfragen"],
    ["hoch", "Hohe Klausurrelevanz"],
  ];

  return (
    <div className="space-y-5">
      {counts && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {(
            [
              ["faellig", "Fällig", "text-primary"],
              ["NEU", "Neu", ""],
              ["LERNEN", "Lernen", "text-warning"],
              ["WIEDERHOLEN", "Wiederholen", "text-primary"],
              ["BEHERRSCHT", "Beherrscht", "text-success"],
            ] as const
          ).map(([k, label, cls]) => (
            <button
              key={k}
              onClick={() => setMode(k === "faellig" ? "faellig" : `status:${k}`)}
              className={cn("rounded-lg border bg-card p-3 text-left transition-colors hover:bg-accent", (mode === k || mode === `status:${k}`) && "border-primary ring-1 ring-primary")}
            >
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={cn("text-2xl font-bold tabular-nums", cls)}>{counts[k]}</p>
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="c-chapter">Kapitel</Label>
          <Select id="c-chapter" value={prefs.chapter} onChange={(e) => setPrefs({ chapter: e.target.value })} className="w-56">
            <option value="alle">Alle Kapitel</option>
            {chapters.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.number}. {c.title}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="c-tag">Kartentyp</Label>
          <Select id="c-tag" value={prefs.tag} onChange={(e) => setPrefs({ tag: e.target.value })} className="w-56">
            {tags.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </div>
        <Button variant={mode === "faellig" ? "default" : "outline"} size="sm" onClick={() => setMode("faellig")}>
          Lernsitzung (fällig + neu)
        </Button>
        <Button variant={mode === "alle" ? "default" : "outline"} size="sm" onClick={() => setMode("alle")}>
          Alle durchgehen
        </Button>
      </div>

      {loading ? (
        <div className="flex h-72 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : !current ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
            <PartyPopper className="h-10 w-10 text-success" />
            <p className="text-lg font-semibold">{reviewed > 0 ? `Geschafft – ${reviewed} Karten wiederholt!` : "Keine Karten fällig."}</p>
            <p className="text-sm text-muted-foreground">Die nächsten Wiederholungen erscheinen automatisch, sobald sie fällig sind.</p>
            <Button variant="outline" onClick={() => void load()}>
              <RotateCcw /> Neu laden
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Brain className="h-4 w-4" />
            <span>
              {queue.length} Karten in der Warteschlange · {reviewed} bewertet
            </span>
          </div>
          <Progress value={(reviewed / Math.max(1, reviewed + queue.length)) * 100} />
          <div className="flip-card cursor-pointer select-none" onClick={() => setFlipped((f) => !f)} role="button" tabIndex={0} aria-label="Karte umdrehen">
            <div className={cn("flip-inner relative min-h-[320px]", flipped && "flipped")}>
              <Card className="flip-face absolute inset-0 flex flex-col overflow-y-auto">
                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      K{current.chapter.number} · {current.chapter.title}
                    </Badge>
                    <Badge variant={statusVariant[current.state?.status ?? "NEU"]}>{cardStatusLabel[current.state?.status ?? "NEU"]}</Badge>
                  </div>
                  <div className="flex flex-1 items-center justify-center text-center">
                    <Markdown className="text-lg">{current.front}</Markdown>
                  </div>
                  <p className="text-center text-xs text-muted-foreground">Klicken oder Leertaste zum Umdrehen</p>
                </CardContent>
              </Card>
              <Card className="flip-face flip-back absolute inset-0 overflow-y-auto">
                <CardContent className="p-6">
                  <Markdown className="mb-3 text-sm text-muted-foreground">{current.front}</Markdown>
                  <hr className="mb-3" />
                  <Markdown>{current.back}</Markdown>
                </CardContent>
              </Card>
            </div>
          </div>
          <motion.div animate={{ opacity: flipped ? 1 : 0.4 }} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ratingButtons.map((b) => (
              <Button key={b.r} variant={b.variant} disabled={!flipped || saving} onClick={() => void rate(b.r)} className="h-auto flex-col py-2">
                <span>
                  {b.label} <span className="opacity-60">({b.key})</span>
                </span>
                {preview && <span className="text-xs font-normal opacity-80">{preview[b.r]}</span>}
              </Button>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}
