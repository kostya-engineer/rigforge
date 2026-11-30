import type { ResolvedSelection } from "./types";

// Approximate allowance for the board, RAM, one drive, cooler and case fans.
const platformAllowanceW = 75;

export function estimatePower({ cpu, gpu }: ResolvedSelection) {
  const cpuLimit = cpu?.specs.watts;
  const cpuBase = cpu?.specs.tdpW;
  const gpuWatts = gpu?.specs.watts;
  const watts = (cpuLimit ?? cpuBase ?? 0) + (gpuWatts ?? 0) + (cpu || gpu ? platformAllowanceW : 0);
  const complete = Boolean(cpu && gpu && cpuLimit != null && gpuWatts != null);
  const recommendedPsu = Math.max(Math.ceil(watts * 1.25 / 50) * 50, gpu?.specs.recommendedPsuW ?? 0);
  // The allowance is a sizing assumption, not a guaranteed minimum load.
  const documentedWatts = (cpuLimit ?? 0) + (gpuWatts ?? 0);
  return { watts, powerComplete: complete, recommendedPsu, documentedWatts };
}
