import type { Metadata } from "next";
import { getChapters, getGlossary } from "@/lib/content";
import { PageHeader } from "@/components/ui/page-header";
import { GlossaryList } from "@/components/common/glossary-list";

export const metadata: Metadata = { title: "Glossar" };

export default async function GlossaryPage() {
  const [terms, chapters] = await Promise.all([getGlossary(), getChapters()]);
  return (
    <div>
      <PageHeader title="Glossar" description="Alle Fachbegriffe der Vorlesung – mit Definition, Erklärung, Beispiel, Formel, Kapitelbezug und Klausurrelevanz." />
      <GlossaryList
        terms={terms.map((t) => ({ slug: t.slug, term: t.term, definition: t.definition, synonyms: t.synonyms, relevance: t.relevance, chapter: t.chapter }))}
        chapters={chapters.map((c) => ({ slug: c.slug, title: c.title, number: c.number }))}
      />
    </div>
  );
}
