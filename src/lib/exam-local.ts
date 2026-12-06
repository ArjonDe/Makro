"use client";
// Prüfungsversuche im Browser: starten, zwischenspeichern, abgeben, Selbstbewertung
import { examPaperSync } from "./content";
import { formatGrade, gradeExam, type ExamAnswers, type SelfScores } from "./grading";
import { newId, useUser, type ExamAttempt } from "@/store/user-store";

export function startAttempt(slug: string, restart = false): string | null {
  const exam = examPaperSync(slug);
  if (!exam) return null;
  const st = useUser.getState();
  const running = Object.values(st.exams)
    .filter((a) => a.examSlug === slug && a.status === "IN_PROGRESS")
    .sort((a, b) => b.startedAt - a.startedAt)[0];
  if (running && !restart) return running.id;
  if (running) st.deleteExam(running.id);
  const now = Date.now();
  const a: ExamAttempt = {
    id: newId(),
    examSlug: slug,
    status: "IN_PROGRESS",
    answers: {},
    selfScores: {},
    remainingSec: exam.durationMin * 60,
    score: null,
    grade: null,
    breakdown: null,
    startedAt: now,
    submittedAt: null,
    updatedAt: now,
  };
  st.upsertExam(a);
  return a.id;
}

export function saveAttempt(id: string, answers: ExamAnswers, remainingSec: number) {
  const st = useUser.getState();
  const a = st.exams[id];
  if (!a || a.status !== "IN_PROGRESS") return false;
  st.upsertExam({ ...a, answers, remainingSec });
  return true;
}

function graded(a: ExamAttempt, answers: ExamAnswers, self: SelfScores) {
  const exam = examPaperSync(a.examSlug)!;
  const g = gradeExam({ tasks: exam.tasks, maxPoints: exam.maxPoints }, answers, self);
  return { g, patch: { answers, selfScores: self, score: g.score, grade: g.grade, breakdown: { byTask: g.byTask, byChapter: g.byChapter, parts: g.parts, openPending: g.openPending } } };
}

export function submitAttempt(id: string, answers: ExamAnswers, remainingSec: number) {
  const st = useUser.getState();
  const a = st.exams[id];
  if (!a) return false;
  if (a.status === "SUBMITTED") return true;
  const exam = examPaperSync(a.examSlug);
  if (!exam) return false;
  const { g, patch } = graded(a, answers, {});
  st.upsertExam({ ...a, ...patch, status: "SUBMITTED", submittedAt: Date.now(), remainingSec });
  st.logActivity("pruefung", `${exam.title}: ${g.score}/${g.max} Punkte (vorläufig ${formatGrade(g.grade)})`, `/klausuren/${a.examSlug}/ergebnis?versuch=${a.id}`);
  return true;
}

export function setSelfScores(id: string, self: SelfScores) {
  const st = useUser.getState();
  const a = st.exams[id];
  if (!a || a.status !== "SUBMITTED") return false;
  const { patch } = graded(a, a.answers, { ...a.selfScores, ...self });
  st.upsertExam({ ...a, ...patch });
  return true;
}
