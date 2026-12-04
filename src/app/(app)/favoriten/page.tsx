import Link from "next/link";
import type { Metadata } from "next";
import { Star } from "lucide-react";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { FavoriteButton, type FavoriteRef } from "@/components/common/favorite-button";

export const metadata: Metadata = { title: "Favoriten" };

const typeLabel: Record<string, string> = {
  glossar: "Begriff",
  formel: "Formel",
  kapitel: "Kapitel",
  abschnitt: "Abschnitt",
  frage: "Folienfrage",
  klausur: "Klausur",
  karte: "Karteikarte",
  quiz: "Quizfrage",
};

export default async function FavoritesPage() {
  const userId = await requireUserId();
  const favs = await prisma.favorite.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  const groups = Object.keys(typeLabel)
    .map((t) => [t, favs.filter((f) => f.itemType === t)] as const)
    .filter(([, l]) => l.length);
  return (
    <div className="space-y-6">
      <PageHeader title="Favoriten" description="Alles, was du mit dem Stern markiert hast – zum schnellen Wiederholen vor der Klausur." />
      {favs.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
          <Star className="h-8 w-8" />
          Noch keine Favoriten. Markiere Begriffe, Formeln, Abschnitte oder Fragen mit dem Stern.
        </div>
      )}
      {groups.map(([t, list]) => (
        <section key={t} className="space-y-2">
          <h2 className="text-lg font-semibold">
            {typeLabel[t]} ({list.length})
          </h2>
          <div className="grid gap-2 md:grid-cols-2">
            {list.map((f) => (
              <Card key={f.id}>
                <CardContent className="flex items-center justify-between gap-2 p-3">
                  <Link href={f.href} className="min-w-0 flex-1 truncate text-sm hover:text-primary">
                    <Badge variant="secondary" className="mr-2">
                      {typeLabel[f.itemType]}
                    </Badge>
                    {f.label}
                  </Link>
                  <FavoriteButton item={{ itemType: f.itemType as FavoriteRef["itemType"], itemKey: f.itemKey, label: f.label, href: f.href }} initial />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
