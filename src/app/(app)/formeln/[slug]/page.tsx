import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, Lightbulb } from "lucide-react";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formulaDetails, getFormula } from "@/lib/content";
import { getFavoriteSet } from "@/lib/user-data";
import { Markdown, MathBlock } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavoriteButton } from "@/components/common/favorite-button";
import { Reveal } from "@/components/common/reveal";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = await getFormula(slug);
  return { title: f ? `${f.code} ${f.name}` : "Formel" };
}

export default async function FormulaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const userId = await requireUserId();
  const [f, favs] = await Promise.all([getFormula(slug), getFavoriteSet(userId)]);
  if (!f) notFound();
  const d = formulaDetails(f);
  const [prev, next, terms] = await Promise.all([
    prisma.formula.findFirst({ where: { order: { lt: f.order } }, orderBy: { order: "desc" }, select: { slug: true, code: true, name: true } }),
    prisma.formula.findFirst({ where: { order: { gt: f.order } }, orderBy: { order: "asc" }, select: { slug: true, code: true, name: true } }),
    prisma.glossaryTerm.findMany({ where: { formulaSlugs: { has: f.slug } }, select: { slug: true, term: true } }),
  ]);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="text-sm text-muted-foreground">
        <Link href="/formeln" className="hover:text-foreground">
          Formeln
        </Link>{" "}
        / {f.code}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{f.code}</Badge>
            <Link href={`/kapitel/${f.chapter.slug}`}>
              <Badge variant="secondary">
                Kapitel {f.chapter.number}: {f.chapter.title}
              </Badge>
            </Link>
            {f.inFormelsammlung ? <Badge variant="success">steht in der Formelsammlung</Badge> : <Badge variant="warning">nicht in der Formelsammlung – auswendig lernen</Badge>}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{f.name}</h1>
        </div>
        <FavoriteButton item={{ itemType: "formel", itemKey: f.slug, label: `${f.code} ${f.name}`, href: `/formeln/${f.slug}` }} initial={favs.has(`formel:${f.slug}`)} withLabel />
      </div>

      <Card>
        <CardContent className="space-y-4 p-6">
          <MathBlock latex={f.latex} className="text-lg" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-1 pr-4">Symbol</th>
                  <th className="py-1">Bedeutung</th>
                </tr>
              </thead>
              <tbody>
                {d.variables.map((v) => (
                  <tr key={v.symbol} className="border-b last:border-0">
                    <td className="py-1.5 pr-4">
                      <Markdown inline>{`$${v.symbol}$`}</Markdown>
                    </td>
                    <td className="py-1.5">
                      <Markdown inline>{v.meaning}</Markdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rechenbeispiel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Markdown>{d.example.task}</Markdown>
          <Reveal label="Lösung anzeigen">
            <div className="rounded-lg bg-success/5 p-4">
              <Markdown>{d.example.solution}</Markdown>
            </div>
          </Reveal>
        </CardContent>
      </Card>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle className="text-base">Klausuraufgabe</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Markdown>{d.examTask.task}</Markdown>
          <Reveal label="Lösungsweg anzeigen">
            <div className="rounded-lg bg-success/5 p-4">
              <Markdown>{d.examTask.solution}</Markdown>
            </div>
          </Reveal>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4 text-destructive" /> Typische Fehler
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {f.mistakes.map((m) => (
                <li key={m}>
                  <Markdown inline>{m}</Markdown>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="border-success/30 bg-success/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4 text-success" /> Merkhilfe
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Markdown className="text-sm">{f.mnemonic}</Markdown>
          </CardContent>
        </Card>
      </div>

      {terms.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">Begriffe:</span>
          {terms.map((t) => (
            <Link key={t.slug} href={`/glossar/${t.slug}`} className="rounded-md border px-2 py-0.5 hover:bg-accent">
              {t.term}
            </Link>
          ))}
        </div>
      )}

      <div className="flex justify-between gap-2 border-t pt-4">
        {prev ? (
          <Button asChild variant="outline" size="sm">
            <Link href={`/formeln/${prev.slug}`}>← {prev.code}</Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button asChild variant="outline" size="sm">
            <Link href={`/formeln/${next.slug}`}>{next.code} →</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
