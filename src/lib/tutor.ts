// KI-Tutor: beantwortet Fragen ausschließlich auf Basis der Vorlesungsinhalte
import "server-only";
import { glossary } from "@/content/glossary";
import { formulas } from "@/content/formulas";
import { chapters } from "@/content/chapters";
import { examMeta, patterns } from "@/content/examAnalysis";
import { gradingScale } from "@/content/gradingScale";
import { search, kindLabel, type SearchHit } from "./search";

export const TUTOR_MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
export const tutorEnabled = () => Boolean(process.env.ANTHROPIC_API_KEY);

/**
 * Stabiler Systemprompt (wird per Prompt Caching wiederverwendet):
 * Rolle + Regeln + komplette Kursreferenz (Kapitelstruktur, Glossar, Formelsammlung).
 * Enthält bewusst nichts Veränderliches (kein Datum, keine Nutzerdaten), damit der Cache greift.
 */
let systemCache: string | null = null;
export function tutorSystemPrompt() {
  if (systemCache) return systemCache;
  const outline = chapters
    .map((c) => `Kapitel ${c.number}: ${c.title} – ${c.subtitle}\n${c.sections.map((s) => `  - ${s.title}`).join("\n")}`)
    .join("\n");
  const terms = glossary.map((g) => `- **${g.term}** (K${chapters.find((c) => c.slug === g.chapter)?.number}): ${g.definition}${g.formula ? ` Formel: $${g.formula}$` : ""}`).join("\n");
  const fs = formulas
    .map((f) => `- ${f.code} ${f.name}: $${f.latex}$ (${f.variables.map((v) => `${v.symbol} = ${v.meaning}`).join("; ")})${f.inFormelsammlung ? " [in der Formelsammlung]" : " [nur Folien – auswendig lernen]"}`)
    .join("\n");
  systemCache = `Du bist der KI-Tutor der Lernplattform „Makro Kompakt“ für die Vorlesung Makroökonomie von Prof. Dr. Erhardt (FH Südwestfalen, WiSe 2026/27). Die Studierenden bereiten sich auf die Klausur vor (${examMeta.dateLabel}; ${examMeta.duration} Minuten, ${examMeta.points} Punkte; Hilfsmittel: ${examMeta.aids}).

## Deine Regeln
- Antworte auf Deutsch, klar, geduldig und prüfungsorientiert. Verwende die Begriffe und Symbole der Vorlesung (z. B. $Y$, $C$, $I$, $G$, $T$, $\\pi^e$, $u_n$, $\\mu$, $z$, $\\alpha$, $\\varepsilon$, $E$).
- Stütze dich ausschließlich auf die Kursreferenz unten und auf die Auszüge, die mit jeder Frage mitgeliefert werden („Kontext aus den Unterlagen“). Wenn etwas dort nicht vorkommt, sage das offen und kennzeichne allgemeines VWL-Wissen ausdrücklich als „über die Vorlesung hinaus“.
- Erfinde keine Folien-, Seiten- oder Klausurangaben. Nenne Quellen nur so, wie sie im Kontext stehen (z. B. „Kapitel 2, Abschnitt IS-LM“ oder „Glossar: Outputlücke“).
- Rechenaufgaben: Ansatz → Formel → Einsetzen → Ergebnis, mit Zwischenschritten. Runde wie in der Klausur: ${examMeta.rounding}
- Grafische Modelle (IS-LM, IS-LM-PC, WS-PS, Mundell-Fleming): beschreibe Achsen, welche Kurve sich in welche Richtung verschiebt, die Wirkungskette und das neue Gleichgewicht.
- Formeln in LaTeX mit $…$ bzw. $$…$$ setzen; Markdown (Listen, Tabellen, **fett**) ist erlaubt.
- Wenn eine Frage mehrdeutig ist, beantworte die wahrscheinlichste Lesart und nenne kurz die Alternative.
- Halte Antworten fokussiert: zuerst die Kernaussage, dann Erklärung, am Ende ein kurzer Klausurtipp, wenn passend.

## Klausurmuster (aus den Altklausuren 2022–2025)
${patterns.map((p) => `- ${p}`).join("\n")}
Notenschlüssel: ${gradingScale.map((g) => `ab ${g.min} P. → ${g.grade.toLocaleString("de-DE", { minimumFractionDigits: 1 })}`).join(", ")}.

## Kursreferenz: Gliederung
${outline}

## Kursreferenz: Glossar
${terms}

## Kursreferenz: Formeln
${fs}`;
  return systemCache;
}

export interface TutorSource {
  title: string;
  href: string;
  kind: string;
}

/** Passende Abschnitte aus den Unterlagen für eine Frage */
export async function retrieve(question: string, history: string[] = []): Promise<SearchHit[]> {
  let hits = await search(question, { limit: 8 });
  // Folgefragen („und warum?“) mit dem vorherigen Kontext anreichern
  if (hits.length < 3 && history.length) hits = await search(`${history.slice(-1)[0]} ${question}`, { limit: 8 });
  return hits;
}

export function contextBlock(hits: SearchHit[]) {
  if (!hits.length) return "Kontext aus den Unterlagen: (keine passenden Auszüge gefunden – antworte aus der Kursreferenz im Systemprompt)";
  return `Kontext aus den Unterlagen:\n\n${hits
    .map((h, i) => `[${i + 1}] ${kindLabel[h.kind]} – ${h.title}${h.chapter ? ` (${h.chapter})` : ""}\n${h.text.slice(0, 3500)}`)
    .join("\n\n---\n\n")}`;
}

export function toSources(hits: SearchHit[]): TutorSource[] {
  return hits.slice(0, 6).map((h) => ({ title: h.title, href: h.href, kind: kindLabel[h.kind] }));
}

/** Antwort ohne KI-Schlüssel: die besten Fundstellen zusammenstellen */
export function extractiveAnswer(question: string, hits: SearchHit[]) {
  if (!hits.length)
    return `Zu „${question}“ habe ich in den Unterlagen nichts gefunden. Versuche es mit einem Fachbegriff (z. B. „Outputlücke“, „Haavelmo“, „Zinsparität“) oder schau ins [Glossar](/glossar).`;
  const top = hits.slice(0, 3);
  return [
    "_Der KI-Tutor läuft im Dokumentmodus (kein `ANTHROPIC_API_KEY` gesetzt). Hier die passendsten Stellen aus den Unterlagen:_",
    ...top.map((h) => `### ${h.title}\n${h.snippet}\n\n→ [Weiterlesen](${h.href})`),
  ].join("\n\n");
}
