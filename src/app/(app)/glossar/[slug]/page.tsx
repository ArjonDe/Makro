import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getGlossaryTerm } from "@/lib/content";
import { getFavoriteSet } from "@/lib/user-data";
import { Markdown, MathBlock } from "@/components/markdown";
import { Badge, RelevanceBadge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavoriteButton } from "@/components/common/favorite-button";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = await getGlossaryTerm(slug);
  return { title: t ? `${t.term} – Glossar` : "Glossar" };
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const userId = await requireUserId();
  const [t, favs] = await Promise.all([getGlossaryTerm(slug), getFavoriteSet(userId)]);
  if (!t) notFound();
  const [formulas, related] = await Promise.all([
    t.formulaSlugs.length ? prisma.formula.findMany({ where: { slug: { in: t.formulaSlugs } }, orderBy: { order: "asc" } }) : [],
    prisma.glossaryTerm.findMany({ where: { chapterId: t.chapterId, NOT: { slug: t.slug }, relevance: "HOCH" }, select: { slug: true, term: true }, take: 8, orderBy: { term: "asc" } }),
  ]);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="text-sm text-muted-foreground">
        <Link href="/glossar" className="hover:text-foreground">
          Glossar
        </Link>{" "}
        / {t.term}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{t.term}</h1>
          <div className="flex flex-wrap gap-2">
            <RelevanceBadge relevance={t.relevance} />
            <Link href={`/kapitel/${t.chapter.slug}`}>
              <Badge variant="secondary">
                Kapitel {t.chapter.number}: {t.chapter.title}
              </Badge>
            </Link>
            {t.synonyms.map((s) => (
              <Badge key={s} variant="outline">
                {s}
              </Badge>
            ))}
          </div>
        </div>
        <FavoriteButton item={{ itemType: "glossar", itemKey: t.slug, label: t.term, href: `/glossar/${t.slug}` }} initial={favs.has(`glossar:${t.slug}`)} withLabel />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Definition</CardTitle>
        </CardHeader>
        <CardContent>
          <Markdown className="text-base">{t.definition}</Markdown>
          {t.formula && <MathBlock latex={t.formula} className="mt-3 rounded-md bg-muted/50 px-3" />}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Erklärung</CardTitle>
        </CardHeader>
        <CardContent>
          <Markdown>{t.explanation}</Markdown>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Beispiel</CardTitle>
        </CardHeader>
        <CardContent>
          <Markdown>{t.example}</Markdown>
        </CardContent>
      </Card>
      <Card className="border-warning/40 bg-warning/5">
        <CardHeader>
          <CardTitle className="text-base">In der Klausur</CardTitle>
        </CardHeader>
        <CardContent>
          <Markdown>{t.examNote}</Markdown>
        </CardContent>
      </Card>
      {formulas.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Zugehörige Formeln</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {formulas.map((f) => (
              <Link key={f.slug} href={`/formeln/${f.slug}`} className="block rounded-md border p-3 hover:bg-accent">
                <p className="text-sm font-medium">
                  {f.code} · {f.name}
                </p>
                <MathBlock latex={f.latex} />
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
      {related.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Wichtige Begriffe im selben Kapitel</p>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/glossar/${r.slug}`} className="rounded-md border px-2 py-1 text-sm hover:bg-accent">
                {r.term}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
