import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { examPapersSync, getExamPaper } from "@/lib/content";
import { ExamResultLoader } from "@/components/exam/exam-attempts";

export const metadata: Metadata = { title: "Auswertung" };
export const dynamicParams = false;
export function generateStaticParams() {
  return examPapersSync().map((e) => ({ slug: e.slug }));
}

export default async function ExamResultPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exam = await getExamPaper(slug);
  if (!exam) notFound();
  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        <Link href="/klausuren" className="hover:text-foreground">
          Klausuren
        </Link>{" "}
        /{" "}
        <Link href={`/klausuren/${slug}`} className="hover:text-foreground">
          {exam.title}
        </Link>{" "}
        / Auswertung
      </div>
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Auswertung: {exam.title}</h1>
      <Suspense fallback={null}>
        <ExamResultLoader slug={slug} />
      </Suspense>
    </div>
  );
}
