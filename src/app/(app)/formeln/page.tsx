import type { Metadata } from "next";
import { getChapters, getFormulas } from "@/lib/content";
import { PageHeader } from "@/components/ui/page-header";
import { FormulaList } from "@/components/common/formula-list";

export const metadata: Metadata = { title: "Formeldatenbank" };

export default async function FormulasPage() {
  const [formulas, chapters] = await Promise.all([getFormulas(), getChapters()]);
  return (
    <div>
      <PageHeader
        title="Formeldatenbank"
        description="Alle Formeln der Vorlesung mit Variablen, Rechenbeispiel, Klausuraufgabe mit Lösungsweg, typischen Fehlern und Merkhilfen. Markiert, ob die Formel in der gestellten Formelsammlung steht."
      />
      <FormulaList
        formulas={formulas.map((f) => ({ slug: f.slug, code: f.code, name: f.name, latex: f.latex, inFormelsammlung: f.inFormelsammlung, chapter: f.chapter }))}
        chapters={chapters.map((c) => ({ slug: c.slug, title: c.title, number: c.number }))}
      />
    </div>
  );
}
