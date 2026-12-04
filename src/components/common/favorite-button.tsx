"use client";
import { useState, useTransition } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FavoriteRef {
  itemType: "glossar" | "formel" | "kapitel" | "abschnitt" | "frage" | "klausur" | "karte" | "quiz";
  itemKey: string;
  label: string;
  href: string;
}

export function FavoriteButton({ item, initial, size = "icon", withLabel = false }: { item: FavoriteRef; initial: boolean; size?: "icon" | "sm"; withLabel?: boolean }) {
  const [fav, setFav] = useState(initial);
  const [pending, start] = useTransition();
  const toggle = () =>
    start(async () => {
      const next = !fav;
      setFav(next);
      const r = await fetch("/api/favorites", {
        method: next ? "POST" : "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      if (!r.ok) setFav(!next);
    });
  return (
    <Button
      type="button"
      variant={withLabel ? "outline" : "ghost"}
      size={withLabel ? "sm" : size}
      onClick={toggle}
      disabled={pending}
      aria-pressed={fav}
      aria-label={fav ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
      title={fav ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
    >
      <Star className={cn("h-4 w-4 transition-colors", fav ? "fill-warning text-warning" : "text-muted-foreground")} />
      {withLabel && (fav ? "Favorit" : "Merken")}
    </Button>
  );
}
