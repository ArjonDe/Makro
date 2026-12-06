// Lern-Assistent ohne Server: sucht die passendsten Stellen in den Unterlagen und stellt sie als Antwort zusammen
import { glossary } from "@/content/glossary";
import { formulas } from "@/content/formulas";
import { search, kindLabel, type SearchHit } from "./search";

export interface TutorSource {
  title: string;
  href: string;
  kind: string;
}

/** Passende Abschnitte aus den Unterlagen für eine Frage */
export function retrieve(question: string, history: string[] = []): SearchHit[] {
  let hits = search(question, { limit: 8 });
  // Folgefragen („und warum?“) mit dem vorherigen Kontext anreichern
  if (hits.length < 3 && history.length) hits = search(`${history.slice(-1)[0]} ${question}`, { limit: 8 });
  return hits;
}

export function toSources(hits: SearchHit[]): TutorSource[] {
  return hits.slice(0, 6).map((h) => ({ title: h.title, href: h.href, kind: kindLabel[h.kind] }));
}

/** Antwort aus den Unterlagen zusammenstellen: Definition, Formel und die besten Fundstellen */
export function documentAnswer(question: string, hits: SearchHit[]) {
  if (!hits.length)
    return `Zu „${question}“ habe ich in den Unterlagen nichts gefunden. Versuche es mit einem Fachbegriff (z. B. „Outputlücke“, „Haavelmo“, „Zinsparität“) oder schau ins [Glossar](/glossar).`;
  const parts: string[] = [];
  const topGlossary = hits.find((h) => h.kind === "glossar");
  if (topGlossary) {
    const g = glossary.find((x) => `/glossar/${x.slug}` === topGlossary.href);
    if (g) {
      parts.push(`### ${g.term}\n${g.definition}${g.formula ? `\n\n$$${g.formula}$$` : ""}\n\n${g.explanation}`);
      if (g.example) parts.push(`**Beispiel:** ${g.example}`);
      if (g.examNote) parts.push(`**In der Klausur:** ${g.examNote}`);
    }
  }
  const topFormula = hits.find((h) => h.kind === "formel");
  if (topFormula) {
    const f = formulas.find((x) => `/formeln/${x.slug}` === topFormula.href);
    if (f)
      parts.push(
        `### Formel ${f.code}: ${f.name}\n$$${f.latex}$$\n\n${f.variables.map((v) => `- $${v.symbol}$: ${v.meaning}`).join("\n")}\n\n**Rechenbeispiel:** ${f.example.task}\n\n${f.example.solution}`,
      );
  }
  const rest = hits.filter((h) => h !== topGlossary && h !== topFormula).slice(0, parts.length ? 2 : 3);
  for (const h of rest) parts.push(`### ${h.title}\n${h.snippet}\n\n→ [Weiterlesen](${h.href})`);
  return parts.join("\n\n");
}
