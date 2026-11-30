import type { Price } from "@/domain/types";

export function demoPrice(amount: number | null): Price {
  return {
    amount,
    currency: "UZS",
    source: amount === null ? null : "Демонстрационная оценка RIGFORGE",
    updatedAt: amount === null ? null : "2026-11-30",
    isEstimated: amount !== null,
  };
}
