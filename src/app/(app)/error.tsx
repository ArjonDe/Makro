"use client";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-xl font-semibold">Da ist etwas schiefgelaufen</h1>
      <p className="max-w-md text-muted-foreground">
        {error.message.includes("database") || error.message.includes("prisma")
          ? "Die Datenbank ist nicht erreichbar. Prüfe DATABASE_URL und ob der Seed ausgeführt wurde."
          : "Bitte versuche es erneut."}
      </p>
      <Button onClick={reset}>Erneut versuchen</Button>
    </div>
  );
}
