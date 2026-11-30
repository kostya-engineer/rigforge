import type { Part } from "@/domain/types";

export const parts: readonly Part[] = [
  { id: "ryzen-5600", category: "cpu", brand: "AMD", name: "Ryzen 5 5600", price: 1120000, specs: { socket: "AM4", cores: 6, threads: 12, watts: 76 } },
  { id: "ryzen-7600", category: "cpu", brand: "AMD", name: "Ryzen 5 7600", price: 2350000, specs: { socket: "AM5", cores: 6, threads: 12, watts: 88 } },
  { id: "i5-14400f", category: "cpu", brand: "Intel", name: "Core i5-14400F", price: 2240000, specs: { socket: "LGA1700", cores: 10, threads: 16, watts: 148 } },
  { id: "ryzen-7900", category: "cpu", brand: "AMD", name: "Ryzen 9 7900", price: 4580000, specs: { socket: "AM5", cores: 12, threads: 24, watts: 88 } },
  { id: "ryzen-7800x3d", category: "cpu", brand: "AMD", name: "Ryzen 7 7800X3D", price: 5200000, specs: { socket: "AM5", cores: 8, threads: 16, watts: 162 } },
  { id: "rx-6600-pulse", category: "gpu", brand: "Sapphire", name: "Pulse Radeon RX 6600", price: 2890000, specs: { vramGb: 8, lengthMm: 193, watts: 140, recommendedPsuW: 500, connector: "PCIe 8-pin", plugs: 1 } },
  { id: "rx-7800-xt-pulse", category: "gpu", brand: "Sapphire", name: "Pulse Radeon RX 7800 XT", price: 6700000, specs: { vramGb: 16, lengthMm: 280, watts: 266, recommendedPsuW: 700, connector: "PCIe 8-pin", plugs: 2 } },
  { id: "rtx-4070-super-aero", category: "gpu", brand: "Gigabyte", name: "GeForce RTX 4070 SUPER AERO OC", price: 8250000, specs: { vramGb: 12, lengthMm: 300, watts: 220, recommendedPsuW: 700, connector: "16-pin", plugs: 1 } },
  { id: "rtx-4080-super-tuf", category: "gpu", brand: "ASUS", name: "TUF Gaming GeForce RTX 4080 SUPER OC", price: 15400000, specs: { vramGb: 16, lengthMm: 348.2, watts: 320, recommendedPsuW: 850, connector: "16-pin", plugs: 1 } },
  { id: "b550m-pro-vdh", category: "board", brand: "MSI", name: "B550M PRO-VDH WIFI", price: 1410000, specs: { socket: "AM4", memory: "DDR4", form: "Micro-ATX", m2Slots: 2, watts: 35 } },
  { id: "b650m-ds3h", category: "board", brand: "Gigabyte", name: "B650M DS3H", price: 1870000, specs: { socket: "AM5", memory: "DDR5", form: "Micro-ATX", m2Slots: 2, watts: 42 } },
  { id: "b650-tomahawk", category: "board", brand: "MSI", name: "MAG B650 TOMAHAWK WIFI", price: 2910000, specs: { socket: "AM5", memory: "DDR5", form: "ATX", m2Slots: 3, watts: 50 } },
  { id: "b760m-a-ddr4", category: "board", brand: "MSI", name: "PRO B760M-A WIFI DDR4", price: 2190000, specs: { socket: "LGA1700", memory: "DDR4", form: "Micro-ATX", m2Slots: 2, watts: 38 } },
  { id: "fury-beast-16", category: "ram", brand: "Kingston", name: "FURY Beast DDR4 16 ГБ (2 × 8)", price: 490000, specs: { memory: "DDR4", capacityGb: 16, speed: 3200, watts: 8 } },
  { id: "fury-beast-32", category: "ram", brand: "Kingston", name: "FURY Beast DDR5 32 ГБ (2 × 16)", price: 1180000, specs: { memory: "DDR5", capacityGb: 32, speed: 6000, watts: 10 } },
  { id: "trident-z5-64", category: "ram", brand: "G.Skill", name: "Trident Z5 Neo DDR5 64 ГБ (2 × 32)", price: 2290000, specs: { memory: "DDR5", capacityGb: 64, speed: 6000, watts: 14 } },
  { id: "sn770-1tb", category: "storage", brand: "WD", name: "Black SN770 1 ТБ", price: 790000, specs: { capacityTb: 1, interface: "M.2 NVMe", watts: 6 } },
  { id: "990-pro-2tb", category: "storage", brand: "Samsung", name: "990 PRO 2 ТБ", price: 1720000, specs: { capacityTb: 2, interface: "M.2 NVMe", watts: 9 } },
  { id: "msi-a550bn", category: "psu", brand: "MSI", name: "MAG A550BN", price: 690000, specs: { capacityW: 550, rating: "80 PLUS Bronze", pcie8Pins: 2, has16Pin: false } },
  { id: "rm750e", category: "psu", brand: "Corsair", name: "RM750e (2025)", price: 1490000, specs: { capacityW: 750, rating: "Cybenetics Gold", pcie8Pins: 2, has16Pin: true } },
  { id: "rm850e", category: "psu", brand: "Corsair", name: "RM850e (2025)", price: 1890000, specs: { capacityW: 850, rating: "Cybenetics Gold", pcie8Pins: 2, has16Pin: true } },
  { id: "pop-mini-air", category: "case", brand: "Fractal Design", name: "Pop Mini Air", price: 1050000, specs: { forms: ["Micro-ATX"], gpuLimitMm: 365, coolerLimitMm: 170, radiatorLimitMm: 240, watts: 12 } },
  { id: "4000d-airflow", category: "case", brand: "Corsair", name: "4000D AIRFLOW", price: 1390000, specs: { forms: ["ATX", "Micro-ATX"], gpuLimitMm: 360, coolerLimitMm: 170, radiatorLimitMm: 360, watts: 12 } },
  { id: "nr400-odd", category: "case", brand: "Cooler Master", name: "MasterBox NR400 (ODD)", price: 920000, specs: { forms: ["Micro-ATX"], gpuLimitMm: 346, coolerLimitMm: 166, radiatorLimitMm: 280, watts: 8 } },
  { id: "h5-flow-2022", category: "case", brand: "NZXT", name: "H5 Flow (2022)", price: 1440000, specs: { forms: ["ATX", "Micro-ATX"], gpuLimitMm: 365, coolerLimitMm: 165, radiatorLimitMm: 280, watts: 12 } },
  { id: "ak400", category: "cooler", brand: "DeepCool", name: "AK400", price: 445000, specs: { sockets: ["AM4", "AM5", "LGA1700"], heightMm: 155, watts: 4 } },
  { id: "ak620", category: "cooler", brand: "DeepCool", name: "AK620", price: 820000, specs: { sockets: ["AM4", "AM5", "LGA1700"], heightMm: 160, watts: 7 } },
  { id: "arctic-lf3-360", category: "cooler", brand: "ARCTIC", name: "Liquid Freezer III 360", price: 1390000, specs: { sockets: ["AM4", "AM5", "LGA1700"], heightMm: 0, radiatorMm: 360, watts: 15 } },
];

export const partsById = new Map(parts.map((part) => [part.id, part]));
export const partName = (part: Part) => `${part.brand} ${part.name}`;
