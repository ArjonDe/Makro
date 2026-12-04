// Volltextsuche über alle Lerninhalte (Index im Speicher, aus der Datenbank aufgebaut)
import "server-only";
import { prisma } from "./prisma";
import { phillipsModule } from "@/content/phillips";

export type SearchKind = "abschnitt" | "glossar" | "formel" | "folienfrage" | "quiz" | "phillips";

export interface SearchDoc {
  id: string;
  kind: SearchKind;
  title: string;
  text: string;
  href: string;
  chapter?: string;
  /** Normalisierte Felder für die Suche */
  nTitle: string;
  nText: string;
}

export interface SearchHit {
  id: string;
  kind: SearchKind;
  title: string;
  href: string;
  chapter?: string;
  snippet: string;
  score: number;
  text: string;
}

export const kindLabel: Record<SearchKind, string> = {
  abschnitt: "Kapitelabschnitt",
  glossar: "Glossar",
  formel: "Formel",
  folienfrage: "Folienfrage",
  quiz: "Quizfrage",
  phillips: "Phillipskurve",
};

/** Markdown/LaTeX grob in Fließtext umwandeln */
export function plain(md: string) {
  return md
    .replace(/\$\$([\s\S]+?)\$\$/g, " $1 ")
    .replace(/\\(text|mathrm|textit|boxed|frac|cdot|Delta|left|right|quad)\b/g, " ")
    .replace(/[`*_>#|]/g, " ")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

let cache: { at: number; docs: SearchDoc[] } | null = null;
const TTL = 5 * 60_000;

async function buildIndex(): Promise<SearchDoc[]> {
  const [sections, glossary, formulas, slideQs, questions] = await Promise.all([
    prisma.section.findMany({ include: { chapter: { select: { slug: true, title: true, number: true } } } }),
    prisma.glossaryTerm.findMany({ include: { chapter: { select: { title: true } } } }),
    prisma.formula.findMany({ include: { chapter: { select: { title: true } } } }),
    prisma.slideQuestion.findMany({ include: { chapter: { select: { title: true } } } }),
    prisma.question.findMany({ include: { chapter: { select: { title: true } } } }),
  ]);
  const docs: Omit<SearchDoc, "nTitle" | "nText">[] = [
    ...sections.map((s) => ({
      id: `s-${s.id}`,
      kind: "abschnitt" as const,
      title: `${s.chapter.number}. ${s.chapter.title} › ${s.title}`,
      text: plain(`${s.body} ${s.keyPoints.join(" ")}`),
      href: `/kapitel/${s.chapter.slug}#${s.slug}`,
      chapter: s.chapter.title,
    })),
    ...glossary.map((g) => ({
      id: `g-${g.slug}`,
      kind: "glossar" as const,
      title: g.term,
      text: plain(`${g.synonyms.join(" ")} ${g.definition} ${g.explanation} ${g.example} ${g.examNote}`),
      href: `/glossar/${g.slug}`,
      chapter: g.chapter.title,
    })),
    ...formulas.map((f) => {
      const ex = f.example as { task: string; solution: string };
      const vars = (f.variables as { symbol: string; meaning: string }[]).map((v) => v.meaning).join(" ");
      return {
        id: `f-${f.slug}`,
        kind: "formel" as const,
        title: `${f.code} ${f.name}`,
        text: plain(`${vars} ${ex.task} ${f.mnemonic} ${f.mistakes.join(" ")}`),
        href: `/formeln/${f.slug}`,
        chapter: f.chapter.title,
      };
    }),
    ...slideQs.map((q) => ({
      id: `fq-${q.id}`,
      kind: "folienfrage" as const,
      title: `${q.id}: ${q.question}`,
      text: plain(`${q.short} ${q.long}`),
      href: `/fragen#${q.id}`,
      chapter: q.chapter.title,
    })),
    ...questions.map((q) => ({
      id: `q-${q.id}`,
      kind: "quiz" as const,
      title: plain(q.prompt).slice(0, 140),
      text: plain(`${q.prompt} ${q.options.join(" ")} ${q.explanation}`),
      href: `/quiz?frage=${encodeURIComponent(q.id)}`,
      chapter: q.chapter.title,
    })),
    ...phillipsModule.sections.map((s) => ({
      id: `pc-${s.slug}`,
      kind: "phillips" as const,
      title: `Phillipskurve › ${s.title}`,
      text: plain(s.body),
      href: `/phillipskurve#${s.slug}`,
      chapter: "Mittlere Frist",
    })),
  ];
  return docs.map((d) => ({ ...d, nTitle: normalize(d.title), nText: normalize(d.text) }));
}

export async function getIndex() {
  if (!cache || Date.now() - cache.at > TTL) cache = { at: Date.now(), docs: await buildIndex() };
  return cache.docs;
}

const STOP = new Set(["der", "die", "das", "und", "oder", "ist", "ein", "eine", "einer", "was", "wie", "warum", "wieso", "den", "dem", "des", "im", "in", "zu", "mit", "auf", "fuer", "von", "bei", "sich", "es", "erklaere", "erklaer", "bitte", "mir", "man", "wird", "werden", "kann", "nicht", "auch", "als", "wenn", "dann"]);

export function tokenize(q: string) {
  return normalize(q)
    .split(/[^a-z0-9π]+/)
    .filter((t) => t.length >= 2 && !STOP.has(t));
}

function count(hay: string, needle: string) {
  let n = 0;
  let i = hay.indexOf(needle);
  while (i !== -1 && n < 20) {
    n++;
    i = hay.indexOf(needle, i + needle.length);
  }
  return n;
}

function snippet(text: string, nText: string, tokens: string[]) {
  // Position im normalisierten Text entspricht ungefähr der im Original (Umlaute verlängern minimal)
  let pos = -1;
  for (const t of tokens) {
    pos = nText.indexOf(t);
    if (pos !== -1) break;
  }
  if (pos === -1) return text.slice(0, 180) + (text.length > 180 ? " …" : "");
  const start = Math.max(0, pos - 70);
  return (start > 0 ? "… " : "") + text.slice(start, start + 200) + (start + 200 < text.length ? " …" : "");
}

export async function search(query: string, opts: { limit?: number; kinds?: SearchKind[] } = {}): Promise<SearchHit[]> {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const phrase = normalize(query.trim());
  const docs = await getIndex();
  const hits: SearchHit[] = [];
  for (const d of docs) {
    if (opts.kinds && !opts.kinds.includes(d.kind)) continue;
    let score = 0;
    let matched = 0;
    for (const t of tokens) {
      const inTitle = count(d.nTitle, t);
      const inText = count(d.nText, t);
      if (inTitle || inText) matched++;
      score += inTitle * 8 + Math.min(inText, 8) * 1.2;
    }
    if (!matched) continue;
    score *= matched / tokens.length; // Dokumente mit allen Suchwörtern bevorzugen
    if (phrase.length > 3 && d.nTitle.includes(phrase)) score += 25;
    if (d.nTitle === phrase) score += 40;
    if (d.kind === "glossar") score *= 1.2;
    hits.push({ id: d.id, kind: d.kind, title: d.title, href: d.href, chapter: d.chapter, snippet: snippet(d.text, d.nText, tokens), score, text: d.text });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, opts.limit ?? 50);
}
