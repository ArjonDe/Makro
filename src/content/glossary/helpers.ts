import type { ChapterSlug, GlossaryEntry, Relevance } from "../types";

export const md = String.raw;

/** Kompakter Konstruktor für Glossareinträge */
export function term(
  slug: string,
  name: string,
  chapter: ChapterSlug,
  relevance: Relevance,
  fields: {
    def: string;
    exp: string;
    ex: string;
    exam: string;
    formula?: string;
    formulas?: string[];
    syn?: string[];
  },
): GlossaryEntry {
  return {
    slug,
    term: name,
    chapter,
    relevance,
    definition: fields.def,
    explanation: fields.exp,
    example: fields.ex,
    examNote: fields.exam,
    formula: fields.formula,
    formulaSlugs: fields.formulas ?? [],
    synonyms: fields.syn ?? [],
  };
}
