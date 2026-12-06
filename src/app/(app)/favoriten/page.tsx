import type { Metadata } from "next";
import { FavoritesView } from "@/components/common/favorites-view";

export const metadata: Metadata = { title: "Favoriten" };

export default function FavoritesPage() {
  return <FavoritesView />;
}
