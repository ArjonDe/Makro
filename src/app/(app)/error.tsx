"use client";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-xl font-semibold">Da ist etwas schiefgelaufen</h1>
      <p className="max-w-md text-muted-foreground">Bitte lade die Seite neu oder versuche es erneut.</p>
      <Button onClick={reset}>Erneut versuchen</Button>
    </div>
  );
}
