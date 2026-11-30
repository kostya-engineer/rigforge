import type { Part } from "@/domain/types";
import { cpuParts } from "./catalog/cpu";
import { gpuParts } from "./catalog/gpu";
import { boardParts } from "./catalog/board";
import { ramParts } from "./catalog/ram";
import { storageParts } from "./catalog/storage";
import { psuParts } from "./catalog/psu";
import { caseParts } from "./catalog/case";
import { coolerParts } from "./catalog/cooler";

export const parts: readonly Part[] = [
  ...cpuParts, ...gpuParts, ...boardParts, ...ramParts, ...storageParts, ...psuParts, ...caseParts, ...coolerParts,
];

export const partsById = new Map(parts.map((part) => [part.id, part]));
export const partName = (part: Part) => `${part.brand} ${part.name}`;
