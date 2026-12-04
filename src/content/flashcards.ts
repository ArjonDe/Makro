import type { FlashcardEntry } from "./types";
import { glossary } from "./glossary";
import { formulas } from "./formulas";
import { slideQuestions } from "./slideQuestions";

/**
 * Karteikarten werden aus Glossar, Formeldatenbank und Folienfragen erzeugt.
 * Die IDs sind stabil (abgeleitet aus Slug/Code), damit der Lernstand (SRS)
 * nach einem erneuten Seed erhalten bleibt.
 */
export const flashcards: FlashcardEntry[] = [
  ...glossary.map<FlashcardEntry>((g) => ({
    id: `fc-g-${g.slug}`,
    chapter: g.chapter,
    front: `**Begriff:** ${g.term}`,
    back: [g.definition, g.formula ? `$$${g.formula}$$` : "", `*Beispiel:* ${g.example}`].filter(Boolean).join("\n\n"),
    tags: ["glossar", g.relevance.toLowerCase()],
  })),
  ...formulas.map<FlashcardEntry>((f) => ({
    id: `fc-f-${f.slug}`,
    chapter: f.chapter,
    front: `**Formel (${f.code}):** ${f.name}`,
    back: [
      `$$${f.latex}$$`,
      f.variables.map((v) => `- $${v.symbol}$: ${v.meaning}`).join("\n"),
      `*Merkhilfe:* ${f.mnemonic}`,
    ].join("\n\n"),
    tags: ["formel", f.inFormelsammlung ? "formelsammlung" : "folien"],
  })),
  ...slideQuestions.map<FlashcardEntry>((q) => ({
    id: `fc-q-${q.id.toLowerCase()}`,
    chapter: q.chapter,
    front: `**Folienfrage (${q.source}):** ${q.question}`,
    back: q.examAnswer,
    tags: ["folienfrage"],
  })),
];
