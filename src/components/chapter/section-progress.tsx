"use client";
import { Progress } from "@/components/ui/progress";
import { SectionCompleteButton } from "@/components/common/section-complete";
import { useHydrated, useUser } from "@/store/user-store";

function useDone() {
  const hydrated = useHydrated();
  const sections = useUser((s) => s.sections);
  return hydrated ? sections : {};
}

/** Gelernte Abschnitte je Kapitel (Anzeige auf der Kapitelübersicht) */
export function ChapterSectionStatus({ chapter, sections }: { chapter: string; sections: { slug: string; title: string }[] }) {
  const done = useDone();
  const n = sections.filter((s) => done[`${chapter}/${s.slug}`]).length;
  return (
    <>
      <ul className="space-y-0.5 text-sm text-muted-foreground">
        {sections.map((s) => (
          <li key={s.slug} className="flex items-center gap-2">
            <span className={done[`${chapter}/${s.slug}`] ? "text-success" : "text-muted-foreground/50"}>●</span>
            {s.title}
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <Progress value={(n / Math.max(1, sections.length)) * 100} className="flex-1" />
        <span className="text-xs text-muted-foreground">
          {n}/{sections.length}
        </span>
      </div>
    </>
  );
}

export function ChapterProgressBar({ keys }: { keys: string[] }) {
  const done = useDone();
  const n = keys.filter((k) => done[k]).length;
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
  return <SectionCompleteButton sectionKey={sectionKey} label={label} />;
}

export function SectionCheck({ sectionKey }: { sectionKey: string }) {
  const done = useDone();
  return done[sectionKey] ? <span className="text-success">✓</span> : null;
}
