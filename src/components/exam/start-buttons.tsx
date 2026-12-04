"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StartExamButtons({ slug, hasRunning }: { slug: string; hasRunning: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState<"start" | "restart" | null>(null);
  const go = async (restart: boolean) => {
    if (restart && !confirm("Den laufenden Versuch verwerfen und neu beginnen?")) return;
    setBusy(restart ? "restart" : "start");
    const r = await fetch("/api/exams/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, restart }) });
    if (r.ok) {
      const { attemptId } = await r.json();
      router.push(`/klausuren/${slug}/pruefung?versuch=${attemptId}`);
    } else setBusy(null);
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => go(false)} disabled={busy !== null} size="lg">
        {busy === "start" ? <Loader2 className="animate-spin" /> : <Play />}
        {hasRunning ? "Prüfung fortsetzen" : "Prüfungsmodus starten (90 min)"}
      </Button>
      {hasRunning && (
        <Button variant="outline" onClick={() => go(true)} disabled={busy !== null} size="lg">
          {busy === "restart" ? <Loader2 className="animate-spin" /> : <RotateCcw />}
          Neu beginnen
        </Button>
      )}
    </div>
  );
}
