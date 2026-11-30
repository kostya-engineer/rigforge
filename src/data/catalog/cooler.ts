import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const coolerParts: readonly Part<"cooler">[] = [
  { id: "ak400", category: "cooler", brand: "DeepCool", name: "AK400", price: demoPrice(445000),
    specs: {"kind": "air", "sockets": ["AM4", "AM5", "LGA1700"], "heightMm": 155, "radiatorMm": null},
    sources: ["https://www.deepcool.com/products/Cooling/cpuaircoolers/AK400-Performance-CPU-Cooler-1700-AM5/2021/15222.shtml"] },
  { id: "ak620", category: "cooler", brand: "DeepCool", name: "AK620", price: demoPrice(820000),
    specs: {"kind": "air", "sockets": ["AM4", "AM5", "LGA1700"], "heightMm": 160, "radiatorMm": null},
    sources: ["https://global.deepcool.com/products/Cooling/cpuaircoolers/AK620-High-Performance-CPU-Cooler-1851-1700-AM5/2024/13067.shtml"] },
  { id: "arctic-lf3-360", category: "cooler", brand: "ARCTIC", name: "Liquid Freezer III 360", price: demoPrice(1390000),
    specs: {"kind": "liquid", "sockets": ["AM4", "AM5", "LGA1700"], "heightMm": null, "radiatorMm": 360},
    sources: ["https://www.arctic.de/en/Liquid-Freezer-III-360/ACFRE00136A"] },
  { id: "nh-u12s-redux", category: "cooler", brand: "Noctua", name: "NH-U12S redux", price: demoPrice(null),
    specs: {"kind": "air", "sockets": ["AM4", "AM5", "LGA1700"], "heightMm": 158, "radiatorMm": null},
    sources: ["https://www.noctua.at/en/products/nh-u12s-redux/specifications"] },
  { id: "arctic-lf3-240", category: "cooler", brand: "ARCTIC", name: "Liquid Freezer III 240", price: demoPrice(null),
    specs: {"kind": "liquid", "sockets": ["AM4", "AM5", "LGA1700"], "heightMm": null, "radiatorMm": 240},
    sources: ["https://www.arctic.de/en/Liquid-Freezer-III-240/ACFRE00134A"] },
];
