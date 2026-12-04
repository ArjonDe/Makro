import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { search, kindLabel, type SearchKind } from "@/lib/search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Suche" };

const kinds = Object.keys(kindLabel) as SearchKind[];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; typ?: string }> }) {
  const { q = "", typ } = await searchParams;
  const kind = kinds.includes(typ as SearchKind) ? (typ as SearchKind) : undefined;
  const all = q.trim() ? await search(q.slice(0, 200), { limit: 100 }) : [];
  const hits = kind ? all.filter((h) => h.kind === kind) : all;
  const counts = kinds.map((k) => [k, all.filter((h) => h.kind === k).length] as const).filter(([, n]) => n > 0);
  return (
    <div className="space-y-5">
      <PageHeader title="Volltextsuche" description="Durchsucht Kapitel, Glossar, Formeln, Folienfragen, Quizfragen und das Phillipskurven-Modul." />
      <form className="flex gap-2" action="/suche">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input name="q" defaultValue={q} placeholder="z. B. Haavelmo, Zinsparität, Outputlücke, Leistungsbilanz …" className="pl-9" autoFocus />
        </div>
        <Button type="submit">Suchen</Button>
      </form>
      {q && (
        <div className="flex flex-wrap gap-2 text-sm">
          <Link href={`/suche?q=${encodeURIComponent(q)}`} className={`rounded-md border px-3 py-1 ${!kind ? "border-primary bg-primary/10" : "hover:bg-accent"}`}>
            Alle ({all.length})
          </Link>
          {counts.map(([k, n]) => (
            <Link key={k} href={`/suche?q=${encodeURIComponent(q)}&typ=${k}`} className={`rounded-md border px-3 py-1 ${kind === k ? "border-primary bg-primary/10" : "hover:bg-accent"}`}>
              {kindLabel[k]} ({n})
            </Link>
          ))}
        </div>
      )}
      {q && hits.length === 0 && <p className="text-muted-foreground">Keine Treffer für „{q}“. Versuche einen anderen Fachbegriff oder frag den KI-Tutor.</p>}
      <div className="space-y-3">
        {hits.map((h) => (
          <Link key={h.id} href={h.href} className="block">
            <Card className="transition-colors hover:border-primary/50">
              <CardContent className="space-y-1 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="info">{kindLabel[h.kind]}</Badge>
                  {h.chapter && <Badge variant="secondary">{h.chapter}</Badge>}
                </div>
                <p className="font-medium">{h.title}</p>
                <p className="text-sm text-muted-foreground">{h.snippet}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
