"use client";
import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SectionCompleteButton({ sectionKey, label, initial, onChange }: { sectionKey: string; label: string; initial: boolean; onChange?: (done: boolean) => void }) {
  const [done, setDone] = useState(initial);
  const [pending, start] = useTransition();
  const toggle = () =>
    start(async () => {
      const next = !done;
      setDone(next);
      onChange?.(next);
      const r = await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sectionKey, completed: next, label }) });
      if (!r.ok) {
        setDone(!next);
        onChange?.(!next);
      }
    });
  return (
    <Button type="button" variant={done ? "success" : "outline"} size="sm" onClick={toggle} disabled={pending}>
      <motion.span key={String(done)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="flex">
        {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
      </motion.span>
      {done ? "Abgeschlossen" : "Als gelernt markieren"}
    </Button>
  );
}
