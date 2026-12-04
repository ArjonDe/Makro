import type { ChapterSlug, FormulaEntry } from "../types";

export const md = String.raw;

type V = [symbol: string, meaning: string];

/** Kompakter Konstruktor für Formeleinträge (slug = Code in Kleinbuchstaben) */
export function formula(
  code: string,
  name: string,
  chapter: ChapterSlug,
  latex: string,
  inFormelsammlung: boolean,
  vars: V[],
  example: [task: string, solution: string],
  examTask: [task: string, solution: string],
  mistakes: string[],
  mnemonic: string,
): FormulaEntry {
  return {
    slug: code.toLowerCase(),
    code,
    name,
    chapter,
    latex,
    inFormelsammlung,
    variables: vars.map(([symbol, meaning]) => ({ symbol, meaning })),
    example: { task: example[0], solution: example[1] },
    examTask: { task: examTask[0], solution: examTask[1] },
    mistakes,
    mnemonic,
  };
}
