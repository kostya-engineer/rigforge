import { parts } from "@/data/parts";
import { resolveSelection } from "./builds";
import { checkCompatibility, strongestStatus } from "./compatibility";
import type { Category, CompatibilityStatus, Part, Selection } from "./types";

export function checkSelection(selection: Selection, biosVersion = "") {
  return checkCompatibility(resolveSelection(selection), biosVersion);
}

const order: Record<CompatibilityStatus, number> = { COMPATIBLE: 0, WARNING: 1, UNKNOWN: 2, INCOMPATIBLE: 3 };

export function rankOptions(category: Category, selection: Selection, biosVersion: string) {
  const current = resolveSelection(selection);
  return parts.filter((part) => part.category === category).map((part: Part) => {
    const result = checkCompatibility({ ...current, [category]: part }, category === "board" && part.id !== selection.board ? "" : biosVersion);
    const issues = result.issues.filter((issue) => issue.categories.includes(category));
    const status = strongestStatus(issues, result.checked.has(category) ? "COMPATIBLE" : "UNKNOWN");
    return { part, status, issues };
  }).sort((a, b) => order[a.status] - order[b.status]);
}
