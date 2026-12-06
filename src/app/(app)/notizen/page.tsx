import type { Metadata } from "next";
import { NotesView } from "@/components/notes/notes-view";

export const metadata: Metadata = { title: "Notizen" };

export default function NotesPage() {
  return <NotesView />;
}
