import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const ramParts: readonly Part<"ram">[] = [
  { id: "fury-beast-16", category: "ram", brand: "Kingston", name: "FURY Beast DDR4 16 ГБ (2 × 8)", price: demoPrice(490000),
    specs: {"memory": "DDR4", "capacityGb": 16, "modules": 2, "speed": 3200},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr4-memory"] },
  { id: "fury-beast-32", category: "ram", brand: "Kingston", name: "FURY Beast DDR5 32 ГБ (2 × 16)", price: demoPrice(1180000),
    specs: {"memory": "DDR5", "capacityGb": 32, "modules": 2, "speed": 6000},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr5-memory"] },
  { id: "trident-z5-64", category: "ram", brand: "G.Skill", name: "Trident Z5 Neo DDR5 64 ГБ (2 × 32)", price: demoPrice(2290000),
    specs: {"memory": "DDR5", "capacityGb": 64, "modules": 2, "speed": 6000},
    sources: ["https://www.gskill.com/product/165/393/1665020366/F5-6000J3040G32GX2-TZ5N"] },
  { id: "fury-ddr4-32", category: "ram", brand: "Kingston", name: "FURY Beast DDR4 32 ГБ (2 × 16)", price: demoPrice(null),
    specs: {"memory": "DDR4", "capacityGb": 32, "modules": 2, "speed": 3200},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr4-memory"] },
  { id: "fury-ddr4-64", category: "ram", brand: "Kingston", name: "FURY Beast DDR4 64 ГБ (2 × 32)", price: demoPrice(null),
    specs: {"memory": "DDR4", "capacityGb": 64, "modules": 2, "speed": 3200},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr4-memory"] },
  { id: "fury-ddr5-16", category: "ram", brand: "Kingston", name: "FURY Beast DDR5 16 ГБ (1 × 16)", price: demoPrice(null),
    specs: {"memory": "DDR5", "capacityGb": 16, "modules": 1, "speed": 6000},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr5-memory"] },
  { id: "fury-ddr5-64", category: "ram", brand: "Kingston", name: "FURY Beast DDR5 64 ГБ (2 × 32)", price: demoPrice(null),
    specs: {"memory": "DDR5", "capacityGb": 64, "modules": 2, "speed": 6000},
    sources: ["https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr5-memory"] },
];
