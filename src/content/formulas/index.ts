import type { FormulaEntry } from "../types";
import { formulasK1 } from "./k1";
import { formulasK2 } from "./k2";
import { formulasK3 } from "./k3";
import { formulasK4K5 } from "./k4-k5";

export const formulas: FormulaEntry[] = [...formulasK1, ...formulasK2, ...formulasK3, ...formulasK4K5].sort((a, b) =>
  a.code.localeCompare(b.code),
);
