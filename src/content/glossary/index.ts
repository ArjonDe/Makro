import type { GlossaryEntry } from "../types";
import { glossaryK0K1 } from "./k0-k1";
import { glossaryK2 } from "./k2";
import { glossaryK3K5 } from "./k3-k5";

export const glossary: GlossaryEntry[] = [...glossaryK0K1, ...glossaryK2, ...glossaryK3K5].sort((a, b) =>
  a.term.localeCompare(b.term, "de"),
);
