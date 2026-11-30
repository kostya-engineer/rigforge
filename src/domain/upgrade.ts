import { parts } from "@/data/parts";
import { summarize } from "./builds";
import { checkSelection } from "./selection-check";
import type { Goal, Part, Selection } from "./types";

type UpgradeCategory = "cpu" | "gpu" | "ram" | "storage";

const priorities: Record<Goal, readonly UpgradeCategory[]> = {
  "1080p": ["cpu", "gpu", "ram", "storage"],
  "1440p": ["gpu", "cpu", "ram", "storage"],
  work: ["ram", "cpu", "storage", "gpu"],
  "4k": ["gpu", "ram", "cpu", "storage"],
};

const reasons: Record<UpgradeCategory, string> = {
  cpu: "Более высокий класс процессора для выбранной задачи.",
  gpu: "Более высокий класс видеокарты из демокаталога.",
  ram: "Больше оперативной памяти для приложений и многозадачности.",
  storage: "Больше места для игр, проектов и медиафайлов.",
};

function tier(part: Part, goal: Goal) {
  if (part.category === "ram") return part.specs.capacityGb ?? -1;
  if (part.category === "storage") return part.specs.capacityGb ?? -1;
  if (part.category === "gpu") return ["rx-6600-pulse", "rx-7800-xt-pulse", "rtx-4070-super-aero", "rtx-4080-super-tuf"].indexOf(part.id);
  return (goal === "work"
    ? ["ryzen-5600", "i5-14400f", "ryzen-7600", "ryzen-7800x3d", "ryzen-7900"]
    : ["ryzen-5600", "i5-14400f", "ryzen-7600", "ryzen-7900", "ryzen-7800x3d"]
  ).indexOf(part.id);
}

export function suggestUpgrades(selection: Selection, goal: Goal, budget: number, biosVersion = "") {
  const { selected } = summarize(selection);
  const baseline = checkSelection(selection, biosVersion);
  if (!baseline.complete || baseline.status === "INCOMPATIBLE" || !Number.isFinite(budget) || budget <= 0) return [];

  return priorities[goal].flatMap((category) => {
    const previous = selected[category];
    if (!previous) return [];
    const currentTier = tier(previous, goal);
    if (currentTier < 0) return [];
    const suggestions = parts.flatMap((part) => {
      const amount = part.price.amount;
      if (part.category !== category || amount === null || amount > budget || tier(part, goal) <= currentTier) return [];
      if (part.category === "storage" && previous.category === "storage") {
        if (previous.specs.kind === "SSD" && part.specs.kind === "HDD") return [];
        if (previous.specs.interface === "M.2 NVMe" && part.specs.interface !== "M.2 NVMe") return [];
      }
      const updated = { ...selection, [category]: part.id };
      const result = checkSelection(updated, biosVersion);
      const addedIssues = result.issues.some((issue) => !baseline.issues.some((existing) => existing.id === issue.id && existing.message === issue.message));
      return result.status !== "INCOMPATIBLE" && !addedIssues ? [{ part, previous, amount, selection: updated, reason: reasons[category] }] : [];
    });
    return suggestions.sort((a, b) => tier(b.part, goal) - tier(a.part, goal) || a.amount - b.amount).slice(0, 1);
  });
}
