import Link from "next/link";
import type { Metadata } from "next";
import { NotebookPen } from "lucide-react";
import { requireUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Markdown } from "@/components/markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { NotesEditor } from "@/components/notes/notes-drawer";

export const metadata: Metadata = { title: "Notizen" };

export default async function NotesPage() {
  const userId = await requireUserId();
  const notes = await prisma.note.findMany({ where: { userId, NOT: { pageKey: "notizen" } }, orderBy: { updatedAt: "desc" } });
  return (
    <div className="space-y-6">
      <PageHeader title="Notizen" description="Auf jeder Seite kannst du über das Notizsymbol oben rechts Notizen anlegen – sie werden automatisch gespeichert und hier gesammelt." />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Allgemeines Notizbuch</CardTitle>
        </CardHeader>
        <CardContent>
          <NotesEditor pageKey="notizen" title="Allgemeines Notizbuch" rows={10} />
        </CardContent>
      </Card>
      {notes.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
          <NotebookPen className="h-8 w-8" />
          Noch keine Seitennotizen.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((n) => (
            <Card key={n.id}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">
                    <Link href={n.pageKey === "dashboard" ? "/" : `/${n.pageKey}`} className="hover:text-primary">
                      {n.title}
                    </Link>
                  </CardTitle>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatDateTime(n.updatedAt)}</span>
                </div>
              </CardHeader>
              <CardContent>
                <Markdown className="max-h-64 overflow-y-auto text-sm">{n.content}</Markdown>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
