import type { Metadata } from "next";
import Link from "next/link";
import { CheckSquare, TrendingUp } from "lucide-react";
import { phillipsModule } from "@/content/phillips";
import { requireUserId } from "@/lib/auth";
import { getFavoriteSet } from "@/lib/user-data";
import { Markdown } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavoriteButton } from "@/components/common/favorite-button";
import { Reveal } from "@/components/common/reveal";
import { PhillipsWidget } from "@/components/phillips/widgets";
import { ModelDiagram } from "@/components/diagrams/model-diagram";
import { NotesEditor } from "@/components/notes/notes-drawer";

export const metadata: Metadata = { title: "Die Phillipskurve vollständig erklärt" };

export default async function PhillipsPage() {
  const userId = await requireUserId();
  const favs = await getFavoriteSet(userId);
  const m = phillipsModule;
  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-gradient-to-br from-primary/10 via-background to-background p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge variant="info">
              <TrendingUp className="h-3 w-3" /> Lernmodul · Kapitel 3
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Die Phillipskurve vollständig erklärt</h1>
          </div>
          <FavoriteButton item={{ itemType: "kapitel", itemKey: "phillipskurve", label: "Lernmodul Phillipskurve", href: "/phillipskurve" }} initial={favs.has("kapitel:phillipskurve")} withLabel />
        </div>
        <Markdown className="mt-3">{m.intro}</Markdown>
        <p className="mt-3 text-xs text-muted-foreground">
          Quellen: Vorlesung Kapitel 3, Übungsblatt 3, Formelsammlung, Altklausuren 2023/2025; ergänzend studyflix.de (Phillipskurve). Abschnitte mit „Vertiefung“ gehen über die Vorlesung hinaus.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block" aria-label="Inhalt">
          <div className="sticky top-20 space-y-1 text-sm">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Inhalt</p>
            {m.sections.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="block rounded px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                {s.title}
              </a>
            ))}
            <a href="#uebungen" className="block rounded px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground">
              Übungsaufgaben
            </a>
            <a href="#checkliste" className="block rounded px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground">
              Checkliste
            </a>
          </div>
        </nav>
        <div className="min-w-0 space-y-6">
          {m.sections.map((s) => (
            <Card key={s.slug} id={s.slug} className="scroll-mt-20">
              <CardHeader>
                <CardTitle className="text-xl">{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Markdown>{s.body}</Markdown>
                {s.widget && <PhillipsWidget name={s.widget} />}
                {s.slug === "kurz-und-lang" && <ModelDiagram preset="phillips" />}
                {s.slug === "pc-kurve" && <ModelDiagram preset="islmpc-oil" />}
              </CardContent>
            </Card>
          ))}

          <section id="uebungen" className="scroll-mt-20 space-y-4">
            <h2 className="text-xl font-semibold">Übungsaufgaben mit Lösungsweg</h2>
            {m.exercises.map((e) => (
              <Card key={e.id}>
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={e.level === "Grundlagen" ? "success" : e.level === "Klausurniveau" ? "warning" : "secondary"}>{e.level}</Badge>
                    <CardTitle className="text-base">{e.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Markdown>{e.task}</Markdown>
                  <Reveal label="Lösungsweg anzeigen">
                    <div className="space-y-2 rounded-lg bg-success/5 p-4">
                      <ol className="list-decimal space-y-2 pl-5">
                        {e.steps.map((st, i) => (
                          <li key={i}>
                            <Markdown inline>{st}</Markdown>
                          </li>
                        ))}
                      </ol>
                      <div className="rounded-md border border-success/40 bg-background p-3">
                        <span className="font-semibold">Ergebnis: </span>
                        <Markdown inline>{e.result}</Markdown>
                      </div>
                    </div>
                  </Reveal>
                </CardContent>
              </Card>
            ))}
          </section>

          <Card id="checkliste" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckSquare className="h-5 w-5" /> Checkliste: Das musst du für die Klausur können
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {m.checklist.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="text-success">☐</span>
                    <Markdown inline>{c}</Markdown>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                Weiter üben: <Link href="/quiz?kapitel=mittlere-frist" className="text-primary hover:underline">Quiz Mittlere Frist</Link> ·{" "}
                <Link href="/kapitel/mittlere-frist#is-lm-pc" className="text-primary hover:underline">IS-LM-PC im Kapitel</Link> ·{" "}
                <Link href="/tutor" className="text-primary hover:underline">KI-Tutor fragen</Link>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Meine Notizen zur Phillipskurve</CardTitle>
            </CardHeader>
            <CardContent>
              <NotesEditor pageKey="phillipskurve" title="Phillipskurve" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
