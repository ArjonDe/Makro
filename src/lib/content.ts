// Lesezugriff auf die Lerninhalte – direkt aus src/content (keine Datenbank nötig)
import {
  chapters as chapterContent,
  examPapers,
  flashcards,
  formulas as formulaContent,
  glossary as glossaryContent,
  quizQuestions,
  slideQuestions as slideContent,
} from "@/content";
import type { ChapterSlug, ExamTask, FormulaEntry, QuizQuestionEntry } from "@/content/types";

type ChapterRef = { slug: ChapterSlug; title: string; number: number };

const sortedChapters = [...chapterContent].sort((a, b) => a.number - b.number);
const chapterRef = new Map<string, ChapterRef>(sortedChapters.map((c) => [c.slug, { slug: c.slug, title: c.title, number: c.number }]));
const ref = (slug: string) => {
  const c = chapterRef.get(slug);
  if (!c) throw new Error(`Unbekanntes Kapitel: ${slug}`);
  return c;
};
const byTerm = <T extends { term: string }>(a: T, b: T) => a.term.localeCompare(b.term, "de");

const glossaryRows = glossaryContent
  .map((g) => ({
    ...g,
    id: g.slug,
    chapterId: g.chapter,
    formula: g.formula ?? null,
    formulaSlugs: g.formulaSlugs ?? [],
    synonyms: g.synonyms ?? [],
    chapter: ref(g.chapter),
  }))
  .sort(byTerm);

const formulaRows = formulaContent.map((f, order) => ({ ...f, id: f.slug, order, chapterId: f.chapter, chapter: ref(f.chapter) }));

const slideRows = [...slideContent].sort((a, b) => a.id.localeCompare(b.id, "de", { numeric: true })).map((q) => ({ ...q, chapterId: q.chapter, chapter: ref(q.chapter) }));

export type QuizQuestion = QuizQuestionEntry & { chapterTitle: string };
const quizRows: QuizQuestion[] = quizQuestions.map((q) => ({ ...q, options: q.options ?? [], chapterTitle: ref(q.chapter).title }));

const chapterRows = sortedChapters.map((c) => ({
  id: c.slug,
  slug: c.slug,
  number: c.number,
  title: c.title,
  subtitle: c.subtitle,
  source: c.source,
  intro: c.intro,
  objectives: c.objectives,
  summary: c.summary,
  examShare: c.exam.share,
  examAvgPoints: c.exam.avgPoints,
  examNote: c.exam.note,
  sections: c.sections.map((s, order) => ({ ...s, order })),
  _count: {
    questions: quizQuestions.filter((q) => q.chapter === c.slug).length,
    flashcards: flashcards.filter((q) => q.chapter === c.slug).length,
    formulas: formulaContent.filter((q) => q.chapter === c.slug).length,
    glossary: glossaryContent.filter((q) => q.chapter === c.slug).length,
  },
}));

export async function getChapters() {
  return chapterRows;
}
export function chaptersSync() {
  return chapterRows;
}

export async function getChapter(slug: string) {
  const c = chapterRows.find((x) => x.slug === slug);
  if (!c) return null;
  return {
    ...c,
    glossary: glossaryRows.filter((g) => g.chapterId === slug),
    formulas: formulaRows.filter((f) => f.chapterId === slug),
    slideQuestions: slideRows.filter((q) => q.chapterId === slug),
    questions: quizRows.filter((q) => q.chapter === slug),
    flashcards: flashcards.filter((f) => f.chapter === slug),
  };
}

export async function getGlossary() {
  return glossaryRows;
}
export async function getGlossaryTerm(slug: string) {
  return glossaryRows.find((g) => g.slug === slug) ?? null;
}

export type FormulaRow = (typeof formulaRows)[number];
export async function getFormulas() {
  return formulaRows;
}
export async function getFormula(slug: string) {
  return formulaRows.find((f) => f.slug === slug) ?? null;
}

export function formulaDetails(f: { variables: unknown; example: unknown; examTask: unknown }) {
  return {
    variables: f.variables as FormulaEntry["variables"],
    example: f.example as FormulaEntry["example"],
    examTask: f.examTask as FormulaEntry["examTask"],
  };
}

export async function getSlideQuestions() {
  return slideRows;
}

export async function getQuizQuestions(): Promise<QuizQuestion[]> {
  return quizRows;
}
export function quizQuestionsSync() {
  return quizRows;
}

const examRows = examPapers.map((e, order) => ({ ...e, id: e.slug, year: e.year ?? null, order }));

export async function getExamPapers() {
  return examRows.map(({ tasks: _t, ...e }) => e);
}
export async function getExamPaper(slug: string) {
  const e = examRows.find((x) => x.slug === slug);
  return e ? { ...e, tasks: e.tasks as ExamTask[] } : null;
}
export function examPaperSync(slug: string) {
  return examRows.find((x) => x.slug === slug) ?? null;
}
export function examPapersSync() {
  return examRows;
}

export { flashcards };
