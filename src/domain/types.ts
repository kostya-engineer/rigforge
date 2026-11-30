export const categories = ["cpu", "gpu", "board", "ram", "storage", "psu", "case", "cooler"] as const;
export type Category = (typeof categories)[number];
export type Socket = "AM4" | "AM5" | "LGA1700";
export type Memory = "DDR4" | "DDR5";
export type FormFactor = "ATX" | "Micro-ATX" | "Mini-ITX" | "E-ATX";
export type PsuForm = "ATX" | "SFX" | "SFX-L";
export type DriveBay = "2.5" | "3.5";
export type PowerPlug = "ATX 24-pin" | "EPS 8-pin" | "PCIe 6-pin" | "PCIe 8-pin" | "16-pin" | "SATA";
export type Connectors = Partial<Record<PowerPlug, number>>;
export type M2Slot = { protocol: "NVMe"; lengthsMm: readonly number[] | null };
export type CompatibilityStatus = "COMPATIBLE" | "INCOMPATIBLE" | "WARNING" | "UNKNOWN";
export type Price = { amount: number | null; currency: "UZS"; source: string | null; updatedAt: string | null; isEstimated: boolean };

export type Specs = {
  cpu: { socket: Socket | null; cores: number | null; threads: number | null; tdpW: number | null; watts: number | null; memory: readonly Memory[] | null; chipsets: readonly string[] | null };
  gpu: { vramGb: number | null; lengthMm: number | null; slots: number | null; watts: number | null; recommendedPsuW: number | null; connectors: Connectors | null };
  board: { socket: Socket | null; chipset: string | null; memory: Memory | null; form: FormFactor | null; ramSlots: number | null; maxRamGb: number | null; m2: readonly M2Slot[] | null; sataPorts: number | null; pcieX16Gen: number | null; connectors: Connectors | null; cpuSupport: Readonly<Record<string, string>> | null; unsupportedCpuIds: readonly string[] };
  ram: { memory: Memory | null; capacityGb: number | null; modules: number | null; speed: number | null };
  storage: { capacityGb: number | null; kind: "SSD" | "HDD"; interface: "M.2 NVMe" | "SATA" | null; lengthMm: number | null; bay: DriveBay | null };
  psu: { capacityW: number | null; rating: string | null; connectors: Connectors | null; form: PsuForm | null };
  case: { form: "Full Tower" | "Mid Tower" | "Mini Tower" | "SFF" | null; forms: readonly FormFactor[] | null; gpuLimitMm: number | null; gpuSlots: number | null; coolerLimitMm: number | null; radiatorSizesMm: readonly number[] | null; bays: Partial<Record<DriveBay, number>> | null; psuForms: readonly PsuForm[] | null };
  cooler: { kind: "air" | "liquid"; sockets: readonly Socket[] | null; heightMm: number | null; radiatorMm: number | null };
};

export type Part<K extends Category = Category> = {
  [C in K]: { id: string; category: C; brand: string; name: string; price: Price; specs: Specs[C]; sources?: readonly string[] };
}[K];

export type Selection = Partial<Record<Category, string>>;
export type ResolvedSelection = { [K in Category]?: Part<K> };
export type Goal = "1080p" | "1440p" | "work" | "4k";
export type Preset = {
  id: string; name: string; title: string; goal: Goal; label: string; description: string;
  selection: Selection; image: string; tone: "cyan" | "blue" | "purple" | "amber";
};
export type SavedBuild = { id: string; name: string; selection: Selection; biosVersion?: string };
