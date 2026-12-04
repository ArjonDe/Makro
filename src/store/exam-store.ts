"use client";
import { create } from "zustand";
import type { ExamAnswers } from "@/lib/grading";

/** Zustand eines laufenden Prüfungsversuchs (wird regelmäßig serverseitig gesichert) */
interface ExamState {
  attemptId: string | null;
  answers: ExamAnswers;
  remainingSec: number;
  dirty: boolean;
  lastSaved: Date | null;
  init: (attemptId: string, answers: ExamAnswers, remainingSec: number) => void;
  setAnswer: (key: string, value: ExamAnswers[string]) => void;
  tick: () => void;
  markSaved: () => void;
}

export const useExamStore = create<ExamState>()((set) => ({
  attemptId: null,
  answers: {},
  remainingSec: 0,
  dirty: false,
  lastSaved: null,
  init: (attemptId, answers, remainingSec) => set({ attemptId, answers, remainingSec, dirty: false, lastSaved: null }),
  setAnswer: (key, value) => set((s) => ({ answers: { ...s.answers, [key]: value }, dirty: true })),
  tick: () => set((s) => ({ remainingSec: Math.max(0, s.remainingSec - 1) })),
  markSaved: () => set({ dirty: false, lastSaved: new Date() }),
}));
