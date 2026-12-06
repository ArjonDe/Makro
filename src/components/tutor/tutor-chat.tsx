"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, Loader2, Send, Trash2, User } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { documentAnswer, retrieve, toSources } from "@/lib/tutor";
import { useHydrated, useUser } from "@/store/user-store";

interface Source {
  title: string;
  href: string;
  kind: string;
}
interface Msg {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[] | null;
}

const suggestions = [
  "Erkläre mir den Unterschied zwischen BIP und BNE mit einem Beispiel.",
  "Wie rechne ich den Staatsausgabenmultiplikator und das Haavelmo-Theorem?",
  "Was passiert im IS-LM-PC-Modell, wenn der Staat dauerhaft mehr ausgibt?",
  "Warum ist Geldpolitik bei festem Wechselkurs wirkungslos?",
  "Wie berechne ich die Kaufkraftparität? Zeig es an einem Beispiel.",
  "Was ist der Unterschied zwischen verankerten und adaptiven Inflationserwartungen?",
];

export function TutorChat() {
  const hydrated = useHydrated();
  const stored = useUser((s) => s.tutor);
  const setTutor = useUser((s) => s.setTutor);
  const messages: Msg[] = hydrated ? stored.map((m, i) => ({ ...m, id: String(i) })) : [];
  const [input, setInput] = useState("");
  const busy = false;
  const error = null as string | null;
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    setInput("");
    const past = useUser.getState().tutor;
    const hits = retrieve(q, past.filter((m) => m.role === "user").map((m) => m.content));
    setTutor([...past, { role: "user", content: q }, { role: "assistant", content: documentAnswer(q, hits), sources: toSources(hits) }]);
    useUser.getState().logActivity("tutor", `Frage: ${q.slice(0, 60)}`, "/tutor");
  }

  function clear() {
    if (!confirm("Gesamten Gesprächsverlauf löschen?")) return;
    setTutor([]);
  }

  return (
    <div className="flex h-[calc(100vh-11rem)] min-h-[500px] flex-col rounded-lg border bg-card">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-2">
        <div className="flex items-center gap-2 text-sm">
          <Bot className="h-4 w-4 text-primary" />
          <Badge variant="info">Lern-Assistent</Badge>
          <span className="hidden text-muted-foreground sm:inline">Antworten basieren auf den Vorlesungsunterlagen</span>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clear}>
            <Trash2 /> Verlauf löschen
          </Button>
        )}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="mx-auto max-w-2xl space-y-4 py-6 text-center">
            <Bot className="mx-auto h-10 w-10 text-primary" />
            <p className="text-lg font-semibold">Frag mich alles zur Makroökonomie-Vorlesung</p>
            <p className="text-sm text-muted-foreground">Ich suche dir zu jeder Frage die passende Definition, Formel mit Rechenbeispiel und die wichtigsten Stellen aus den Unterlagen heraus.</p>
            <div className="grid gap-2 text-left sm:grid-cols-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => void ask(s)} className="rounded-lg border p-3 text-sm hover:bg-accent">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
            <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")}>
              {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </span>
            <div className={cn("max-w-[85%] rounded-lg px-4 py-3", m.role === "user" ? "bg-primary/10" : "bg-muted/50")}>
              {m.role === "user" ? (
                <p className="whitespace-pre-wrap text-sm">{m.content}</p>
              ) : m.content ? (
                <Markdown className="text-sm">{m.content}</Markdown>
              ) : (
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              )}
              {m.role === "assistant" && m.sources && m.sources.length > 0 && m.content && (
                <div className="mt-3 border-t pt-2">
                  <p className="mb-1 text-xs font-semibold text-muted-foreground">Passende Stellen in den Unterlagen</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {m.sources.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="inline-block rounded-md border bg-background px-2 py-0.5 text-xs hover:bg-accent">
                          {s.kind}: {s.title.length > 50 ? `${s.title.slice(0, 50)}…` : s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
        {error && <p className="text-center text-sm text-destructive">{error}</p>}
        <div ref={endRef} />
      </div>

      <form
        className="flex items-end gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
      >
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void ask(input);
            }
          }}
          rows={2}
          placeholder="Frage stellen … (Enter senden, Shift+Enter neue Zeile)"
          className="min-h-[44px] resize-none"
        />
        <Button type="submit" disabled={busy || !input.trim()} size="icon" aria-label="Senden">
          {busy ? <Loader2 className="animate-spin" /> : <Send />}
        </Button>
      </form>
    </div>
  );
}
