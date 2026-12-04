// Klausuranalyse der vier Altklausuren (SoSe 2022–2025), Grundlage: docs/WISSENSLANDKARTE.md §6
import type { ChapterSlug } from "./types";

export const examMeta = {
  date: "2027-02-01T08:00:00+01:00",
  dateLabel: "Montag, 01.02.2027, 08:00–09:30 Uhr, Audimax",
  duration: 90,
  points: 90,
  aids: "Nicht programmierbarer Taschenrechner und Formelsammlung (wird gestellt)",
  rounding: "Ergebnisse auf 2 Nachkommastellen runden, Anteile/Quoten auf 4 Nachkommastellen.",
};

export const pointsByChapter: { chapter: ChapterSlug; label: string; y2022: number; y2023: number; y2024: number; y2025: number; avg: number; share: number }[] = [
  { chapter: "indikatoren", label: "K1 Indikatoren", y2022: 29, y2023: 29.5, y2024: 21, y2025: 29.5, avg: 27.3, share: 0.3 },
  { chapter: "kurze-frist", label: "K2 Kurze Frist", y2022: 21, y2023: 18, y2024: 29.5, y2025: 21, avg: 22.4, share: 0.25 },
  { chapter: "mittlere-frist", label: "K3 Mittlere Frist", y2022: 24, y2023: 23, y2024: 0, y2025: 18, avg: 16.3, share: 0.18 },
  { chapter: "lange-frist", label: "K4 Lange Frist", y2022: 0, y2023: 0, y2024: 16.5, y2025: 21.5, avg: 9.5, share: 0.11 },
  { chapter: "offene-volkswirtschaft", label: "K5 Offene VW", y2022: 16, y2023: 19.5, y2024: 23, y2025: 0, avg: 14.6, share: 0.16 },
];

export const taskTypes = [
  { type: "Rechenaufgaben", share: 0.4, difficulty: "mittel", examples: "BIP, Multiplikator, IS-LM, Geldschöpfung, Cobb-Douglas, KKP" },
  { type: "Grafik + Verbal", share: 0.25, difficulty: "schwer", examples: "IS-LM-PC, Mundell-Fleming, Ölpreisschock" },
  { type: "Richtig/Falsch", share: 0.18, difficulty: "leicht–mittel", examples: "10 Aussagen à 1,5–2 Punkte" },
  { type: "Verbale Erklärungen", share: 0.17, difficulty: "leicht–mittel", examples: "BIP vs. BNE, ILO/BA, Grenzen der Fiskalpolitik, Wachstum" },
];

export const topicFrequency: { topic: string; years: number[]; points: number; chapter: ChapterSlug; href: string }[] = [
  { topic: "Richtig/Falsch-Block", years: [2022, 2023, 2024, 2025], points: 65, chapter: "indikatoren", href: "/quiz?typ=TF" },
  { topic: "Wirtschaftskreislauf mit Zahlen", years: [2023, 2025], points: 30, chapter: "indikatoren", href: "/kapitel/indikatoren#vgr-und-bip" },
  { topic: "Gütermarkt, Multiplikator, Haavelmo", years: [2024, 2025], points: 30, chapter: "kurze-frist", href: "/kapitel/kurze-frist#fiskalpolitik" },
  { topic: "IS-LM-PC: G ↑, verankert vs. adaptiv", years: [2023, 2025], points: 35, chapter: "mittlere-frist", href: "/phillipskurve" },
  { topic: "Offene VW: Geldpolitik flexibel vs. fest", years: [2023, 2024], points: 35, chapter: "offene-volkswirtschaft", href: "/kapitel/offene-volkswirtschaft#mundell-fleming" },
  { topic: "IS-LM-Berechnung", years: [2022, 2023], points: 40, chapter: "kurze-frist", href: "/kapitel/kurze-frist#is-lm" },
  { topic: "Nominal/real, Deflator, Preisindizes", years: [2022], points: 25, chapter: "indikatoren", href: "/kapitel/indikatoren#nominal-real" },
  { topic: "BIP-Entstehung/-Verteilung", years: [2024], points: 15, chapter: "indikatoren", href: "/kapitel/indikatoren#entstehung" },
  { topic: "BIP vs. BNE (Pendler)", years: [2023], points: 10, chapter: "indikatoren", href: "/kapitel/indikatoren#verteilung-bne" },
  { topic: "ILO vs. BA, Arbeitsmarktstatus", years: [2025], points: 10, chapter: "indikatoren", href: "/kapitel/indikatoren#arbeitslosigkeit" },
  { topic: "Giralgeldschöpfung", years: [2024], points: 10, chapter: "kurze-frist", href: "/kapitel/kurze-frist#geschaeftsbanken" },
  { topic: "Cobb-Douglas", years: [2024], points: 15, chapter: "lange-frist", href: "/kapitel/lange-frist#solow-cobb-douglas" },
  { topic: "Kaufkraftparität", years: [2025], points: 10, chapter: "lange-frist", href: "/kapitel/lange-frist#kaufkraftparitaet" },
  { topic: "Wachstumsdynamik/Konvergenz", years: [2025], points: 10, chapter: "lange-frist", href: "/kapitel/lange-frist#konvergenz" },
  { topic: "Ölpreisschock (AS-AD bzw. IS-LM-PC)", years: [2022], points: 20, chapter: "mittlere-frist", href: "/kapitel/mittlere-frist#is-lm-pc" },
];

export const formulaFrequency = [
  { formula: "Gütermarktgleichgewicht & Multiplikatoren (F23–F27)", count: 4 },
  { formula: "BIP = C + I + G + X − IM inkl. Kreislauf (F01)", count: 4 },
  { formula: "IS-Kurve / LM-Kurve (F37, F38)", count: 3 },
  { formula: "Phillipskurve / PC (F47–F56)", count: 3 },
  { formula: "Zinsparität (F72)", count: 3 },
  { formula: "Nominal/real/Deflator/Laspeyres (F02, F03, F14, F16)", count: 2 },
  { formula: "Geldschöpfungsmultiplikator (F33)", count: 1 },
  { formula: "Cobb-Douglas (F61, F62)", count: 1 },
  { formula: "Kaufkraftparität (F74)", count: 1 },
];

export const patterns = [
  "Richtig/Falsch-Block in jeder Klausur (15–20 Punkte) – viele Aussagen wiederholen sich mit vertauschten Begriffen (Millionen/Billionen, Gläubiger/Schuldner, kauft/verkauft, größer/kleiner).",
  "Fast jede Aufgabe ist eine Übungsaufgabe mit geänderten Zahlen – die Übungsblätter sind der beste Prädiktor.",
  "Wirtschaftskreislauf (2023, 2025) und Gütermarkt/Haavelmo (2024, 2025) haben identische Struktur.",
  "IS-LM-PC mit Staatsausgabenerhöhung, verankerten vs. adaptiven Erwartungen und Zentralbank in t+4 (2023, 2025).",
  "Offene VW: expansive Geldpolitik bei flexiblem vs. festem Wechselkurs (2023, 2024).",
  "Lange Frist wird erst seit 2024 geprüft (Cobb-Douglas, KKP, Wachstumstabelle).",
  "Modellwechsel: 2022 noch AS-AD und steigende LM; seit 2023 Zinssteuerung und IS-LM-PC.",
];

export const studyPlan = [
  { week: 1, focus: "Kapitel 1 (30 % der Punkte): Kreislauf, BIP-Rechnungen, VPI, ILO/BA", chapter: "indikatoren" as ChapterSlug },
  { week: 2, focus: "Kapitel 2: Gütermarkt, Multiplikator/Haavelmo, Geldmarkt, Geldschöpfung, IS-LM", chapter: "kurze-frist" as ChapterSlug },
  { week: 3, focus: "Kapitel 3: WS-PS, Phillipskurven-Modul, IS-LM-PC mit Pfeiltabellen", chapter: "mittlere-frist" as ChapterSlug },
  { week: 4, focus: "Kapitel 5 und 4: Zinsparität, Mundell-Fleming, Cobb-Douglas, KKP, Wachstum", chapter: "offene-volkswirtschaft" as ChapterSlug },
  { week: 5, focus: "Probeklausuren unter Zeitdruck, Karteikarten (R/F, Formeln) wiederholen", chapter: "grundlagen" as ChapterSlug },
];
