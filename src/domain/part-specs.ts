import type { Connectors, Part } from "./types";

const unknown = "Не подтверждено";
const show = (value: string | number | null | undefined, unit = "") => value == null ? unknown : `${value}${unit}`;
const list = (value: readonly string[] | null) => value ? value.join(", ") || "Нет" : unknown;
const power = (value: Connectors | null) => value
  ? Object.entries(value).filter(([, count]) => count > 0).map(([name, count]) => `${count} × ${name}`).join(", ") || "Не требуются"
  : unknown;

export function partSpecs(part: Part): [string, string][] {
  switch (part.category) {
    case "cpu": {
      const s = part.specs;
      return [["Сокет", show(s.socket)], ["Ядра / потоки", `${show(s.cores)} / ${show(s.threads)}`], ["TDP / базовая мощность", show(s.tdpW, " Вт")], ["Лимит мощности", show(s.watts, " Вт")], ["Память", list(s.memory)], ["Чипсеты", list(s.chipsets)]];
    }
    case "gpu": {
      const s = part.specs;
      return [["Видеопамять", show(s.vramGb, " ГБ")], ["Длина", show(s.lengthMm, " мм")], ["Толщина, слотов", show(s.slots)], ["Питание", power(s.connectors)], ["Ориентир БП производителя", show(s.recommendedPsuW, " Вт")], ["Мощность видеокарты", show(s.watts, " Вт")]];
    }
    case "board": {
      const s = part.specs;
      return [["Сокет", show(s.socket)], ["Тип памяти", show(s.memory)], ["Чипсет", show(s.chipset)], ["Форм-фактор", show(s.form)], ["Слоты RAM", show(s.ramSlots)], ["Максимум RAM", show(s.maxRamGb, " ГБ")], ["Слоты M.2 NVMe", show(s.m2?.length)], ["Порты SATA", show(s.sataPorts)], ["Основной PCIe x16", show(s.pcieX16Gen, " поколение")], ["Таблица CPU / BIOS", s.cpuSupport ? `Проверено пар: ${Object.keys(s.cpuSupport).length}` : unknown], ["Питание платы и CPU", power(s.connectors)]];
    }
    case "ram": {
      const s = part.specs;
      return [["Тип памяти", show(s.memory)], ["Объём", show(s.capacityGb, " ГБ")], ["Модули", show(s.modules)], ["Скорость комплекта", show(s.speed, " МТ/с")]];
    }
    case "storage": {
      const s = part.specs;
      return [["Интерфейс", show(s.interface)], ["Объём", show(s.capacityGb, " ГБ")], ["Тип", s.kind], [s.interface === "SATA" ? "Отсек" : "Длина", s.interface === "SATA" ? show(s.bay, "″") : show(s.lengthMm, " мм")]];
    }
    case "psu": {
      const s = part.specs;
      return [["Мощность", show(s.capacityW, " Вт")], ["Сертификация", show(s.rating)], ["Разъёмы", power(s.connectors)], ["Форм-фактор", show(s.form)]];
    }
    case "case": {
      const s = part.specs;
      return [["Форм-факторы плат", list(s.forms)], ["Лимит длины видеокарты¹", show(s.gpuLimitMm, " мм")], ["Размер корпуса", show(s.form)], ["Горизонтальные слоты", show(s.gpuSlots)], ["Лимит высоты кулера", show(s.coolerLimitMm, " мм")], ["Радиаторы¹", s.radiatorSizesMm ? list(s.radiatorSizesMm.map(String)) : unknown], ["Форм-факторы БП", list(s.psuForms)], ["Отсеки 2.5″ / 3.5″", `${show(s.bays?.["2.5"])} / ${show(s.bays?.["3.5"])}`]];
    }
    case "cooler": {
      const s = part.specs;
      return [["Крепления", list(s.sockets)], [s.kind === "liquid" ? "Радиатор" : "Высота", show(s.kind === "liquid" ? s.radiatorMm : s.heightMm, " мм")]];
    }
  }
}
