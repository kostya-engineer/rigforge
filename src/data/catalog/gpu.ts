import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const gpuParts: readonly Part<"gpu">[] = [
  { id: "rx-6600-pulse", category: "gpu", brand: "Sapphire", name: "Pulse Radeon RX 6600", price: demoPrice(2890000),
    specs: {"vramGb": 8, "lengthMm": 193, "slots": 2, "watts": 140, "recommendedPsuW": 500, "connectors": {"PCIe 8-pin": 1}},
    sources: ["https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-6600-8g-gddr6"] },
  { id: "rx-7800-xt-pulse", category: "gpu", brand: "Sapphire", name: "Pulse Radeon RX 7800 XT", price: demoPrice(6700000),
    specs: {"vramGb": 16, "lengthMm": 280, "slots": 2.5, "watts": 266, "recommendedPsuW": 700, "connectors": {"PCIe 8-pin": 2}},
    sources: ["https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-7800-xt-16g-gddr6"] },
  { id: "rtx-4070-super-aero", category: "gpu", brand: "Gigabyte", name: "GeForce RTX 4070 SUPER AERO OC", price: demoPrice(8250000),
    specs: {"vramGb": 12, "lengthMm": 300, "slots": null, "watts": null, "recommendedPsuW": 700, "connectors": {"16-pin": 1}},
    sources: ["https://www.gigabyte.com/Graphics-Card/GV-N407SAERO-OC-12GD/sp"] },
  { id: "rtx-4080-super-tuf", category: "gpu", brand: "ASUS", name: "TUF Gaming GeForce RTX 4080 SUPER OC", price: demoPrice(15400000),
    specs: {"vramGb": 16, "lengthMm": 348.2, "slots": 3.65, "watts": null, "recommendedPsuW": 850, "connectors": {"16-pin": 1}},
    sources: ["https://www.asus.com/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx4080s-o16g-gaming/techspec/"] },
];
