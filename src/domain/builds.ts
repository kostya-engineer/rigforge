import { partsById } from "@/data/parts";
import { categories, type Category, type Part, type Selection } from "./types";

export function isCategory(value: string): value is Category {
  return (categories as readonly string[]).includes(value);
}

export function resolveSelection(selection: Selection) {
  const resolved: { [K in Category]?: Part<K> } = {};
  for (const category of categories) {
    const id = selection[category];
    const part = id ? partsById.get(id) : undefined;
    if (part?.category === category) Object.assign(resolved, { [category]: part });
  }
  return resolved;
}

export function summarize(selection: Selection) {
  const selected = resolveSelection(selection);
  const list = Object.values(selected);
  const watts = list.reduce((sum, part) => sum + ("watts" in part.specs ? part.specs.watts : 0), 0);
  return {
    selected,
    count: list.length,
    total: list.reduce((sum, part) => sum + part.price, 0),
    watts,
    recommendedPsu: Math.max(Math.ceil(watts * 1.25 / 50) * 50, selected.gpu?.specs.recommendedPsuW ?? 0),
  };
}

export function partSpecs(part: Part): [string, string][] {
  switch (part.category) {
    case "cpu":
      return [["Сокет", part.specs.socket], ["Ядра / потоки", `${part.specs.cores} / ${part.specs.threads}`], ["Расчётная нагрузка", `${part.specs.watts} Вт`]];
    case "gpu":
      return [["Видеопамять", `${part.specs.vramGb} ГБ`], ["Длина", `${part.specs.lengthMm} мм`], ["Питание", `${part.specs.plugs} × ${part.specs.connector}`], ["Ориентир мощности БП от производителя", `${part.specs.recommendedPsuW} Вт`], ["Расчётная нагрузка", `${part.specs.watts} Вт`]];
    case "board":
      return [["Сокет", part.specs.socket], ["Тип памяти", part.specs.memory], ["Форм-фактор", part.specs.form], ["Слоты M.2", String(part.specs.m2Slots)]];
    case "ram":
      return [["Тип памяти", part.specs.memory], ["Объём", `${part.specs.capacityGb} ГБ`], ["Скорость комплекта", `${part.specs.speed} МТ/с`]];
    case "storage":
      return [["Интерфейс", part.specs.interface], ["Объём", `${part.specs.capacityTb} ТБ`]];
    case "psu":
      return [["Мощность", `${part.specs.capacityW} Вт`], ["Сертификация", part.specs.rating], ["Разъёмы PCIe 8-pin", String(part.specs.pcie8Pins)], ["Кабель 16-pin", part.specs.has16Pin ? "Есть" : "Нет"]];
    case "case":
      return [["Форм-факторы плат", part.specs.forms.join(", ")], ["Лимит длины видеокарты¹", `${part.specs.gpuLimitMm} мм`], ["Лимит высоты кулера", `${part.specs.coolerLimitMm} мм`], ["Радиатор до¹", `${part.specs.radiatorLimitMm} мм`]];
    case "cooler":
      return [["Крепления", part.specs.sockets.join(", ")], [part.specs.radiatorMm ? "Радиатор" : "Высота", `${part.specs.radiatorMm ?? part.specs.heightMm} мм`]];
  }
}
