"use client";
import { createContext, useContext, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { SectionCompleteButton } from "@/components/common/section-complete";

const Ctx = createContext<{ done: Set<string>; toggle: (k: string, v: boolean) => void } | null>(null);

/** Gemeinsamer Fortschrittszustand der Abschnitte einer Kapitelseite */
export function SectionProgressProvider({ initial, children }: { initial: string[]; children: React.ReactNode }) {
  const [done, setDone] = useState(() => new Set(initial));
  const toggle = (k: string, v: boolean) =>
    setDone((d) => {
      const n = new Set(d);
      if (v) n.add(k);
      else n.delete(k);
      return n;
    });
  return <Ctx.Provider value={{ done, toggle }}>{children}</Ctx.Provider>;
}

export function ChapterProgressBar({ keys }: { keys: string[] }) {
  const ctx = useContext(Ctx)!;
  const n = keys.filter((k) => ctx.done.has(k)).length;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Kapitelfortschritt</span>
        <span className="font-medium">
          {n}/{keys.length} Abschnitte
        </span>
      </div>
      <Progress value={(n / Math.max(1, keys.length)) * 100} />
    </div>
  );
}

export function SectionToggle({ sectionKey, label }: { sectionKey: string; label: string }) {
  const ctx = useContext(Ctx)!;
  return <SectionCompleteButton sectionKey={sectionKey} label={label} initial={ctx.done.has(sectionKey)} onChange={(v) => ctx.toggle(sectionKey, v)} />;
}

export function SectionCheck({ sectionKey }: { sectionKey: string }) {
  const ctx = useContext(Ctx)!;
  return ctx.done.has(sectionKey) ? <span className="text-success">✓</span> : null;
}
