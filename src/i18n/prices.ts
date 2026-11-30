import type { Price } from "@/domain/types";
import { money } from "./index";

export const priceLabel = (price: Price) => price.amount === null ? "Цена отсутствует" : price.isEstimated ? "Примерная цена" : "Цена";
export const priceText = (price: Price) => price.amount === null ? "—" : money(price.amount);

type Cost = { total: number; priced: number; missingPrices: number; estimated: boolean };

export function totalText(cost: Cost) {
  return cost.priced ? `${cost.estimated ? "≈ " : ""}${money(cost.total)}` : "—";
}

export function totalLabel(cost: Cost) {
  if (cost.missingPrices) return "Сумма известных цен";
  return cost.estimated ? "Примерная стоимость" : "Стоимость выбранных деталей";
}
