// Spaced Repetition nach einer SM-2-Variante (ähnlich Anki)
// Status: NEU → LERNEN (Lernschritte in Minuten) → WIEDERHOLEN (Intervalle in Tagen) → BEHERRSCHT (Intervall ≥ 21 Tage)

export type CardStatus = "NEU" | "LERNEN" | "WIEDERHOLEN" | "BEHERRSCHT";
export type Rating = 1 | 2 | 3 | 4; // 1 Nochmal, 2 Schwer, 3 Gut, 4 Einfach

export interface SrsState {
  status: CardStatus;
  ease: number;
  interval: number; // Tage
  repetitions: number;
  lapses: number;
  step: number;
  due: Date;
}

export const LEARNING_STEPS_MIN = [1, 10];
export const GRADUATING_INTERVAL = 1;
export const EASY_INTERVAL = 4;
export const MASTERED_DAYS = 21;
const MIN_EASE = 1.3;

const addMinutes = (d: Date, m: number) => new Date(d.getTime() + m * 60_000);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export function initialState(now = new Date()): SrsState {
  return { status: "NEU", ease: 2.5, interval: 0, repetitions: 0, lapses: 0, step: 0, due: now };
}

function reviewStatus(interval: number): CardStatus {
  return interval >= MASTERED_DAYS ? "BEHERRSCHT" : "WIEDERHOLEN";
}

export function schedule(prev: SrsState, rating: Rating, now = new Date()): SrsState {
  const s = { ...prev };
  // Neue Karten und Karten in der Lernphase
  if (s.status === "NEU" || s.status === "LERNEN") {
    if (rating === 1) {
      return { ...s, status: "LERNEN", step: 0, due: addMinutes(now, LEARNING_STEPS_MIN[0]) };
    }
    if (rating === 4) {
      return { ...s, status: reviewStatus(EASY_INTERVAL), step: 0, interval: EASY_INTERVAL, repetitions: s.repetitions + 1, ease: s.ease + 0.15, due: addDays(now, EASY_INTERVAL) };
    }
    const nextStep = rating === 2 ? s.step : s.step + 1;
    if (nextStep >= LEARNING_STEPS_MIN.length) {
      return { ...s, status: reviewStatus(GRADUATING_INTERVAL), step: 0, interval: GRADUATING_INTERVAL, repetitions: s.repetitions + 1, due: addDays(now, GRADUATING_INTERVAL) };
    }
    const wait = rating === 2 ? Math.round((LEARNING_STEPS_MIN[nextStep] + (LEARNING_STEPS_MIN[nextStep + 1] ?? LEARNING_STEPS_MIN[nextStep])) / 2) : LEARNING_STEPS_MIN[nextStep];
    return { ...s, status: "LERNEN", step: nextStep, due: addMinutes(now, wait) };
  }

  // Wiederholungsphase (SM-2)
  if (rating === 1) {
    return {
      ...s,
      status: "LERNEN",
      step: 0,
      lapses: s.lapses + 1,
      ease: Math.max(MIN_EASE, s.ease - 0.2),
      interval: Math.max(1, Math.round(s.interval * 0.5)),
      due: addMinutes(now, LEARNING_STEPS_MIN[0]),
    };
  }
  let ease = s.ease;
  let interval: number;
  if (rating === 2) {
    ease = Math.max(MIN_EASE, ease - 0.15);
    interval = Math.max(s.interval + 1, Math.round(s.interval * 1.2));
  } else if (rating === 3) {
    interval = Math.max(s.interval + 1, Math.round(s.interval * ease));
  } else {
    ease = ease + 0.15;
    interval = Math.max(s.interval + 1, Math.round(s.interval * ease * 1.3));
  }
  interval = Math.min(interval, 365);
  return { ...s, status: reviewStatus(interval), ease, interval, repetitions: s.repetitions + 1, due: addDays(now, interval) };
}

/** Vorschau der nächsten Fälligkeit je Bewertung (für Buttons) */
export function previewIntervals(state: SrsState, now = new Date()): Record<Rating, string> {
  const fmt = (d: Date) => {
    const min = Math.round((d.getTime() - now.getTime()) / 60_000);
    if (min < 60) return `${Math.max(1, min)} min`;
    const days = Math.round(min / 1440);
    if (days < 1) return `${Math.round(min / 60)} h`;
    if (days < 31) return `${days} T`;
    return `${Math.round(days / 30)} Mon`;
  };
  return {
    1: fmt(schedule(state, 1, now).due),
    2: fmt(schedule(state, 2, now).due),
    3: fmt(schedule(state, 3, now).due),
    4: fmt(schedule(state, 4, now).due),
  };
}
