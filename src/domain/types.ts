export const categories = ["cpu", "gpu", "board", "ram", "storage", "psu", "case", "cooler"] as const;
export type Category = (typeof categories)[number];
export type Socket = "AM4" | "AM5" | "LGA1700";
export type Memory = "DDR4" | "DDR5";
export type FormFactor = "ATX" | "Micro-ATX";
export type GpuPower = "PCIe 8-pin" | "16-pin";

type Specs = {
  cpu: { socket: Socket; cores: number; threads: number; watts: number };
  gpu: { vramGb: number; lengthMm: number; watts: number; recommendedPsuW: number; connector: GpuPower; plugs: number };
  board: { socket: Socket; memory: Memory; form: FormFactor; m2Slots: number; watts: number };
  ram: { memory: Memory; capacityGb: number; speed: number; watts: number };
  storage: { capacityTb: number; interface: "M.2 NVMe"; watts: number };
  psu: { capacityW: number; rating: string; pcie8Pins: number; has16Pin: boolean };
  case: { forms: readonly FormFactor[]; gpuLimitMm: number; coolerLimitMm: number; radiatorLimitMm: number; watts: number };
  cooler: { sockets: readonly Socket[]; heightMm: number; radiatorMm?: number; watts: number };
};

export type Part<K extends Category = Category> = {
  [C in K]: { id: string; category: C; brand: string; name: string; price: number; specs: Specs[C] };
}[K];

export type Selection = Partial<Record<Category, string>>;
export type Goal = "1080p" | "1440p" | "work" | "4k";
export type Preset = {
  id: string;
  name: string;
  title: string;
  goal: Goal;
  label: string;
  description: string;
  selection: Selection;
  image: string;
  tone: "cyan" | "blue" | "purple" | "amber";
};
export type SavedBuild = { id: string; name: string; selection: Selection };
