import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { TutorChat } from "@/components/tutor/tutor-chat";

export const metadata: Metadata = { title: "Lern-Assistent" };

export default function TutorPage() {
  return (
    <div>
      <PageHeader title="Lern-Assistent" description="Stelle Fragen zur Vorlesung. Der Assistent sucht passende Definitionen, Formeln mit Rechenbeispiel und Stellen aus den Unterlagen heraus und verlinkt sie." />
      <TutorChat />
    </div>
  );
}
