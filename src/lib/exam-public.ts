// Entfernt Lösungen aus einer Klausur, bevor sie im Prüfungsmodus an den Browser geht
import type { ExamPart, ExamTask } from "@/content/types";

export type PublicPart = Omit<ExamPart, "solution" | "rubric" | "tf" | "correct" | "fields" | "arrows" | "diagram"> & {
  fields?: { key: string; label: string; unit?: string }[];
  arrows?: { rows: string[]; cols: string[]; cells: { key: string; row: string; col: string }[] };
};
export type PublicTask = Omit<ExamTask, "parts"> & { parts: PublicPart[] };

export function toPublicTasks(tasks: ExamTask[]): PublicTask[] {
  return tasks.map((t) => ({
    ...t,
    parts: t.parts.map((p) => ({
      id: p.id,
      label: p.label,
      prompt: p.prompt,
      points: p.points,
      kind: p.kind,
      options: p.options,
      fields: p.fields?.map((f) => ({ key: f.key, label: f.label, unit: f.unit })),
      arrows: p.arrows ? { rows: p.arrows.rows, cols: p.arrows.cols, cells: p.arrows.cells.map((c) => ({ key: c.key, row: c.row, col: c.col })) } : undefined,
    })),
  }));
}
