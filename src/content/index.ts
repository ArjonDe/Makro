// Single Source of Truth aller Lerninhalte (wird per prisma/seed.ts in die Datenbank geladen)
export { chapters, chapterTitles } from "./chapters";
export { glossary } from "./glossary";
export { formulas } from "./formulas";
export { slideQuestions } from "./slideQuestions";
export { quizQuestions } from "./questions";
export { flashcards } from "./flashcards";
export { rfStatements } from "./rfStatements";
export { examPapers, gradeFor, gradingScale } from "./exams";
export { phillipsModule } from "./phillips";
export * as examAnalysis from "./examAnalysis";
export type * from "./types";
