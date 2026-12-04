"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge, RelevanceBadge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { normalizeText } from "@/lib/grading";

interface Term {
  slug: string;
  term: string;
  definition: string;
  synonyms: string[];
  relevance: "HOCH" | "MITTEL" | "NIEDRIG";
  chapter: { slug: string; title: string; number: number };
}

export function GlossaryList({ terms, chapters }: { terms: Term[]; chapters: { slug: string; title: string; number: number }[] }) {
  const [q, setQ] = useState("");
  const [chapter, setChapter] = useState("alle");
  const [rel, setRel] = useState("alle");
  const filtered = useMemo(() => {
    const n = normalizeText(q);
    return terms.filter(
      (t) =>
        (chapter === "alle" || t.chapter.slug === chapter) &&
        (rel === "alle" || t.relevance === rel) &&
        (!n || normalizeText(t.term).includes(n) || t.synonyms.some((s) => normalizeText(s).includes(n)) || normalizeText(t.definition).includes(n)),
    );
  }, [terms, q, chapter, rel]);
  const groups = useMemo(() => {
    const m = new Map<string, Term[]>();
    for (const t of filtered) {
      const letter = t.term[0].toUpperCase().replace(/[ÄÖÜ]/, (c) => ({ Ä: "A", Ö: "O", Ü: "U" })[c] ?? c);
      const key = /[A-Z]/.test(letter) ? letter : "#";
      m.set(key, [...(m.get(key) ?? []), t]);
    }
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Begriff suchen (z. B. Outputlücke, KKP, NAIRU) …" className="pl-9" aria-label="Glossar durchsuchen" />
        </div>
        <Select value={chapter} onChange={(e) => setChapter(e.target.value)} className="w-56" aria-label="Kapitel">
          <option value="alle">Alle Kapitel</option>
          {chapters.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.number}. {c.title}
            </option>
          ))}
        </Select>
        <Select value={rel} onChange={(e) => setRel(e.target.value)} className="w-48" aria-label="Klausurrelevanz">
          <option value="alle">Jede Relevanz</option>
          <option value="HOCH">Relevanz hoch</option>
          <option value="MITTEL">Relevanz mittel</option>
          <option value="NIEDRIG">Relevanz niedrig</option>
        </Select>
      </div>
      <p className="text-sm text-muted-foreground">{filtered.length} Begriffe</p>
      <div className="flex flex-wrap gap-1">
        {groups.map(([l]) => (
          <a key={l} href={`#buchstabe-${l}`} className="rounded border px-2 py-0.5 text-sm hover:bg-accent">
            {l}
          </a>
        ))}
      </div>
      {groups.map(([letter, items]) => (
        <section key={letter} id={`buchstabe-${letter}`} className="scroll-mt-20 space-y-3">
          <h2 className="text-lg font-bold text-primary">{letter}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {items.map((t) => (
              <Link key={t.slug} href={`/glossar/${t.slug}`} className="group">
                <Card className="h-full transition-colors group-hover:border-primary/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base group-hover:text-primary">{t.term}</CardTitle>
                      <RelevanceBadge relevance={t.relevance} />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">K{t.chapter.number}</Badge>
                      {t.synonyms.slice(0, 3).map((s) => (
                        <Badge key={s} variant="outline">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Markdown className="line-clamp-3 text-sm text-muted-foreground">{t.definition}</Markdown>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
