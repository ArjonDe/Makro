import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { TutorChat } from "@/components/tutor/tutor-chat";

export const metadata: Metadata = { title: "KI-Tutor" };

export default function TutorPage() {
  return (
    <div>
      <PageHeader title="KI-Tutor" description="Stelle Fragen zur Vorlesung. Der Tutor antwortet auf Basis der Kursinhalte (Kapitel, Glossar, Formeln, Folienfragen) und verlinkt die passenden Stellen." />
      <TutorChat />
    </div>
  );
}
