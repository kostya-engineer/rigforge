import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const caseParts: readonly Part<"case">[] = [
  { id: "pop-mini-air", category: "case", brand: "Fractal Design", name: "Pop Mini Air", price: demoPrice(1050000),
    specs: {"form": "Mini Tower", "forms": ["Micro-ATX", "Mini-ITX"], "gpuLimitMm": 365, "gpuSlots": 4, "coolerLimitMm": 170, "radiatorSizesMm": [120, 140, 240], "bays": {"2.5": 2, "3.5": 2}, "psuForms": ["ATX"]},
    sources: ["https://support.fractal-design.com/support/solutions/articles/4000184327-pop-mini"] },
  { id: "4000d-airflow", category: "case", brand: "Corsair", name: "4000D AIRFLOW", price: demoPrice(1390000),
    specs: {"form": "Mid Tower", "forms": ["ATX", "Micro-ATX", "Mini-ITX", "E-ATX"], "gpuLimitMm": 360, "gpuSlots": 7, "coolerLimitMm": 170, "radiatorSizesMm": [120, 140, 240, 280, 360], "bays": {"2.5": 2, "3.5": 2}, "psuForms": ["ATX"]},
    sources: ["https://assets.corsair.com/image/upload/v1684779868/corsairmedia/sys_master/productcontent/WW_4000D_4000D_Airflow_QSG_AB.pdf"] },
  { id: "nr400-odd", category: "case", brand: "Cooler Master", name: "MasterBox NR400 (ODD)", price: demoPrice(920000),
    specs: {"form": "Mini Tower", "forms": ["Micro-ATX", "Mini-ITX"], "gpuLimitMm": 346, "gpuSlots": 4, "coolerLimitMm": 166, "radiatorSizesMm": [120, 140, 240, 280], "bays": {"2.5": 4, "3.5": 4}, "psuForms": ["ATX"]},
    sources: ["https://www.coolermaster.com/en-global/products/masterbox-nr400-with-odd.html"] },
  { id: "h5-flow-2022", category: "case", brand: "NZXT", name: "H5 Flow (2022)", price: demoPrice(1440000),
    specs: {"form": "Mid Tower", "forms": ["ATX", "Micro-ATX", "Mini-ITX", "E-ATX"], "gpuLimitMm": 365, "gpuSlots": 7, "coolerLimitMm": 165, "radiatorSizesMm": [120, 140, 240, 280], "bays": {"2.5": 2, "3.5": 1}, "psuForms": ["ATX"]},
    sources: ["https://support.nzxt.com/hc/en-us/articles/37734705208347-H5-2022-Series-Specs"] },
];
