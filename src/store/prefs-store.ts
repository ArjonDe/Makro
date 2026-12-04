"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

/** Persönliche UI-Einstellungen, lokal persistiert (Filter, zuletzt gewählte Tabs) */
interface PrefsState {
  quiz: { chapter: string; type: string; difficulty: string; count: number };
  cards: { chapter: string; tag: string };
  chapterTab: Record<string, string>;
  setQuiz: (q: Partial<PrefsState["quiz"]>) => void;
  setCards: (c: Partial<PrefsState["cards"]>) => void;
  setChapterTab: (chapter: string, tab: string) => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      quiz: { chapter: "alle", type: "alle", difficulty: "alle", count: 10 },
      cards: { chapter: "alle", tag: "alle" },
      chapterTab: {},
      setQuiz: (q) => set((s) => ({ quiz: { ...s.quiz, ...q } })),
      setCards: (c) => set((s) => ({ cards: { ...s.cards, ...c } })),
      setChapterTab: (chapter, tab) => set((s) => ({ chapterTab: { ...s.chapterTab, [chapter]: tab } })),
    }),
    { name: "makro-prefs" },
  ),
);
