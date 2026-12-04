// Lernstatistiken für Dashboard und Analyse
import "server-only";
import { prisma } from "./prisma";
import { getChapters } from "./content";

export async function getUserStats(userId: string) {
  const now = new Date();
  const [chapters, progress, attempts, cardGroups, dueCount, totalCards, exams, activities, questionsByChapter] = await Promise.all([
    getChapters(),
    prisma.sectionProgress.findMany({ where: { userId, completed: true }, select: { sectionKey: true } }),
    prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, select: { questionId: true, correct: true, createdAt: true, question: { select: { chapter: { select: { slug: true } } } } } }),
    prisma.cardState.groupBy({ by: ["status"], where: { userId }, _count: true }),
    prisma.cardState.count({ where: { userId, due: { lte: now } } }),
    prisma.flashcard.count(),
    prisma.examAttempt.findMany({ where: { userId, status: "SUBMITTED" }, orderBy: { submittedAt: "desc" }, include: { exam: { select: { title: true, slug: true } } } }),
    prisma.activity.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 12 }),
    prisma.question.groupBy({ by: ["chapterId"], _count: true }),
  ]);

  const done = new Set(progress.map((p) => p.sectionKey));

  // Letzter Versuch je Frage zählt
  const latest = new Map<string, { correct: boolean; chapter: string }>();
  for (const a of attempts) if (!latest.has(a.questionId)) latest.set(a.questionId, { correct: a.correct, chapter: a.question.chapter.slug });

  const qCount = new Map(questionsByChapter.map((g) => [g.chapterId, g._count]));

  const chapterStats = chapters.map((c) => {
    const sectionsDone = c.sections.filter((s) => done.has(`${c.slug}/${s.slug}`)).length;
    const answered = [...latest.values()].filter((l) => l.chapter === c.slug);
    const correct = answered.filter((l) => l.correct).length;
    return {
      slug: c.slug,
      number: c.number,
      title: c.title,
      examShare: c.examShare,
      sectionsTotal: c.sections.length,
      sectionsDone,
      sectionProgress: c.sections.length ? sectionsDone / c.sections.length : 0,
      questionsTotal: qCount.get(c.id) ?? 0,
      answered: answered.length,
      accuracy: answered.length ? correct / answered.length : null,
    };
  });

  // Klausurergebnisse je Kapitel aggregieren
  const examChapter: Record<string, { score: number; max: number }> = {};
  for (const e of exams) {
    const bc = (e.breakdown as { byChapter?: Record<string, { score: number; max: number }> } | null)?.byChapter ?? {};
    for (const [k, v] of Object.entries(bc)) {
      examChapter[k] ??= { score: 0, max: 0 };
      examChapter[k].score += v.score;
      examChapter[k].max += v.max;
    }
  }

  // Stärken/Schwächen: kombinierte Quote aus Quiz und Klausuren (nur mit ausreichender Datenbasis)
  const rated = chapterStats
    .filter((c) => c.number > 0)
    .map((c) => {
      const ex = examChapter[c.slug];
      const parts: number[] = [];
      if (c.accuracy !== null && c.answered >= 3) parts.push(c.accuracy);
      if (ex && ex.max > 0) parts.push(ex.score / ex.max);
      return { ...c, mastery: parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null };
    });
  const withData = rated.filter((r) => r.mastery !== null) as (typeof rated[number] & { mastery: number })[];
  const weaknesses = [...withData].sort((a, b) => a.mastery - b.mastery).filter((r) => r.mastery < 0.7).slice(0, 3);
  const strengths = [...withData].sort((a, b) => b.mastery - a.mastery).filter((r) => r.mastery >= 0.7).slice(0, 3);

  const cards = { NEU: 0, LERNEN: 0, WIEDERHOLEN: 0, BEHERRSCHT: 0 } as Record<"NEU" | "LERNEN" | "WIEDERHOLEN" | "BEHERRSCHT", number>;
  for (const g of cardGroups) cards[g.status] = g._count;
  const seen = cards.LERNEN + cards.WIEDERHOLEN + cards.BEHERRSCHT + cards.NEU;
  cards.NEU += Math.max(0, totalCards - seen);

  const grades = exams.filter((e) => e.grade !== null).map((e) => e.grade as number);
  const avgGrade = grades.length ? grades.reduce((a, b) => a + b, 0) / grades.length : null;

  const wrongRecently = [...latest.values()].filter((l) => !l.correct).length;
  const totalSections = chapterStats.reduce((s, c) => s + c.sectionsTotal, 0);
  const doneSections = chapterStats.reduce((s, c) => s + c.sectionsDone, 0);

  // Lernaktivität der letzten 14 Tage (Quizantworten je Tag)
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    return d;
  });
  const daily = days.map((d) => {
    const next = new Date(d.getTime() + 86_400_000);
    const dayAttempts = attempts.filter((a) => a.createdAt >= d && a.createdAt < next);
    return {
      day: d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }),
      richtig: dayAttempts.filter((a) => a.correct).length,
      falsch: dayAttempts.filter((a) => !a.correct).length,
    };
  });

  return {
    chapterStats,
    overallProgress: totalSections ? doneSections / totalSections : 0,
    doneSections,
    totalSections,
    quizAnswered: latest.size,
    quizAccuracy: latest.size ? [...latest.values()].filter((l) => l.correct).length / latest.size : null,
    cards,
    dueCount,
    totalCards,
    exams: exams.map((e) => ({ id: e.id, title: e.exam.title, slug: e.exam.slug, score: e.score, grade: e.grade, submittedAt: e.submittedAt })),
    avgGrade,
    weaknesses,
    strengths,
    activities,
    wrongRecently,
    daily,
  };
}

export type UserStats = Awaited<ReturnType<typeof getUserStats>>;
