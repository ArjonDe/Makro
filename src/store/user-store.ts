"use client";
// Alle persönlichen Daten (Lernstand, Karteikarten, Notizen, Favoriten, Prüfungen) –
// gespeichert im Browser (localStorage). Ersetzt Datenbank und Anmeldung.
import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CardStatus } from "@/lib/srs";
import type { ExamAnswers, ExamGrade, SelfScores } from "@/lib/grading";

export type ActivityType = "abschnitt" | "quiz" | "karten" | "pruefung" | "notiz" | "tutor" | "favorit";

export interface Activity {
  id: string;
  type: ActivityType;
  label: string;
  href: string;
  createdAt: number;
}

export interface StoredCardState {
  status: CardStatus;
  ease: number;
  interval: number;
  repetitions: number;
  lapses: number;
  step: number;
  due: number; // Zeitstempel (ms)
  lastReview?: number;
}

export interface Note {
  pageKey: string;
  title: string;
  content: string;
  updatedAt: number;
}

export interface Favorite {
  itemType: string;
  itemKey: string;
  label: string;
  href: string;
  createdAt: number;
}

export type ExamBreakdown = Pick<ExamGrade, "byTask" | "byChapter" | "parts" | "openPending">;

export interface ExamAttempt {
  id: string;
  examSlug: string;
  status: "IN_PROGRESS" | "SUBMITTED";
  answers: ExamAnswers;
  selfScores: SelfScores;
  remainingSec: number;
  score: number | null;
  grade: number | null;
  breakdown: ExamBreakdown | null;
  startedAt: number;
  submittedAt: number | null;
  updatedAt: number;
}

export interface QuizAttemptRow {
  questionId: string;
  correct: boolean;
  at: number;
}

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
  sources?: { title: string; href: string; kind: string }[];
}

interface UserState {
  name: string;
  lastPath: string | null;
  sections: Record<string, true>;
  quizAttempts: QuizAttemptRow[];
  cards: Record<string, StoredCardState>;
  notes: Record<string, Note>;
  favorites: Record<string, Favorite>;
  exams: Record<string, ExamAttempt>;
  activities: Activity[];
  tutor: TutorMessage[];

  setName: (name: string) => void;
  setLastPath: (p: string) => void;
  logActivity: (type: ActivityType, label: string, href: string) => void;
  setSection: (key: string, done: boolean, label?: string) => void;
  addQuizAttempt: (questionId: string, correct: boolean) => void;
  setCard: (id: string, s: StoredCardState) => void;
  resetCards: (id?: string) => void;
  saveNote: (pageKey: string, title: string, content: string) => void;
  toggleFavorite: (f: Omit<Favorite, "createdAt">, on: boolean) => void;
  upsertExam: (a: ExamAttempt) => void;
  deleteExam: (id: string) => void;
  setTutor: (m: TutorMessage[]) => void;
  importAll: (data: Partial<UserState>) => void;
  resetAll: () => void;
}

const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

const empty = {
  name: "",
  lastPath: null,
  sections: {},
  quizAttempts: [],
  cards: {},
  notes: {},
  favorites: {},
  exams: {},
  activities: [],
  tutor: [],
};

export const newId = uid;

export const useUser = create<UserState>()(
  persist(
    (set, get) => ({
      ...empty,
      setName: (name) => set({ name }),
      setLastPath: (p) => set({ lastPath: p }),
      logActivity: (type, label, href) => set((s) => ({ activities: [{ id: uid(), type, label, href, createdAt: Date.now() }, ...s.activities].slice(0, 60) })),
      setSection: (key, done, label) => {
        set((s) => {
          const sections = { ...s.sections };
          if (done) sections[key] = true;
          else delete sections[key];
          return { sections };
        });
        if (done) {
          const [chapter, section] = key.split("/");
          get().logActivity("abschnitt", `Abschnitt gelernt: ${label ?? section}`, `/kapitel/${chapter}#${section}`);
        }
      },
      addQuizAttempt: (questionId, correct) => set((s) => ({ quizAttempts: [...s.quizAttempts, { questionId, correct, at: Date.now() }].slice(-5000) })),
      setCard: (id, st) => set((s) => ({ cards: { ...s.cards, [id]: st } })),
      resetCards: (id) =>
        set((s) => {
          if (!id) return { cards: {} };
          const cards = { ...s.cards };
          delete cards[id];
          return { cards };
        }),
      saveNote: (pageKey, title, content) => {
        const existed = !!get().notes[pageKey];
        set((s) => {
          const notes = { ...s.notes };
          if (!content.trim()) delete notes[pageKey];
          else notes[pageKey] = { pageKey, title, content, updatedAt: Date.now() };
          return { notes };
        });
        if (!existed && content.trim()) get().logActivity("notiz", `Notiz: ${title}`, `/${pageKey === "dashboard" ? "" : pageKey}`);
      },
      toggleFavorite: (f, on) =>
        set((s) => {
          const favorites = { ...s.favorites };
          const k = `${f.itemType}:${f.itemKey}`;
          if (on) favorites[k] = { ...f, createdAt: Date.now() };
          else delete favorites[k];
          return { favorites };
        }),
      upsertExam: (a) => set((s) => ({ exams: { ...s.exams, [a.id]: { ...a, updatedAt: Date.now() } } })),
      deleteExam: (id) =>
        set((s) => {
          const exams = { ...s.exams };
          delete exams[id];
          return { exams };
        }),
      setTutor: (tutor) => set({ tutor: tutor.slice(-100) }),
      importAll: (data) => set({ ...empty, ...data }),
      resetAll: () => set({ ...empty }),
    }),
    { name: "makro-user", version: 1 },
  ),
);

/** true, sobald der gespeicherte Stand aus dem Browser geladen ist (verhindert Hydration-Fehler) */
export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => {
    if (useUser.persist.hasHydrated()) setH(true);
    const unsub = useUser.persist.onFinishHydration(() => setH(true));
    return unsub;
  }, []);
  return h;
}

export function useIsFavorite(itemType: string, itemKey: string) {
  const fav = useUser((s) => !!s.favorites[`${itemType}:${itemKey}`]);
  const h = useHydrated();
  return h && fav;
}
