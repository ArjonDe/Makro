"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Aufklappbarer Bereich (z. B. Lösungswege) */
export function Reveal({ label, children, defaultOpen = false, className }: { label: string; children: React.ReactNode; defaultOpen?: boolean; className?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={className}>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 text-sm font-medium text-primary hover:underline" aria-expanded={open}>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        {label}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}
