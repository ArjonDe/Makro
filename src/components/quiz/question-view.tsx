"use client";
import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Markdown } from "@/components/markdown";
import { Input } from "@/components/ui/input";
import { cn, formatNumber } from "@/lib/utils";
import type { QuizQuestionEntry } from "@/content/types";
import type { QuizAnswer } from "@/store/quiz-store";

export function correctAnswerText(q: Pick<QuizQuestionEntry, "type" | "answer" | "options" | "unit">) {
  switch (q.type) {
    case "MC":
      return q.options?.[q.answer as number] ?? "";
    case "TF":
      return q.answer ? "Richtig" : "Falsch";
    case "CLOZE":
      return (q.answer as string[])[0];
    case "CALC":
      return `${formatNumber(q.answer as number, 4)}${q.unit ? ` ${q.unit}` : ""}`;
  }
}

export function QuestionView({
  q,
  value,
  onChange,
  result,
  disabled,
}: {
  q: QuizQuestionEntry;
  value: QuizAnswer | undefined;
  onChange: (v: QuizAnswer) => void;
  result?: boolean;
  disabled?: boolean;
}) {
  const answered = result !== undefined;
  return (
    <div className="space-y-4">
      <Markdown className="text-base">{q.prompt}</Markdown>

      {q.type === "MC" && (
        <div className="grid gap-2">
          {q.options?.map((opt, i) => {
            const selected = value === i;
            const isCorrect = answered && q.answer === i;
            const isWrong = answered && selected && !isCorrect;
            return (
              <button
                key={i}
                type="button"
                disabled={disabled || answered}
                onClick={() => onChange(i)}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                  !answered && selected && "border-primary bg-primary/5",
                  !answered && !selected && "hover:bg-accent",
                  isCorrect && "border-success bg-success/10",
                  isWrong && "border-destructive bg-destructive/10",
                )}
              >
                <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold", selected && "border-primary bg-primary text-primary-foreground")}>
                  {String.fromCharCode(65 + i)}
                </span>
                <Markdown inline className="flex-1">
                  {opt}
                </Markdown>
              </button>
            );
          })}
        </div>
      )}

      {q.type === "TF" && (
        <div className="grid grid-cols-2 gap-3">
          {[true, false].map((v) => {
            const selected = value === v;
            const isCorrect = answered && q.answer === v;
            const isWrong = answered && selected && !isCorrect;
            return (
              <button
                key={String(v)}
                type="button"
                disabled={disabled || answered}
                onClick={() => onChange(v)}
                className={cn(
                  "rounded-lg border p-4 text-center font-semibold transition-colors",
                  !answered && selected && "border-primary bg-primary/5",
                  !answered && !selected && "hover:bg-accent",
                  isCorrect && "border-success bg-success/10 text-success",
                  isWrong && "border-destructive bg-destructive/10 text-destructive",
                )}
              >
                {v ? "Richtig" : "Falsch"}
              </button>
            );
          })}
        </div>
      )}

      {(q.type === "CLOZE" || q.type === "CALC") && (
        <div className="flex max-w-sm items-center gap-2">
          <Input
            value={(value as string) ?? ""}
            disabled={disabled || answered}
            onChange={(e) => onChange(e.target.value)}
            inputMode={q.type === "CALC" ? "decimal" : "text"}
            placeholder={q.type === "CALC" ? "Zahl, z. B. 1234,56" : "Antwort eingeben"}
            className={cn(answered && (result ? "border-success" : "border-destructive"))}
            aria-label="Antwort"
          />
          {q.unit && <span className="text-sm text-muted-foreground">{q.unit}</span>}
        </div>
      )}

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("rounded-lg border p-4", result ? "border-success/40 bg-success/5" : "border-destructive/40 bg-destructive/5")}
        >
          <p className={cn("mb-2 flex items-center gap-2 font-semibold", result ? "text-success" : "text-destructive")}>
            {result ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            {result ? "Richtig!" : `Leider falsch – richtig ist: ${correctAnswerText(q)}`}
          </p>
          <Markdown>{q.explanation}</Markdown>
        </motion.div>
      )}
    </div>
  );
}
