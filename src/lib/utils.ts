import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(x: number, digits = 2) {
  return x.toLocaleString("de-DE", { maximumFractionDigits: digits });
}

export function formatPercent(x: number, digits = 0) {
  return `${(x * 100).toLocaleString("de-DE", { maximumFractionDigits: digits })} %`;
}

export function formatDate(d: Date | string | number) {
  return new Date(d).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function formatDateTime(d: Date | string | number) {
  return new Date(d).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export function formatDuration(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/** Deutsche Zahleneingabe („1.234,56“ oder „1234.56“) robust parsen */
export function parseGermanNumber(input: string): number | null {
  const t = input.trim().replace(/\s/g, "").replace(/[%€$]/g, "");
  if (!t) return null;
  let norm = t;
  if (t.includes(",")) norm = t.replace(/\./g, "").replace(",", ".");
  else if ((t.match(/\./g) ?? []).length > 1) norm = t.replace(/\./g, "");
  const n = Number(norm);
  return Number.isFinite(n) ? n : null;
}

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const relevanceLabel = { HOCH: "hoch", MITTEL: "mittel", NIEDRIG: "niedrig" } as const;
export const difficultyLabel = { LEICHT: "leicht", MITTEL: "mittel", SCHWER: "schwer" } as const;
export const questionTypeLabel = { MC: "Multiple Choice", TF: "Richtig/Falsch", CLOZE: "Lückentext", CALC: "Rechenaufgabe" } as const;
export const cardStatusLabel = { NEU: "Neu", LERNEN: "Lernen", WIEDERHOLEN: "Wiederholen", BEHERRSCHT: "Beherrscht" } as const;
