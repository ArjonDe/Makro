"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Check, Loader2, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export function pageKeyFromPath(pathname: string) {
  const k = pathname.replace(/^\/+|\/+$/g, "");
  return k || "dashboard";
}

type SaveState = "idle" | "saving" | "saved" | "error";

/** Notizen zur aktuellen Seite – automatische Speicherung beim Tippen */
export function useNote(pageKey: string, title: string) {
  const [content, setContent] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [state, setState] = useState<SaveState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef({ pageKey, title, content: "" });

  useEffect(() => {
    let alive = true;
    setLoaded(false);
    fetch(`/api/notes?pageKey=${encodeURIComponent(pageKey)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive) return;
        setContent(d?.note?.content ?? "");
        latest.current = { pageKey, title, content: d?.note?.content ?? "" };
        setLoaded(true);
        setState("idle");
      })
      .catch(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey]);

  const save = useCallback(async () => {
    const { pageKey: k, title: t, content: c } = latest.current;
    setState("saving");
    try {
      const r = await fetch("/api/notes", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pageKey: k, title: t, content: c }), keepalive: true });
      setState(r.ok ? "saved" : "error");
    } catch {
      setState("error");
    }
  }, []);

  const update = useCallback(
    (value: string) => {
      setContent(value);
      latest.current = { pageKey, title, content: value };
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(save, 700);
    },
    [pageKey, title, save],
  );

  // Ausstehende Änderungen beim Verlassen sichern
  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
        void save();
      }
    },
    [save, pageKey],
  );

  return { content, update, loaded, state };
}

export function SaveIndicator({ state }: { state: SaveState }) {
  if (state === "saving")
    return (
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin" /> speichert …
      </span>
    );
  if (state === "saved")
    return (
      <span className="flex items-center gap-1 text-xs text-success">
        <Check className="h-3 w-3" /> gespeichert
      </span>
    );
  if (state === "error") return <span className="text-xs text-destructive">Speichern fehlgeschlagen</span>;
  return <span className="text-xs text-muted-foreground">automatische Speicherung</span>;
}

export function NotesEditor({ pageKey, title, rows = 14 }: { pageKey: string; title: string; rows?: number }) {
  const { content, update, loaded, state } = useNote(pageKey, title);
  return (
    <div className="flex flex-col gap-2">
      <Textarea
        rows={rows}
        value={content}
        disabled={!loaded}
        onChange={(e) => update(e.target.value)}
        placeholder={loaded ? "Eigene Notizen, Eselsbrücken, offene Fragen … (Markdown möglich)" : "Lade …"}
        className="font-mono text-sm"
      />
      <SaveIndicator state={state} />
    </div>
  );
}

export function NotesDrawer() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const pageKey = pageKeyFromPath(pathname);
  useEffect(() => {
    if (open) setTitle(document.title.replace(/ · Makro Kompakt$/, "") || pageKey);
  }, [open, pageKey]);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="ghost" size="icon" aria-label="Notizen zu dieser Seite" onClick={() => setOpen(true)}>
        <NotebookPen className="h-5 w-5" />
      </Button>
      <DialogContent side="right">
        <DialogHeader>
          <DialogTitle>Notizen zu dieser Seite</DialogTitle>
          <DialogDescription>{title}</DialogDescription>
        </DialogHeader>
        {open && <NotesEditor pageKey={pageKey} title={title || pageKey} rows={18} />}
        <Link href="/notizen" className="text-sm text-primary hover:underline" onClick={() => setOpen(false)}>
          Alle Notizen anzeigen →
        </Link>
      </DialogContent>
    </Dialog>
  );
}
