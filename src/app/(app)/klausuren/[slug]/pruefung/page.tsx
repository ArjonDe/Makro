import { Suspense } from "react";
import type { Metadata } from "next";
import { examPapersSync } from "@/lib/content";
import { ExamModeLoader } from "@/components/exam/exam-attempts";

export const metadata: Metadata = { title: "Prüfungsmodus" };
export const dynamicParams = false;
export function generateStaticParams() {
  return examPapersSync().map((e) => ({ slug: e.slug }));
}

export default async function ExamModePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <Suspense fallback={null}>
      <ExamModeLoader slug={slug} />
    </Suspense>
  );
}
