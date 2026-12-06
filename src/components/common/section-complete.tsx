"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHydrated, useUser } from "@/store/user-store";

export function SectionCompleteButton({ sectionKey, label }: { sectionKey: string; label: string }) {
  const hydrated = useHydrated();
  const done = useUser((s) => !!s.sections[sectionKey]) && hydrated;
  const setSection = useUser((s) => s.setSection);
  return (
    <Button type="button" variant={done ? "success" : "outline"} size="sm" onClick={() => setSection(sectionKey, !done, label)}>
      <motion.span key={String(done)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="flex">
        {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
      </motion.span>
      {done ? "Abgeschlossen" : "Als gelernt markieren"}
    </Button>
  );
}
