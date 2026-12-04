import type { Metadata } from "next";
import { getChapters } from "@/lib/content";
import { PageHeader } from "@/components/ui/page-header";
import { FlashcardDeck } from "@/components/cards/flashcard-deck";

export const metadata: Metadata = { title: "Karteikarten" };

export default async function CardsPage() {
  const chapters = await getChapters();
  return (
    <div>
      <PageHeader
        title="Karteikarten"
        description="Spaced Repetition wie bei Anki: Neu → Lernen → Wiederholen → Beherrscht. Bewerte jede Karte ehrlich – das System plant die nächste Wiederholung automatisch. Tastatur: Leertaste umdrehen, 1–4 bewerten."
      />
      <FlashcardDeck chapters={chapters.map((c) => ({ slug: c.slug, title: c.title, number: c.number }))} />
    </div>
  );
}
