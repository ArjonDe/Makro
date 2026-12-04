// Lädt alle Lerninhalte aus src/content in die Datenbank.
// Idempotent: kann nach jeder Inhaltsänderung erneut ausgeführt werden (npm run db:seed).
// IDs von Fragen und Karteikarten sind stabil – der Lernstand der Nutzer bleibt erhalten.
import { Prisma, PrismaClient } from "@prisma/client";
import { chapters } from "../src/content/chapters";
import { glossary } from "../src/content/glossary";
import { formulas } from "../src/content/formulas";
import { slideQuestions } from "../src/content/slideQuestions";
import { quizQuestions } from "../src/content/questions";
import { flashcards } from "../src/content/flashcards";
import { examPapers } from "../src/content/exams";

const prisma = new PrismaClient();

async function main() {
  console.log("Seed: Kapitel und Abschnitte …");
  const chapterId = new Map<string, string>();
  for (const c of chapters) {
    const data = {
      number: c.number,
      title: c.title,
      subtitle: c.subtitle,
      source: c.source,
      intro: c.intro,
      objectives: c.objectives,
      summary: c.summary,
      examShare: c.exam.share,
      examAvgPoints: c.exam.avgPoints,
      examNote: c.exam.note,
    };
    // Kapitelnummer ist eindeutig: zuerst eventuelle Kollisionen auflösen
    const clash = await prisma.chapter.findFirst({ where: { number: c.number, NOT: { slug: c.slug } } });
    if (clash) await prisma.chapter.update({ where: { id: clash.id }, data: { number: 1000 + c.number } });
    const row = await prisma.chapter.upsert({ where: { slug: c.slug }, create: { slug: c.slug, ...data }, update: data });
    chapterId.set(c.slug, row.id);
    for (const [order, s] of c.sections.entries()) {
      await prisma.section.upsert({
        where: { chapterId_slug: { chapterId: row.id, slug: s.slug } },
        create: { chapterId: row.id, slug: s.slug, title: s.title, body: s.body, keyPoints: s.keyPoints, order },
        update: { title: s.title, body: s.body, keyPoints: s.keyPoints, order },
      });
    }
    await prisma.section.deleteMany({ where: { chapterId: row.id, slug: { notIn: c.sections.map((s) => s.slug) } } });
  }
  await prisma.chapter.deleteMany({ where: { slug: { notIn: chapters.map((c) => c.slug) } } });
  const cid = (slug: string) => {
    const id = chapterId.get(slug);
    if (!id) throw new Error(`Unbekanntes Kapitel: ${slug}`);
    return id;
  };

  console.log(`Seed: ${glossary.length} Glossarbegriffe …`);
  for (const g of glossary) {
    const data = {
      term: g.term,
      definition: g.definition,
      explanation: g.explanation,
      example: g.example,
      formula: g.formula ?? null,
      formulaSlugs: g.formulaSlugs ?? [],
      relevance: g.relevance,
      examNote: g.examNote,
      synonyms: g.synonyms ?? [],
      chapterId: cid(g.chapter),
    };
    await prisma.glossaryTerm.upsert({ where: { slug: g.slug }, create: { slug: g.slug, ...data }, update: data });
  }
  await prisma.glossaryTerm.deleteMany({ where: { slug: { notIn: glossary.map((g) => g.slug) } } });

  console.log(`Seed: ${formulas.length} Formeln …`);
  for (const [order, f] of formulas.entries()) {
    const data = {
      code: f.code,
      name: f.name,
      latex: f.latex,
      inFormelsammlung: f.inFormelsammlung,
      variables: f.variables,
      example: f.example,
      examTask: f.examTask,
      mistakes: f.mistakes,
      mnemonic: f.mnemonic,
      order,
      chapterId: cid(f.chapter),
    };
    await prisma.formula.upsert({ where: { slug: f.slug }, create: { slug: f.slug, ...data }, update: data });
  }
  await prisma.formula.deleteMany({ where: { slug: { notIn: formulas.map((f) => f.slug) } } });

  console.log(`Seed: ${slideQuestions.length} Folienfragen …`);
  for (const q of slideQuestions) {
    const data = { source: q.source, question: q.question, short: q.short, long: q.long, model: q.model, examAnswer: q.examAnswer, chapterId: cid(q.chapter) };
    await prisma.slideQuestion.upsert({ where: { id: q.id }, create: { id: q.id, ...data }, update: data });
  }
  await prisma.slideQuestion.deleteMany({ where: { id: { notIn: slideQuestions.map((q) => q.id) } } });

  console.log(`Seed: ${quizQuestions.length} Quizfragen …`);
  for (const q of quizQuestions) {
    const data = {
      type: q.type,
      difficulty: q.difficulty,
      prompt: q.prompt,
      options: q.options ?? [],
      answer: q.answer,
      tolerance: q.tolerance ?? null,
      unit: q.unit ?? null,
      explanation: q.explanation,
      chapterId: cid(q.chapter),
    };
    await prisma.question.upsert({ where: { id: q.id }, create: { id: q.id, ...data }, update: data });
  }
  await prisma.question.deleteMany({ where: { id: { notIn: quizQuestions.map((q) => q.id) } } });

  console.log(`Seed: ${flashcards.length} Karteikarten …`);
  for (const c of flashcards) {
    const data = { front: c.front, back: c.back, tags: c.tags, chapterId: cid(c.chapter) };
    await prisma.flashcard.upsert({ where: { id: c.id }, create: { id: c.id, ...data }, update: data });
  }
  await prisma.flashcard.deleteMany({ where: { id: { notIn: flashcards.map((c) => c.id) } } });

  console.log(`Seed: ${examPapers.length} Klausuren …`);
  for (const [order, e] of examPapers.entries()) {
    const data = {
      title: e.title,
      kind: e.kind,
      year: e.year ?? null,
      description: e.description,
      durationMin: e.durationMin,
      maxPoints: e.maxPoints,
      tasks: e.tasks as unknown as Prisma.InputJsonValue,
      order,
    };
    await prisma.examPaper.upsert({ where: { slug: e.slug }, create: { slug: e.slug, ...data }, update: data });
  }
  await prisma.examPaper.deleteMany({ where: { slug: { notIn: examPapers.map((e) => e.slug) } } });

  console.log("Seed abgeschlossen.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
