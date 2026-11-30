import { summarize } from "./builds";
import { categories, type Category, type Selection } from "./types";

type Issue = { id: string; message: string; categories: Category[]; severity: "error" | "warning" };

export function checkCompatibility(selection: Selection) {
  const { selected, watts, recommendedPsu, count } = summarize(selection);
  const { cpu, gpu, board, ram, storage, psu, case: tower, cooler } = selected;
  const issues: Issue[] = [];

  if (cpu && board && cpu.specs.socket !== board.specs.socket)
    issues.push({ id: "cpu-socket", message: `Сокет процессора ${cpu.specs.socket} отличается от сокета платы ${board.specs.socket}.`, categories: ["cpu", "board"], severity: "error" });
  if (board && ram && board.specs.memory !== ram.specs.memory)
    issues.push({ id: "ram-type", message: `Плата поддерживает ${board.specs.memory}, выбрана память ${ram.specs.memory}.`, categories: ["board", "ram"], severity: "error" });
  if (board && tower && !tower.specs.forms.includes(board.specs.form))
    issues.push({ id: "board-form", message: `Корпус не вмещает плату формата ${board.specs.form}.`, categories: ["board", "case"], severity: "error" });
  if (board && storage && board.specs.m2Slots === 0)
    issues.push({ id: "storage-slot", message: "Для выбранного накопителя нужен слот M.2 NVMe.", categories: ["board", "storage"], severity: "error" });
  if (gpu && tower && gpu.specs.lengthMm > tower.specs.gpuLimitMm)
    issues.push({ id: "gpu-length", message: `Видеокарта длиннее лимита корпуса (${gpu.specs.lengthMm} / ${tower.specs.gpuLimitMm} мм).`, categories: ["gpu", "case"], severity: "error" });
  if (cpu && cooler && !cooler.specs.sockets.includes(cpu.specs.socket))
    issues.push({ id: "cooler-socket", message: `У кулера нет крепления для сокета ${cpu.specs.socket}.`, categories: ["cpu", "cooler"], severity: "error" });
  if (cooler && tower && cooler.specs.heightMm > tower.specs.coolerLimitMm)
    issues.push({ id: "cooler-height", message: `Кулер выше лимита корпуса (${cooler.specs.heightMm} / ${tower.specs.coolerLimitMm} мм).`, categories: ["cooler", "case"], severity: "error" });
  if (cooler && tower && (cooler.specs.radiatorMm ?? 0) > tower.specs.radiatorLimitMm)
    issues.push({ id: "radiator-size", message: `Корпус не поддерживает радиатор ${cooler.specs.radiatorMm} мм.`, categories: ["cooler", "case"], severity: "error" });
  if (cooler?.specs.radiatorMm && gpu && tower)
    issues.push({ id: "combined-clearance", message: "Проверьте, сколько места останется для видеокарты после установки радиатора и вентиляторов.", categories: ["gpu", "cooler", "case"], severity: "warning" });
  if (gpu && psu && (gpu.specs.connector === "16-pin" ? !psu.specs.has16Pin : gpu.specs.plugs > psu.specs.pcie8Pins))
    issues.push({ id: "gpu-power", message: `У БП нет нужных штатных разъёмов (${gpu.specs.plugs} × ${gpu.specs.connector}).`, categories: ["gpu", "psu"], severity: "error" });
  if (psu && watts > psu.specs.capacityW)
    issues.push({ id: "psu-capacity", message: `Нагрузка ${watts} Вт превышает мощность БП ${psu.specs.capacityW} Вт.`, categories: ["psu"], severity: "error" });
  else if (psu && recommendedPsu > psu.specs.capacityW)
    issues.push({ id: "psu-headroom", message: `Для видеокарты и запаса по мощности рассмотрите БП от ${recommendedPsu} Вт.`, categories: ["psu"], severity: "warning" });

  return {
    issues,
    complete: count === categories.length,
    valid: !issues.some((issue) => issue.severity === "error"),
  };
}
