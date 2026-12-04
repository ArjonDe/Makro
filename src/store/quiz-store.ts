"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type QuizAnswer = string | number | boolean | null;

/** Laufende Quiz-Sitzung – lokal persistiert, damit sie nach einem Neuladen fortgesetzt werden kann */
interface QuizSession {
  ids: string[];
  index: number;
  answers: Record<string, QuizAnswer>;
  results: Record<string, boolean>;
  label: string;
  startedAt: number;
}

interface QuizState {
  session: QuizSession | null;
  start: (ids: string[], label: string) => void;
  answer: (id: string, value: QuizAnswer, correct: boolean) => void;
  draft: (id: string, value: QuizAnswer) => void;
  goto: (index: number) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      session: null,
      start: (ids, label) => set({ session: { ids, index: 0, answers: {}, results: {}, label, startedAt: Date.now() } }),
      answer: (id, value, correct) =>
        set((s) => (s.session ? { session: { ...s.session, answers: { ...s.session.answers, [id]: value }, results: { ...s.session.results, [id]: correct } } } : s)),
      draft: (id, value) => set((s) => (s.session ? { session: { ...s.session, answers: { ...s.session.answers, [id]: value } } } : s)),
      goto: (index) => set((s) => (s.session ? { session: { ...s.session, index } } : s)),
      reset: () => set({ session: null }),
    }),
    { name: "makro-quiz-session" },
  ),
);
