// Bewertung von Quizfragen und Klausuren (rein funktional, Client und Server)
import type { ExamPaperContent, ExamPart, QuizQuestionEntry } from "@/content/types";
import { gradeFor } from "@/content/gradingScale";
import { parseGermanNumber } from "./utils";

export type ExamAnswers = Record<string, string | boolean | number | null>;
export type SelfScores = Record<string, number>;

export function normalizeText(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\s\-_.]/g, "")
    .replace(/ᵉ/g, "e");
}

export function checkQuizAnswer(q: Pick<QuizQuestionEntry, "type" | "answer" | "tolerance">, given: unknown): boolean {
  switch (q.type) {
    case "MC":
      return Number(given) === q.answer;
    case "TF":
      return given === q.answer;
    case "CLOZE": {
      if (typeof given !== "string") return false;
      const g = normalizeText(given);
      return (q.answer as string[]).some((a) => normalizeText(a) === g);
    }
    case "CALC": {
      const n = typeof given === "number" ? given : parseGermanNumber(String(given ?? ""));
      if (n === null) return false;
      return Math.abs(n - (q.answer as number)) <= (q.tolerance ?? 0.01) + 1e-9;
    }
  }
}

export interface PartResult {
  partId: string;
  taskId: string;
  chapter: string;
  max: number;
  score: number;
  auto: boolean;
  /** Teilfelder korrekt? (für Feedback) */
  details: Record<string, boolean>;
}

export function gradePart(part: ExamPart, taskId: string, chapter: string, answers: ExamAnswers, self: SelfScores): PartResult {
  const details: Record<string, boolean> = {};
  let score = 0;
  let auto = true;
  switch (part.kind) {
    case "numeric": {
      const fields = part.fields ?? [];
      const each = part.points / Math.max(1, fields.length);
      for (const f of fields) {
        const raw = answers[`${part.id}.${f.key}`];
        const n = typeof raw === "number" ? raw : parseGermanNumber(String(raw ?? ""));
        const ok = n !== null && Math.abs(n - f.answer) <= f.tolerance + 1e-9;
        details[f.key] = ok;
        if (ok) score += each;
      }
      break;
    }
    case "tf": {
      const ok = answers[part.id] === part.tf;
      details[part.id] = ok;
      score = ok ? part.points : 0;
      break;
    }
    case "mc": {
      const ok = Number(answers[part.id]) === part.correct;
      details[part.id] = ok;
      score = ok ? part.points : 0;
      break;
    }
    case "arrows": {
      const cells = part.arrows?.cells ?? [];
      const each = part.points / Math.max(1, cells.length);
      for (const c of cells) {
        const ok = answers[c.key] === c.answer;
        details[c.key] = ok;
        if (ok) score += each;
      }
      break;
    }
    case "open": {
      auto = false;
      const s = self[part.id];
      score = typeof s === "number" ? Math.min(Math.max(0, s), part.points) : 0;
      break;
    }
  }
  return { partId: part.id, taskId, chapter, max: part.points, score: Math.round(score * 100) / 100, auto, details };
}

export interface ExamGrade {
  score: number;
  max: number;
  grade: number;
  parts: PartResult[];
  byTask: { taskId: string; title: string; number: string; score: number; max: number }[];
  byChapter: Record<string, { score: number; max: number }>;
  openPending: number;
}

export function gradeExam(exam: Pick<ExamPaperContent, "tasks" | "maxPoints">, answers: ExamAnswers, self: SelfScores): ExamGrade {
  const parts: PartResult[] = [];
  const byTask: ExamGrade["byTask"] = [];
  const byChapter: ExamGrade["byChapter"] = {};
  let openPending = 0;
  for (const t of exam.tasks) {
    let ts = 0;
    for (const p of t.parts) {
      // R/F-Blöcke werden dem Kapitel der jeweiligen Aussage nicht zugeordnet → eigene Kategorie
      const chapter = t.title === "Richtig oder falsch?" ? "rf" : t.chapter;
      const r = gradePart(p, t.id, chapter, answers, self);
      if (p.kind === "open" && typeof self[p.id] !== "number") openPending += 1;
      parts.push(r);
      ts += r.score;
      byChapter[chapter] ??= { score: 0, max: 0 };
      byChapter[chapter].score += r.score;
      byChapter[chapter].max += r.max;
    }
    byTask.push({ taskId: t.id, title: t.title, number: t.number, score: Math.round(ts * 100) / 100, max: t.points });
  }
  const score = Math.round(parts.reduce((s, p) => s + p.score, 0) * 100) / 100;
  return { score, max: exam.maxPoints, grade: gradeFor(score), parts, byTask, byChapter, openPending };
}

export function formatGrade(g: number) {
  return g.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
