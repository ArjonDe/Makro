import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookOpen, Brain, ClipboardCheck, FileQuestion, FunctionSquare, GraduationCap, Library, ListChecks, Target } from "lucide-react";
import { requireUserId } from "@/lib/auth";
import { formulaDetails, getChapter, getChapters } from "@/lib/content";
import { getCompletedSections, getFavoriteSet } from "@/lib/user-data";
import { formatNumber, formatPercent } from "@/lib/utils";
import { Markdown, MathBlock } from "@/components/markdown";
import { Badge, RelevanceBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FavoriteButton } from "@/components/common/favorite-button";
import { NotesEditor } from "@/components/notes/notes-drawer";
import { ChapterTabs } from "@/components/chapter/chapter-tabs";
import { ChapterProgressBar, SectionCheck, SectionProgressProvider, SectionToggle } from "@/components/chapter/section-progress";
import { SlideQuestionCard } from "@/components/questions/slide-question-card";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = await getChapter(slug);
  return { title: c ? `Kapitel ${c.number}: ${c.title}` : "Kapitel" };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const userId = await requireUserId();
  const [c, all, done, favs] = await Promise.all([getChapter(slug), getChapters(), getCompletedSections(userId), getFavoriteSet(userId)]);
  if (!c) notFound();
  const keys = c.sections.map((s) => `${c.slug}/${s.slug}`);
  const idx = all.findIndex((x) => x.slug === c.slug);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const qTypes = c.questions.reduce<Record<string, number>>((acc, q) => ((acc[q.type] = (acc[q.type] ?? 0) + 1), acc), {});

  return (
    <SectionProgressProvider initial={[...done].filter((k) => k.startsWith(`${c.slug}/`))}>
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link href="/kapitel" className="hover:text-foreground">
              Kapitel
            </Link>
            <span>/</span>
            <span>Kapitel {c.number}</span>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                {c.number}. {c.title}
              </h1>
              <p className="text-muted-foreground">{c.subtitle}</p>
              <p className="mt-1 text-xs text-muted-foreground">Quelle: {c.source}</p>
            </div>
            <div className="flex items-center gap-2">
              {c.examShare > 0 && <Badge variant="info">Ø {formatNumber(c.examAvgPoints, 1)} Punkte · {formatPercent(c.examShare)} der Klausur</Badge>}
              <FavoriteButton item={{ itemType: "kapitel", itemKey: c.slug, label: `Kapitel ${c.number}: ${c.title}`, href: `/kapitel/${c.slug}` }} initial={favs.has(`kapitel:${c.slug}`)} withLabel />
            </div>
          </div>
          <ChapterProgressBar keys={keys} />
        </div>

        <ChapterTabs chapter={c.slug}>
          <TabsList>
            <TabsTrigger value="lernen">
              <BookOpen /> Lernen
            </TabsTrigger>
            <TabsTrigger value="zusammenfassung">
              <ListChecks /> Zusammenfassung
            </TabsTrigger>
            <TabsTrigger value="formeln">
              <FunctionSquare /> Formeln ({c.formulas.length})
            </TabsTrigger>
            <TabsTrigger value="glossar">
              <Library /> Begriffe ({c.glossary.length})
            </TabsTrigger>
            <TabsTrigger value="fragen">
              <FileQuestion /> Folienfragen ({c.slideQuestions.length})
            </TabsTrigger>
            <TabsTrigger value="ueben">
              <Target /> Üben & Klausur
            </TabsTrigger>
            <TabsTrigger value="notizen">Notizen</TabsTrigger>
          </TabsList>

          <TabsContent value="lernen" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Einführung</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Markdown>{c.intro}</Markdown>
                <div className="rounded-lg bg-primary/5 p-4">
                  <p className="mb-2 flex items-center gap-2 font-semibold">
                    <GraduationCap className="h-4 w-4 text-primary" /> Lernziele
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-sm">
                    {c.objectives.map((o) => (
                      <li key={o}>
                        <Markdown inline>{o}</Markdown>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
              <nav className="hidden lg:block" aria-label="Abschnitte">
                <div className="sticky top-20 space-y-1 text-sm">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Abschnitte</p>
                  {c.sections.map((s) => (
                    <a key={s.slug} href={`#${s.slug}`} className="flex items-start justify-between gap-2 rounded px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                      <span>{s.title}</span>
                      <SectionCheck sectionKey={`${c.slug}/${s.slug}`} />
                    </a>
                  ))}
                </div>
              </nav>
              <div className="min-w-0 space-y-6">
                {c.sections.map((s) => (
                  <Card key={s.slug} id={s.slug} className="scroll-mt-20">
                    <CardHeader className="flex-row flex-wrap items-start justify-between gap-2 space-y-0">
                      <CardTitle className="text-xl">{s.title}</CardTitle>
                      <FavoriteButton
                        item={{ itemType: "abschnitt", itemKey: `${c.slug}/${s.slug}`, label: `${c.title} › ${s.title}`, href: `/kapitel/${c.slug}#${s.slug}` }}
                        initial={favs.has(`abschnitt:${c.slug}/${s.slug}`)}
                      />
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Markdown>{s.body}</Markdown>
                      {s.keyPoints.length > 0 && (
                        <div className="rounded-lg border-l-4 border-success bg-success/5 p-4">
                          <p className="mb-1 text-sm font-semibold">Das Wichtigste</p>
                          <ul className="list-disc space-y-1 pl-5 text-sm">
                            {s.keyPoints.map((k) => (
                              <li key={k}>
                                <Markdown inline>{k}</Markdown>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="flex justify-end">
                        <SectionToggle sectionKey={`${c.slug}/${s.slug}`} label={s.title} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="zusammenfassung">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Zusammenfassung Kapitel {c.number}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="list-decimal space-y-2 pl-5">
                  {c.summary.map((x) => (
                    <li key={x}>
                      <Markdown inline>{x}</Markdown>
                    </li>
                  ))}
                </ol>
                <div className="rounded-lg border border-warning/40 bg-warning/5 p-4">
                  <p className="mb-1 font-semibold">Klausurhinweis</p>
                  <Markdown>{c.examNote}</Markdown>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="formeln" className="grid gap-4 md:grid-cols-2">
            {c.formulas.length === 0 && <p className="text-muted-foreground">Dieses Kapitel enthält keine eigenen Formeln.</p>}
            {c.formulas.map((f) => {
              const d = formulaDetails(f);
              return (
                <Card key={f.slug}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">{f.code}</Badge>
                      {f.inFormelsammlung ? <Badge variant="success">in der Formelsammlung</Badge> : <Badge variant="warning">auswendig lernen</Badge>}
                    </div>
                    <CardTitle className="pt-1 text-base">
                      <Link href={`/formeln/${f.slug}`} className="hover:text-primary">
                        {f.name}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <MathBlock latex={f.latex} />
                    <ul className="space-y-0.5 text-xs text-muted-foreground">
                      {d.variables.slice(0, 5).map((v) => (
                        <li key={v.symbol}>
                          <Markdown inline>{`$${v.symbol}$: ${v.meaning}`}</Markdown>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/formeln/${f.slug}`} className="text-sm text-primary hover:underline">
                      Beispiel, Klausuraufgabe & typische Fehler →
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="glossar" className="grid gap-3 md:grid-cols-2">
            {c.glossary.map((g) => (
              <Card key={g.slug}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">
                      <Link href={`/glossar/${g.slug}`} className="hover:text-primary">
                        {g.term}
                      </Link>
                    </CardTitle>
                    <RelevanceBadge relevance={g.relevance} />
                  </div>
                </CardHeader>
                <CardContent>
                  <Markdown className="text-sm">{g.definition}</Markdown>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="fragen" className="space-y-4">
            {c.slideQuestions.length === 0 && <p className="text-muted-foreground">Zu diesem Kapitel gibt es keine Folienfragen.</p>}
            {c.slideQuestions.map((q) => (
              <SlideQuestionCard key={q.id} q={q} favorite={favs.has(`frage:${q.id}`)} />
            ))}
          </TabsContent>

          <TabsContent value="ueben">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Target className="h-4 w-4" /> Quiz
                  </CardTitle>
                  <CardDescription>
                    {c.questions.length} Fragen ({Object.entries(qTypes).map(([k, v]) => `${v} ${k}`).join(", ")})
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={`/quiz?kapitel=${c.slug}`}>Kapitel-Quiz starten</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Brain className="h-4 w-4" /> Karteikarten
                  </CardTitle>
                  <CardDescription>{c.flashcards.length} Karten mit Spaced Repetition</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/karteikarten">Karten lernen</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ClipboardCheck className="h-4 w-4" /> Klausur
                  </CardTitle>
                  <CardDescription>Altklausuren und Probeklausuren</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/klausuren">Zu den Klausuren</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base">So kommt das Kapitel in der Klausur vor</CardTitle>
              </CardHeader>
              <CardContent>
                <Markdown>{c.examNote}</Markdown>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notizen">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Meine Notizen zu Kapitel {c.number}</CardTitle>
                <CardDescription>Werden automatisch gespeichert und sind auch über das Notizsymbol oben erreichbar.</CardDescription>
              </CardHeader>
              <CardContent>
                <NotesEditor pageKey={`kapitel/${c.slug}`} title={`Kapitel ${c.number}: ${c.title}`} rows={16} />
              </CardContent>
            </Card>
          </TabsContent>
        </ChapterTabs>

        <div className="flex justify-between gap-2 border-t pt-4">
          {prev ? (
            <Button asChild variant="outline">
              <Link href={`/kapitel/${prev.slug}`}>← {prev.number}. {prev.title}</Link>
            </Button>
          ) : (
            <span />
          )}
          {next && (
            <Button asChild>
              <Link href={`/kapitel/${next.slug}`}>
                {next.number}. {next.title} →
              </Link>
            </Button>
          )}
        </div>
      </div>
    </SectionProgressProvider>
  );
}
