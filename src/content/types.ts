// Gemeinsame Typen der Lerninhalte (Single Source of Truth für den Seed)

export type ChapterSlug =
  | "grundlagen"
  | "indikatoren"
  | "kurze-frist"
  | "mittlere-frist"
  | "lange-frist"
  | "offene-volkswirtschaft";

export interface SectionContent {
  slug: string;
  title: string;
  /** Markdown mit KaTeX ($…$ / $$…$$) */
  body: string;
  keyPoints: string[];
}

export interface ChapterContent {
  slug: ChapterSlug;
  number: number;
  title: string;
  subtitle: string;
  source: string;
  intro: string;
  objectives: string[];
  sections: SectionContent[];
  summary: string[];
  exam: { share: number; avgPoints: number; note: string };
}

export type Relevance = "HOCH" | "MITTEL" | "NIEDRIG";

export interface GlossaryEntry {
  slug: string;
  term: string;
  chapter: ChapterSlug;
  definition: string;
  explanation: string;
  example: string;
  /** LaTeX ohne $ */
  formula?: string;
  formulaSlugs?: string[];
  relevance: Relevance;
  examNote: string;
  synonyms?: string[];
}

export interface FormulaEntry {
  slug: string;
  code: string;
  name: string;
  chapter: ChapterSlug;
  latex: string;
  inFormelsammlung: boolean;
  variables: { symbol: string; meaning: string }[];
  example: { task: string; solution: string };
  examTask: { task: string; solution: string };
  mistakes: string[];
  mnemonic: string;
}

export interface SlideQuestionEntry {
  id: string;
  chapter: ChapterSlug;
  source: string;
  question: string;
  short: string;
  long: string;
  model: string;
  examAnswer: string;
}

export type QuestionKind = "MC" | "TF" | "CLOZE" | "CALC";
export type DifficultyLevel = "LEICHT" | "MITTEL" | "SCHWER";

export interface QuizQuestionEntry {
  id: string;
  chapter: ChapterSlug;
  type: QuestionKind;
  difficulty: DifficultyLevel;
  prompt: string;
  options?: string[];
  /** MC: Index; TF: boolean; CLOZE: akzeptierte Antworten; CALC: Zahl */
  answer: number | boolean | string[];
  tolerance?: number;
  unit?: string;
  explanation: string;
}

export interface FlashcardEntry {
  id: string;
  chapter: ChapterSlug;
  front: string;
  back: string;
  tags: string[];
}

// ───────────── Klausuren ─────────────

export type ExamPartKind = "numeric" | "tf" | "mc" | "arrows" | "open";

export interface NumericField {
  key: string;
  label: string;
  answer: number;
  /** absolute Toleranz */
  tolerance: number;
  unit?: string;
}

export interface ArrowCell {
  key: string;
  row: string;
  col: string;
  answer: "↑" | "↓" | "–" | "?";
}

export interface ExamPart {
  id: string;
  label: string;
  prompt: string;
  points: number;
  kind: ExamPartKind;
  fields?: NumericField[];
  tf?: boolean;
  options?: string[];
  correct?: number;
  arrows?: { rows: string[]; cols: string[]; cells: ArrowCell[] };
  /** Lösungsweg / Musterlösung (Markdown) */
  solution: string;
  /** Bewertungskriterien für offene Teilaufgaben */
  rubric?: string[];
  /** Diagramm-Preset für die Musterlösung */
  diagram?: string;
}

export interface ExamTask {
  id: string;
  number: string;
  title: string;
  chapter: ChapterSlug;
  points: number;
  intro: string;
  parts: ExamPart[];
}

export interface ExamPaperContent {
  slug: string;
  title: string;
  kind: "ALTKLAUSUR" | "PROBEKLAUSUR";
  year?: number;
  description: string;
  durationMin: number;
  maxPoints: number;
  tasks: ExamTask[];
}
