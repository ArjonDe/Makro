"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { MathBlock } from "@/components/markdown";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { normalizeText } from "@/lib/grading";

interface F {
  slug: string;
  code: string;
  name: string;
  latex: string;
  inFormelsammlung: boolean;
  chapter: { slug: string; title: string; number: number };
}

export function FormulaList({ formulas, chapters }: { formulas: F[]; chapters: { slug: string; title: string; number: number }[] }) {
  const [q, setQ] = useState("");
  const [chapter, setChapter] = useState("alle");
  const [fs, setFs] = useState("alle");
  const filtered = useMemo(() => {
    const n = normalizeText(q);
    return formulas.filter(
      (f) =>
        (chapter === "alle" || f.chapter.slug === chapter) &&
        (fs === "alle" || (fs === "ja") === f.inFormelsammlung) &&
        (!n || normalizeText(`${f.code} ${f.name}`).includes(n)),
    );
  }, [formulas, q, chapter, fs]);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Formel suchen (z. B. Multiplikator, Zinsparität) …" className="pl-9" aria-label="Formeln durchsuchen" />
        </div>
        <Select value={chapter} onChange={(e) => setChapter(e.target.value)} className="w-56" aria-label="Kapitel">
          <option value="alle">Alle Kapitel</option>
          {chapters.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.number}. {c.title}
            </option>
          ))}
        </Select>
        <Select value={fs} onChange={(e) => setFs(e.target.value)} className="w-56" aria-label="Formelsammlung">
          <option value="alle">Alle Formeln</option>
          <option value="ja">In der Formelsammlung</option>
          <option value="nein">Auswendig lernen</option>
        </Select>
      </div>
      <p className="text-sm text-muted-foreground">{filtered.length} Formeln</p>
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((f) => (
          <Link key={f.slug} href={`/formeln/${f.slug}`} className="group">
            <Card className="h-full transition-colors group-hover:border-primary/50">
              <CardHeader className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{f.code}</Badge>
                  <Badge variant="secondary">K{f.chapter.number}</Badge>
                  {f.inFormelsammlung ? <Badge variant="success">Formelsammlung</Badge> : <Badge variant="warning">auswendig</Badge>}
                </div>
                <CardTitle className="pt-1 text-base group-hover:text-primary">{f.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <MathBlock latex={f.latex} />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
