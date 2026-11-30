import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const psuParts: readonly Part<"psu">[] = [
  { id: "msi-a550bn", category: "psu", brand: "MSI", name: "MAG A550BN", price: demoPrice(690000),
    specs: {"capacityW": 550, "rating": "80 PLUS Bronze", "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1, "PCIe 6-pin": 2, "PCIe 8-pin": 2, "16-pin": 0, "SATA": 5}, "form": "ATX"},
    sources: ["https://www.msi.com/Power-Supply/MAG-A550BN/Specification"] },
  { id: "rm750e", category: "psu", brand: "Corsair", name: "RM750e (2025)", price: demoPrice(1490000),
    specs: {"capacityW": 750, "rating": "Cybenetics Gold", "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 2, "PCIe 6-pin": 2, "PCIe 8-pin": 2, "16-pin": 1, "SATA": 6}, "form": "ATX"},
    sources: ["https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/"] },
  { id: "rm850e", category: "psu", brand: "Corsair", name: "RM850e (2025)", price: demoPrice(1890000),
    specs: {"capacityW": 850, "rating": "Cybenetics Gold", "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 2, "PCIe 6-pin": 2, "PCIe 8-pin": 2, "16-pin": 1, "SATA": 6}, "form": "ATX"},
    sources: ["https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/"] },
  { id: "msi-a650bn", category: "psu", brand: "MSI", name: "MAG A650BN", price: demoPrice(null),
    specs: {"capacityW": 650, "rating": "80 PLUS Bronze", "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1, "PCIe 6-pin": 2, "PCIe 8-pin": 2, "16-pin": 0, "SATA": 5}, "form": "ATX"},
    sources: ["https://us.msi.com/Power-Supply/MAG-A650BN/Specification"] },
];
