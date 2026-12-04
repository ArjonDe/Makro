"use client";
import { useEffect, useState } from "react";
import { Tabs } from "@/components/ui/tabs";
import { usePrefs } from "@/store/prefs-store";

/** Tabs der Kapitelseite: merkt sich den zuletzt geöffneten Tab je Kapitel; Sprungmarken öffnen „Lernen“. */
export function ChapterTabs({ chapter, children }: { chapter: string; children: React.ReactNode }) {
  const saved = usePrefs((s) => s.chapterTab[chapter]);
  const setTab = usePrefs((s) => s.setChapterTab);
  const [value, setValue] = useState("lernen");
  useEffect(() => {
    if (window.location.hash) {
      setValue("lernen");
      const id = window.location.hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100);
    } else if (saved) setValue(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Tabs
      value={value}
      onValueChange={(v) => {
        setValue(v);
        setTab(chapter, v);
      }}
    >
      {children}
    </Tabs>
  );
}
