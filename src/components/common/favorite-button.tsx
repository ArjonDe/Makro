"use client";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsFavorite, useUser } from "@/store/user-store";

export interface FavoriteRef {
  itemType: "glossar" | "formel" | "kapitel" | "abschnitt" | "frage" | "klausur" | "karte" | "quiz";
  itemKey: string;
  label: string;
  href: string;
}

export function FavoriteButton({ item, size = "icon", withLabel = false }: { item: FavoriteRef; initial?: boolean; size?: "icon" | "sm"; withLabel?: boolean }) {
  const fav = useIsFavorite(item.itemType, item.itemKey);
  const toggleFavorite = useUser((s) => s.toggleFavorite);
  return (
    <Button
      type="button"
      variant={withLabel ? "outline" : "ghost"}
      size={withLabel ? "sm" : size}
      onClick={() => toggleFavorite(item, !fav)}
      aria-pressed={fav}
      aria-label={fav ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
      title={fav ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
    >
      <Star className={cn("h-4 w-4 transition-colors", fav ? "fill-warning text-warning" : "text-muted-foreground")} />
      {withLabel && (fav ? "Favorit" : "Merken")}
    </Button>
  );
}
