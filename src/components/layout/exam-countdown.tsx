"use client";
import { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";
import { examMeta } from "@/content/examAnalysis";

export function ExamCountdown() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(examMeta.date).getTime();
    const update = () => setDays(Math.ceil((target - Date.now()) / 86_400_000));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mt-4 rounded-lg border bg-background p-3 text-sm">
      <div className="flex items-center gap-2 font-medium">
        <CalendarClock className="h-4 w-4 text-primary" />
        Klausur Makroökonomie
      </div>
      <p className="mt-1 text-muted-foreground">01.02.2027, 08:00 Uhr · Audimax</p>
      {days !== null && (
        <p className="mt-1 text-lg font-bold text-primary">{days > 0 ? `noch ${days} Tage` : days === 0 ? "heute!" : "vorbei"}</p>
      )}
    </div>
  );
}
