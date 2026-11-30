import { estimatePower } from "./power";
import { categories, type Category, type CompatibilityStatus, type Connectors, type PowerPlug, type ResolvedSelection } from "./types";

type IssueStatus = Exclude<CompatibilityStatus, "COMPATIBLE">;
export type Issue = { id: string; message: string; categories: readonly Category[]; status: IssueStatus };
const priority = { COMPATIBLE: 0, UNKNOWN: 1, WARNING: 2, INCOMPATIBLE: 3 } as const;

export function strongestStatus(issues: readonly Issue[], initial: CompatibilityStatus = "COMPATIBLE") {
  return issues.reduce<CompatibilityStatus>((status, issue) => priority[issue.status] > priority[status] ? issue.status : status, initial);
}

function compare<A, B>(a: A | null | undefined, b: B | null | undefined, pass: (first: A, second: B) => boolean) {
  return a == null || b == null ? null : pass(a, b);
}
const fits = (required: number, available: number) => required <= available;
const same = <T,>(a: T, b: T) => a === b;
const includes = <T,>(value: T, list: readonly T[]) => list.includes(value);

export function checkCompatibility(selection: ResolvedSelection, biosVersion = "") {
  const { cpu, gpu, board, ram, storage, psu, case: tower, cooler } = selection;
  const issues: Issue[] = [];
  const checked = new Set<Category>();
  const add = (id: string, keys: readonly Category[], status: IssueStatus, message: string) => {
    issues.push({ id, categories: keys, status, message });
  };
  function check(id: string, keys: readonly Category[], result: boolean | null, conflict: string, unknown: string) {
    keys.forEach((key) => checked.add(key));
    if (result === false) add(id, keys, "INCOMPATIBLE", conflict);
    if (result === null) add(id, keys, "UNKNOWN", unknown);
  }

  if (cpu && board) {
    const keys = ["cpu", "board"] as const;
    const socket = compare(cpu.specs.socket, board.specs.socket, same);
    check("cpu-socket", keys, socket, `Сокет процессора ${cpu.specs.socket}, а у платы — ${board.specs.socket}.`, "Не удалось сверить сокет процессора и платы.");
    if (socket !== false) {
      const minimum = board.specs.cpuSupport?.[cpu.id];
      const listedChipset = compare(board.specs.chipset, cpu.specs.chipsets, includes);
      if (board.specs.unsupportedCpuIds.includes(cpu.id)) {
        add("cpu-chipset", keys, "INCOMPATIBLE", "Производитель не поддерживает этот процессор на выбранной платформе.");
      } else if (!minimum) {
        if (listedChipset !== true) add("cpu-chipset-data", keys, "UNKNOWN", "Связка чипсета и процессора требует сверки с таблицей производителя.");
        add("cpu-bios-data", keys, "WARNING", "Минимальная версия BIOS для этой пары не подтверждена. Сверь список CPU для точной ревизии платы.");
      } else if (!/^\d{4}$/.test(biosVersion.trim())) {
        add("cpu-bios-missing", keys, "WARNING", minimum === "all"
          ? "В таблице производителя допустимы все версии. Укажи установленный BIOS в формате из четырёх цифр."
          : `Для процессора нужен BIOS ${minimum} или новее. Укажи установленную версию в формате из четырёх цифр.`);
      } else if (minimum !== "all" && Number(biosVersion) < Number(minimum)) {
        add("cpu-bios-old", keys, "INCOMPATIBLE", `Установлен BIOS ${biosVersion.trim()}. Для этого процессора требуется ${minimum} или новее.`);
      }
    }
  }

  if (cpu && ram) check("cpu-memory", ["cpu", "ram"], compare(ram.specs.memory, cpu.specs.memory, includes), "Контроллер памяти процессора не поддерживает выбранный тип RAM.", "Не подтверждён тип памяти, поддерживаемый процессором.");
  if (board && ram) {
    const keys = ["board", "ram"] as const;
    check("ram-type", keys, compare(board.specs.memory, ram.specs.memory, same), `Плата поддерживает ${board.specs.memory}, а комплект — ${ram.specs.memory}.`, "Неизвестен тип RAM или платы.");
    check("ram-slots", keys, compare(ram.specs.modules, board.specs.ramSlots, fits), "В комплекте памяти больше модулей, чем слотов на плате.", "Неизвестно число модулей или слотов RAM.");
    check("ram-capacity", keys, compare(ram.specs.capacityGb, board.specs.maxRamGb, fits), `Объём памяти превышает поддерживаемые платой ${board.specs.maxRamGb} ГБ.`, "Не подтверждён максимальный объём памяти.");
  }
  if (board && tower) check("board-form", ["board", "case"], compare(board.specs.form, tower.specs.forms, includes), `Корпус не поддерживает плату формата ${board.specs.form}.`, "Не подтверждён формат платы или список форматов корпуса.");
  if (gpu && board) check("gpu-pcie", ["gpu", "board"], board.specs.pcieX16Gen == null ? null : board.specs.pcieX16Gen > 0, "На плате нет слота PCIe x16.", "Не подтверждён слот PCIe x16 для видеокарты.");
  if (gpu && tower) {
    const keys = ["gpu", "case"] as const;
    check("gpu-length", keys, compare(gpu.specs.lengthMm, tower.specs.gpuLimitMm, fits), `Видеокарта длиннее лимита корпуса (${gpu.specs.lengthMm} / ${tower.specs.gpuLimitMm} мм).`, "Неизвестна длина видеокарты или допустимая длина в корпусе.");
    check("gpu-slots", keys, compare(gpu.specs.slots, tower.specs.gpuSlots, (slots, available) => Math.ceil(slots) <= available), `Видеокарта занимает ${gpu.specs.slots} слота, в корпусе доступно ${tower.specs.gpuSlots}.`, "Не подтверждена толщина видеокарты или число доступных слотов.");
  }
  if (cpu && cooler) check("cooler-socket", ["cpu", "cooler"], compare(cpu.specs.socket, cooler.specs.sockets, includes), `У кулера нет крепления для ${cpu.specs.socket}.`, "Не подтверждено крепление кулера для выбранного сокета.");
  if (cooler && tower) {
    const keys = ["cooler", "case"] as const;
    if (cooler.specs.kind === "air") check("cooler-height", keys, compare(cooler.specs.heightMm, tower.specs.coolerLimitMm, fits), `Кулер выше лимита корпуса (${cooler.specs.heightMm} / ${tower.specs.coolerLimitMm} мм).`, "Не подтверждена высота кулера или допустимая высота в корпусе.");
    else {
      check("radiator-size", keys, compare(cooler.specs.radiatorMm, tower.specs.radiatorSizesMm, includes), `Корпус не поддерживает радиатор ${cooler.specs.radiatorMm} мм.`, "Не подтверждён размер радиатора или его поддержка корпусом.");
      if (gpu) add("combined-clearance", ["gpu", "case", "cooler"], "WARNING", "Сверь зазоры видеокарты после установки радиатора и вентиляторов.");
    }
  }

  if (storage && !storage.specs.interface) add("storage-interface", ["storage", "board"], "UNKNOWN", "Интерфейс накопителя неизвестен.");
  if (storage && board && storage.specs.interface === "M.2 NVMe") {
    const slots = board.specs.m2;
    const length = storage.specs.lengthMm;
    const match = slots?.some((slot) => slot.protocol === "NVMe" && length != null && slot.lengthsMm?.includes(length));
    const unknown = slots == null || (slots.length > 0 && (length == null || slots.some((slot) => slot.lengthsMm === null)));
    check("storage-m2", ["storage", "board"], match ? true : unknown ? null : false, "На плате нет слота M.2 NVMe нужной длины.", "Не подтверждена длина накопителя или список поддерживаемых размеров M.2.");
  }
  if (storage?.specs.interface === "SATA") {
    if (board) check("storage-sata", ["storage", "board"], compare(1, board.specs.sataPorts, fits), "На плате нет SATA-порта.", "Неизвестно, есть ли на плате SATA-порт.");
    if (tower) check("storage-bay", ["storage", "case"], compare(1, storage.specs.bay ? tower.specs.bays?.[storage.specs.bay] : null, fits), `В корпусе нет отсека ${storage.specs.bay}″.`, "Не подтверждён подходящий отсек для SATA-накопителя.");
  }

  function checkPlugs(id: string, key: Category, required: Connectors | null) {
    if (!psu) return;
    const available = psu.specs.connectors;
    const counts = required && Object.entries(required) as [PowerPlug, number][] | null;
    const missing = counts?.find(([plug, count]) => available?.[plug] != null && available[plug] < count);
    const unknown = !counts || counts.some(([plug, count]) => count > 0 && available?.[plug] == null);
    check(id, [key, "psu"], missing ? false : unknown ? null : true, missing ? `БП не хватает разъёмов ${missing[0]} (нужно ${missing[1]}).` : "", "Набор нужных или доступных разъёмов питания не подтверждён. Сверь точную модель БП.");
  }
  if (gpu) checkPlugs("gpu-power", "gpu", gpu.specs.connectors);
  if (board) checkPlugs("board-power", "board", board.specs.connectors);
  if (storage?.specs.interface === "SATA") checkPlugs("storage-power", "storage", { SATA: 1 });
  if (psu && tower) check("psu-form", ["psu", "case"], compare(psu.specs.form, tower.specs.psuForms, includes), "Форм-фактор блока питания не поддерживается корпусом.", "Не подтверждён форм-фактор БП или корпуса.");

  if (cpu || gpu) {
    const powerKeys: Category[] = [...(cpu ? ["cpu" as const] : []), ...(gpu ? ["gpu" as const] : []), "psu"];
    const { watts, powerComplete, recommendedPsu, documentedWatts } = estimatePower(selection);
    if (!psu || psu.specs.capacityW == null) {
      add("psu-model", ["psu"], "WARNING", "Укажи точную модель блока питания, чтобы проверить мощность и разъёмы.");
    } else {
      if (powerComplete) powerKeys.forEach((key) => checked.add(key));
      const capacity = psu.specs.capacityW;
      if (documentedWatts > capacity) add("psu-capacity", powerKeys, "INCOMPATIBLE", `Сумма известных мощностей CPU и GPU (${documentedWatts} Вт) превышает ${capacity} Вт блока питания.`);
      else if (recommendedPsu > capacity) add("psu-headroom", powerKeys, "WARNING", `Блок питания ниже ориентира ${recommendedPsu} Вт. Расчётная нагрузка — около ${watts} Вт по имеющимся данным.`);
      if (!powerComplete && cpu && gpu) add("psu-load-data", powerKeys, "UNKNOWN", "Без подтверждённых лимитов CPU и GPU оценка мощности неполная.");
      if (!psu.specs.connectors) add("psu-model", ["psu"], "WARNING", "Для блока питания не подтверждён список кабелей и разъёмов. Сверь точную модель.");
    }
  }

  const complete = categories.every((category) => Boolean(selection[category]));
  return { complete, issues, checked, status: strongestStatus(issues, complete ? "COMPATIBLE" : "UNKNOWN") };
}
