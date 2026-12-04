// Lesezugriff auf die in der Datenbank gespeicherten Lerninhalte
import "server-only";
import { cache } from "react";
import { prisma } from "./prisma";
import type { ExamTask, FormulaEntry, QuizQuestionEntry } from "@/content/types";

export const getChapters = cache(async () =>
  prisma.chapter.findMany({
    orderBy: { number: "asc" },
    include: { sections: { orderBy: { order: "asc" }, select: { slug: true, title: true } }, _count: { select: { questions: true, flashcards: true, formulas: true, glossary: true } } },
  }),
);

export const getChapter = cache(async (slug: string) =>
  prisma.chapter.findUnique({
    where: { slug },
    include: {
      sections: { orderBy: { order: "asc" } },
      glossary: { orderBy: { term: "asc" } },
      formulas: { orderBy: { order: "asc" } },
      slideQuestions: { orderBy: { id: "asc" } },
      questions: true,
      flashcards: true,
    },
  }),
);

export const getGlossary = cache(async () =>
  prisma.glossaryTerm.findMany({ orderBy: { term: "asc" }, include: { chapter: { select: { slug: true, title: true, number: true } } } }),
);

export const getGlossaryTerm = cache(async (slug: string) =>
  prisma.glossaryTerm.findUnique({ where: { slug }, include: { chapter: { select: { slug: true, title: true, number: true } } } }),
);

export type FormulaRow = Awaited<ReturnType<typeof getFormulas>>[number];

export const getFormulas = cache(async () =>
  prisma.formula.findMany({ orderBy: { order: "asc" }, include: { chapter: { select: { slug: true, title: true, number: true } } } }),
);

export const getFormula = cache(async (slug: string) =>
  prisma.formula.findUnique({ where: { slug }, include: { chapter: { select: { slug: true, title: true, number: true } } } }),
);

export function formulaDetails(f: { variables: unknown; example: unknown; examTask: unknown }) {
  return {
    variables: f.variables as FormulaEntry["variables"],
    example: f.example as FormulaEntry["example"],
    examTask: f.examTask as FormulaEntry["examTask"],
  };
}

export const getSlideQuestions = cache(async () =>
  prisma.slideQuestion.findMany({ orderBy: { id: "asc" }, include: { chapter: { select: { slug: true, title: true, number: true } } } }),
);

export type QuizQuestion = QuizQuestionEntry & { chapterTitle: string };

export const getQuizQuestions = cache(async (): Promise<QuizQuestion[]> => {
  const rows = await prisma.question.findMany({ include: { chapter: { select: { slug: true, title: true } } } });
  return rows.map((q) => ({
    id: q.id,
    chapter: q.chapter.slug as QuizQuestionEntry["chapter"],
    chapterTitle: q.chapter.title,
    type: q.type,
    difficulty: q.difficulty,
    prompt: q.prompt,
    options: q.options,
    answer: q.answer as QuizQuestionEntry["answer"],
    tolerance: q.tolerance ?? undefined,
    unit: q.unit ?? undefined,
    explanation: q.explanation,
  }));
});

export const getExamPapers = cache(async () =>
  prisma.examPaper.findMany({ orderBy: { order: "asc" }, select: { id: true, slug: true, title: true, kind: true, year: true, description: true, durationMin: true, maxPoints: true } }),
);

export const getExamPaper = cache(async (slug: string) => {
  const e = await prisma.examPaper.findUnique({ where: { slug } });
  if (!e) return null;
  return { ...e, tasks: e.tasks as unknown as ExamTask[] };
});
