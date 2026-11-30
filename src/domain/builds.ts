import { partsById } from "@/data/parts";
import { estimatePower } from "./power";
import { categories, type Category, type Part, type ResolvedSelection, type Selection } from "./types";

export function isCategory(value: string): value is Category {
  return (categories as readonly string[]).includes(value);
}

export function resolveSelection(selection: Selection, catalog: ReadonlyMap<string, Part> = partsById) {
  const resolved: ResolvedSelection = {};
  for (const category of categories) {
    const id = selection[category];
    const part = id ? catalog.get(id) : undefined;
    if (part?.category === category) Object.assign(resolved, { [category]: part });
  }
  return resolved;
}

export function summarize(selection: Selection, budget: number | null = null, catalog: ReadonlyMap<string, Part> = partsById) {
  const selected = resolveSelection(selection, catalog);
  const list = Object.values(selected);
  const total = list.reduce((sum, part) => sum + (part.price.amount ?? 0), 0);
  const missingPrices = list.filter((part) => part.price.amount === null).length;
  const unresolved = categories.filter((category) => selection[category] && !selected[category]).length;
  const missing = missingPrices + unresolved;
  const priced = list.length - missingPrices;
  return {
    selected, count: list.length, total, priced, missingPrices: missing,
    estimated: list.some((part) => part.price.amount !== null && part.price.isEstimated),
    budgetDelta: budget === null || priced === 0 ? null : total - budget,
    ...estimatePower(selected),
  };
}
