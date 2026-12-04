import { Markdown } from "@/components/markdown";
import { ModelDiagram } from "@/components/diagrams/model-diagram";
import { formatNumber } from "@/lib/utils";
import type { ExamPart } from "@/content/types";

export function fmtPoints(p: number) {
  return `${formatNumber(p, 2)} P.`;
}

/** Korrekte Antwort einer Teilaufgabe (für Lösungsansicht und Auswertung) */
export function CorrectAnswer({ part }: { part: ExamPart }) {
  switch (part.kind) {
    case "numeric":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {part.fields?.map((f) => (
                <tr key={f.key} className="border-b last:border-0">
                  <td className="py-1 pr-4">
                    <Markdown inline>{f.label}</Markdown>
                  </td>
                  <td className="py-1 text-right font-semibold tabular-nums">
                    {formatNumber(f.answer, 4)}
                    {f.unit ? ` ${f.unit}` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "tf":
      return <p className="font-semibold">{part.tf ? "Richtig" : "Falsch"}</p>;
    case "mc":
      return <Markdown className="font-semibold">{part.options?.[part.correct ?? 0] ?? ""}</Markdown>;
    case "arrows":
      return <ArrowTable part={part} />;
    default:
      return null;
  }
}

export function ArrowTable({ part, given, details }: { part: ExamPart; given?: Record<string, unknown>; details?: Record<string, boolean> }) {
  const a = part.arrows;
  if (!a) return null;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-center text-sm">
        <thead>
          <tr>
            <th />
            {a.cols.map((c) => (
              <th key={c} className="px-2 py-1 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {a.rows.map((r) => (
            <tr key={r} className="border-t">
              <td className="py-1 pr-2 text-left">{r}</td>
              {a.cols.map((c) => {
                const cell = a.cells.find((x) => x.row === r && x.col === c);
                if (!cell) return <td key={c} />;
                const g = given?.[cell.key];
                const ok = details?.[cell.key];
                return (
                  <td key={c} className="px-2 py-1 text-lg">
                    {given ? (
                      <span className={ok ? "text-success" : "text-destructive"}>
                        {(g as string) || "·"}
                        {!ok && <span className="ml-1 text-xs text-muted-foreground">({cell.answer})</span>}
                      </span>
                    ) : (
                      cell.answer
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PartSolution({ part, showAnswer = true }: { part: ExamPart; showAnswer?: boolean }) {
  return (
    <div className="space-y-3 rounded-lg border border-success/30 bg-success/5 p-4">
      {showAnswer && part.kind !== "open" && (
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-success">Lösung</p>
          <CorrectAnswer part={part} />
        </div>
      )}
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-success">{part.kind === "open" ? "Musterlösung" : "Lösungsweg"}</p>
        <Markdown>{part.solution}</Markdown>
      </div>
      {part.diagram && <ModelDiagram preset={part.diagram} />}
      {part.rubric && part.rubric.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Bewertungskriterien</p>
          <ul className="list-disc space-y-0.5 pl-5 text-sm">
            {part.rubric.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
