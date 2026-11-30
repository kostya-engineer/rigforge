import type { Part } from "@/domain/types";
import { demoPrice } from "./price";

export const boardParts: readonly Part<"board">[] = [
  { id: "prime-b760m-a-d4", category: "board", brand: "ASUS", name: "PRIME B760M-A D4", price: demoPrice(null),
    specs: { socket: "LGA1700", chipset: "B760", memory: "DDR4", form: "Micro-ATX", ramSlots: 4, maxRamGb: 128,
      m2: [{ protocol: "NVMe", lengthsMm: [42, 60, 80] }, { protocol: "NVMe", lengthsMm: [42, 60, 80] }], sataPorts: 4, pcieX16Gen: 4,
      connectors: { "ATX 24-pin": 1, "EPS 8-pin": 1 }, cpuSupport: { "i5-14400f": "1205" }, unsupportedCpuIds: [] },
    sources: ["https://www.asus.com/us/motherboards-components/motherboards/prime/prime-b760m-a-d4/techspec/", "https://www.asus.com/us/motherboards-components/motherboards/prime/prime-b760m-a-d4/helpdesk_qvl_cpu?model2Name=PRIME-B760M-A-D4"] },
  { id: "b550m-pro-vdh", category: "board", brand: "MSI", name: "B550M PRO-VDH WIFI", price: demoPrice(1410000),
    specs: {"socket": "AM4", "chipset": "B550", "memory": "DDR4", "form": "Micro-ATX", "ramSlots": 4, "maxRamGb": 128, "m2": [{"protocol": "NVMe", "lengthsMm": [42, 60, 80]},{"protocol": "NVMe", "lengthsMm": [42, 60, 80]}], "sataPorts": 4, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": null, "unsupportedCpuIds": ["ryzen-3400g"]},
    sources: ["https://de.msi.com/Motherboard/B550M-PRO-VDH-WIFI/Specification", "https://www.msi.com/Motherboard/B550M-PRO-VDH-WIFI/support#cpu"] },
  { id: "b650m-ds3h", category: "board", brand: "Gigabyte", name: "B650M DS3H (rev. 1.0/1.1/1.2)", price: demoPrice(1870000),
    specs: {"socket": "AM5", "chipset": "B650", "memory": "DDR5", "form": "Micro-ATX", "ramSlots": 4, "maxRamGb": 256, "m2": [{"protocol": "NVMe", "lengthsMm": [80, 110]},{"protocol": "NVMe", "lengthsMm": [80, 110]}], "sataPorts": 4, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": null, "unsupportedCpuIds": []},
    sources: ["https://www.gigabyte.com/Motherboard/B650M-DS3H-rev-10-11-12/sp", "https://www.gigabyte.com/Motherboard/B650M-DS3H-rev-10-11-12/Support#Support-Cpu"] },
  { id: "b650-tomahawk", category: "board", brand: "MSI", name: "MAG B650 TOMAHAWK WIFI", price: demoPrice(2910000),
    specs: {"socket": "AM5", "chipset": "B650", "memory": "DDR5", "form": "ATX", "ramSlots": 4, "maxRamGb": 256, "m2": [{"protocol": "NVMe", "lengthsMm": [80, 110]},{"protocol": "NVMe", "lengthsMm": [80]},{"protocol": "NVMe", "lengthsMm": [80]}], "sataPorts": 6, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": null, "unsupportedCpuIds": []},
    sources: ["https://www.msi.com/Motherboard/MAG-B650-TOMAHAWK-WIFI/Specification", "https://www.msi.com/Motherboard/MAG-B650-TOMAHAWK-WIFI/support#cpu"] },
  { id: "b760m-a-ddr4", category: "board", brand: "MSI", name: "PRO B760M-A WIFI DDR4", price: demoPrice(2190000),
    specs: {"socket": "LGA1700", "chipset": "B760", "memory": "DDR4", "form": "Micro-ATX", "ramSlots": 4, "maxRamGb": 128, "m2": [{"protocol": "NVMe", "lengthsMm": [42, 60, 80]},{"protocol": "NVMe", "lengthsMm": [42, 60, 80]}], "sataPorts": 4, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": null, "unsupportedCpuIds": []},
    sources: ["https://www.msi.com/Motherboard/PRO-B760M-A-WIFI-DDR4/Specification", "https://www.msi.com/Motherboard/PRO-B760M-A-WIFI-DDR4/support#cpu"] },
  { id: "prime-b550m-a", category: "board", brand: "ASUS", name: "PRIME B550M-A", price: demoPrice(null),
    specs: {"socket": "AM4", "chipset": "B550", "memory": "DDR4", "form": "Micro-ATX", "ramSlots": 4, "maxRamGb": 128, "m2": [{"protocol": "NVMe", "lengthsMm": [42, 60, 80, 110]},{"protocol": "NVMe", "lengthsMm": [42, 60, 80]}], "sataPorts": 4, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": {"ryzen-3400g": "3636", "ryzen-5500": "2423", "ryzen-5600": "2423", "ryzen-5600x": "1212", "ryzen-5700x": "2423"}, "unsupportedCpuIds": []},
    sources: ["https://www.asus.com/motherboards-components/motherboards/prime/prime-b550m-a/techspec/", "https://www.asus.com/motherboards-components/motherboards/all-series/prime-b550m-a/helpdesk_cpu?model2Name=PRIME-B550M-A"] },
  { id: "tuf-b650-plus-wifi", category: "board", brand: "ASUS", name: "TUF GAMING B650-PLUS WIFI", price: demoPrice(null),
    specs: {"socket": "AM5", "chipset": "B650", "memory": "DDR5", "form": "ATX", "ramSlots": 4, "maxRamGb": 256, "m2": [{"protocol": "NVMe", "lengthsMm": [42, 60, 80]},{"protocol": "NVMe", "lengthsMm": [42, 60, 80]},{"protocol": "NVMe", "lengthsMm": [42, 60, 80, 110]}], "sataPorts": 4, "pcieX16Gen": 4, "connectors": {"ATX 24-pin": 1, "EPS 8-pin": 1}, "cpuSupport": {"ryzen-7600": "all", "ryzen-7600x": "all", "ryzen-7700": "all", "ryzen-7800x3d": "1409", "ryzen-7900": "all", "ryzen-7950x": "all"}, "unsupportedCpuIds": []},
    sources: ["https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/techspec/", "https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/helpdesk_cpu?model2Name=TUF-GAMING-B650-PLUS-WIFI"] },
];
