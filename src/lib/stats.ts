// Lernstatistiken für das Dashboard – berechnet aus dem im Browser gespeicherten Lernstand
import { chaptersSync, examPaperSync, flashcards, quizQuestionsSync } from "./content";
import type { useUser } from "@/store/user-store";

type UserData = ReturnType<typeof useUser.getState>;

export function computeStats(u: Pick<UserData, "sections" | "quizAttempts" | "cards" | "exams" | "activities">, now = new Date()) {
  const chapters = chaptersSync();
  const questions = quizQuestionsSync();
  const qChapter = new Map(questions.map((q) => [q.id, q.chapter as string]));

  // Letzter Versuch je Frage zählt
  const latest = new Map<string, { correct: boolean; chapter: string }>();
  for (let i = u.quizAttempts.length - 1; i >= 0; i--) {
    const a = u.quizAttempts[i];
    const ch = qChapter.get(a.questionId);
    if (ch && !latest.has(a.questionId)) latest.set(a.questionId, { correct: a.correct, chapter: ch });
  }

  const chapterStats = chapters.map((c) => {
    const sectionsDone = c.sections.filter((s) => u.sections[`${c.slug}/${s.slug}`]).length;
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
      questionsTotal: c._count.questions,
      answered: answered.length,
      accuracy: answered.length ? correct / answered.length : null,
    };
  });

  const submitted = Object.values(u.exams)
    .filter((e) => e.status === "SUBMITTED")
    .sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0));

  const examChapter: Record<string, { score: number; max: number }> = {};
  for (const e of submitted) {
    for (const [k, v] of Object.entries(e.breakdown?.byChapter ?? {})) {
      examChapter[k] ??= { score: 0, max: 0 };
      examChapter[k].score += v.score;
      examChapter[k].max += v.max;
    }
  }

  const rated = chapterStats
    .filter((c) => c.number > 0)
    .map((c) => {
      const ex = examChapter[c.slug];
      const parts: number[] = [];
      if (c.accuracy !== null && c.answered >= 3) parts.push(c.accuracy);
      if (ex && ex.max > 0) parts.push(ex.score / ex.max);
      return { ...c, mastery: parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null };
    });
  const withData = rated.filter((r) => r.mastery !== null) as ((typeof rated)[number] & { mastery: number })[];
  const weaknesses = [...withData].sort((a, b) => a.mastery - b.mastery).filter((r) => r.mastery < 0.7).slice(0, 3);
  const strengths = [...withData].sort((a, b) => b.mastery - a.mastery).filter((r) => r.mastery >= 0.7).slice(0, 3);

  const cardIds = new Set(flashcards.map((c) => c.id));
  const cards = { NEU: 0, LERNEN: 0, WIEDERHOLEN: 0, BEHERRSCHT: 0 };
  let dueCount = 0;
  for (const [id, st] of Object.entries(u.cards)) {
    if (!cardIds.has(id)) continue;
    cards[st.status] += 1;
    if (st.status !== "NEU" && st.due <= now.getTime()) dueCount += 1;
  }
  const totalCards = flashcards.length;
  cards.NEU += Math.max(0, totalCards - (cards.NEU + cards.LERNEN + cards.WIEDERHOLEN + cards.BEHERRSCHT));

  const grades = submitted.filter((e) => e.grade !== null).map((e) => e.grade as number);
  const avgGrade = grades.length ? grades.reduce((a, b) => a + b, 0) / grades.length : null;

  const wrongRecently = [...latest.values()].filter((l) => !l.correct).length;
  const totalSections = chapterStats.reduce((s, c) => s + c.sectionsTotal, 0);
  const doneSections = chapterStats.reduce((s, c) => s + c.sectionsDone, 0);

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    return d;
  });
  const daily = days.map((d) => {
    const from = d.getTime();
    const to = from + 86_400_000;
    const day = u.quizAttempts.filter((a) => a.at >= from && a.at < to);
    return {
      day: d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }),
      richtig: day.filter((a) => a.correct).length,
      falsch: day.filter((a) => !a.correct).length,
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
    exams: submitted.map((e) => ({ id: e.id, title: examPaperSync(e.examSlug)?.title ?? e.examSlug, slug: e.examSlug, score: e.score, grade: e.grade, submittedAt: e.submittedAt })),
    avgGrade,
    weaknesses,
    strengths,
    activities: u.activities,
    wrongRecently,
    daily,
  };
}

export type UserStats = ReturnType<typeof computeStats>;
