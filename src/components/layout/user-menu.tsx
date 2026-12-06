"use client";
import { useEffect, useRef, useState } from "react";
import { Download, RotateCcw, Upload, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHydrated, useUser } from "@/store/user-store";

const KEYS = ["sections", "quizAttempts", "cards", "notes", "favorites", "exams", "activities", "tutor", "name", "lastPath"] as const;

/** Profil und Datensicherung: Der Lernstand liegt im Browser – hier exportieren/importieren. */
export function UserMenu() {
  const hydrated = useHydrated();
  const name = useUser((s) => s.name);
  const setName = useUser((s) => s.setName);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const exportData = () => {
    const s = useUser.getState();
    const data = Object.fromEntries(KEYS.map((k) => [k, s[k]]));
    const blob = new Blob([JSON.stringify({ app: "makro-kompakt", version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `makro-lernstand-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importData = async (file: File) => {
    try {
      const json = JSON.parse(await file.text());
      if (json?.app !== "makro-kompakt" || typeof json.data !== "object") throw new Error();
      if (!confirm("Lernstand aus der Datei übernehmen? Der aktuelle Stand in diesem Browser wird ersetzt.")) return;
      const data = Object.fromEntries(KEYS.filter((k) => k in json.data).map((k) => [k, json.data[k]]));
      useUser.getState().importAll(data);
      alert("Lernstand importiert.");
    } catch {
      alert("Die Datei ist keine gültige Sicherung von Makro Kompakt.");
    }
  };

  const reset = () => {
    if (confirm("Gesamten Lernstand in diesem Browser löschen? Das kann nicht rückgängig gemacht werden.")) useUser.getState().resetAll();
  };

  const initial = (hydrated && name ? name : "?").slice(0, 1).toUpperCase();
  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" size="icon" aria-label="Profil und Datensicherung" onClick={() => setOpen((o) => !o)}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">{initial}</span>
      </Button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-72 space-y-2 rounded-lg border bg-popover p-3 shadow-lg">
          <label className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input value={hydrated ? name : ""} onChange={(e) => setName(e.target.value.slice(0, 40))} placeholder="Dein Name (optional)" className="h-8" />
          </label>
          <p className="text-xs text-muted-foreground">Dein Lernstand wird nur in diesem Browser gespeichert. Mit einer Sicherung kannst du ihn auf ein anderes Gerät übertragen.</p>
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={exportData}>
            <Download className="h-4 w-4" /> Lernstand sichern (Datei)
          </button>
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Sicherung laden
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importData(f);
              e.target.value = "";
            }}
          />
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-destructive hover:bg-accent" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Lernstand zurücksetzen
          </button>
        </div>
      )}
    </div>
  );
}
