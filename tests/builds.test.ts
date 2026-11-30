import { strict as assert } from "node:assert";
import { test } from "node:test";
import type { PersistStorage } from "zustand/middleware";
import { parts, partsById } from "@/data/parts";
import { presets } from "@/data/presets";
import { resolveSelection, summarize } from "@/domain/builds";
import { checkCompatibility } from "@/domain/compatibility";
import { checkSelection, rankOptions } from "@/domain/selection-check";
import { categories, type Selection } from "@/domain/types";
import { suggestUpgrades } from "@/domain/upgrade";
import { createBuildStore } from "@/store/build-store";

const spark = presets[0].selection;
const byIds = (selection: Selection) => resolveSelection(selection);
const issueIds = (selection: Selection, bios?: string) => checkSelection(selection, bios).issues.map(({ id }) => id);
const componentIssues = (selection: Selection, bios?: string) => issueIds(selection, bios).filter((id) => id !== "psu-model");

test("catalog has at least 50 unique parts, all categories, and explicit UZS price metadata", () => {
  assert.ok(parts.length >= 50);
  assert.equal(parts.length, partsById.size);
  assert.deepEqual(new Set(parts.map(({ category }) => category)), new Set(categories));
  assert.ok(parts.some(({ price }) => price.amount === null));
  for (const { price } of parts) {
    assert.equal(price.currency, "UZS");
    if (price.amount !== null) {
      assert.ok(price.isEstimated && price.source && /^\d{4}-\d{2}-\d{2}$/.test(price.updatedAt ?? ""));
    }
  }
});

test("CPU and motherboard pass with independently verified minimum BIOS", () => {
  const selection = { cpu: "ryzen-5600", board: "prime-b550m-a" };
  const result = checkSelection(selection, "2423");
  assert.deepEqual(componentIssues(selection, "2423"), []);
  assert.ok(result.checked.has("cpu") && result.checked.has("board"));
  assert.equal(rankOptions("cpu", selection, "2423").find(({ part }) => part.id === "ryzen-5600")?.status, "COMPATIBLE");
  assert.equal(result.complete, false, "the entire PC is still incomplete");
});

test("missing, invalid and outdated BIOS are not treated as compatible", () => {
  const selection = { cpu: "ryzen-5600", board: "prime-b550m-a" };
  assert.equal(checkSelection(selection).status, "WARNING");
  assert.deepEqual(componentIssues(selection, "foo"), ["cpu-bios-missing"]);
  assert.equal(checkSelection(selection, "2422").status, "INCOMPATIBLE");
  assert.deepEqual(componentIssues(selection, "2422"), ["cpu-bios-old"]);
  assert.deepEqual(componentIssues({ ...selection, board: "b550m-pro-vdh" }, "2423"), ["cpu-bios-data"]);
});

test("vendor notation for all released BIOS versions does not invent a minimum", () => {
  const selection = { cpu: "ryzen-7600", board: "tuf-b650-plus-wifi" };
  assert.deepEqual(componentIssues(selection), ["cpu-bios-missing"]);
  assert.deepEqual(componentIssues(selection, "0823"), []);
});

test("different sockets do not match", () => {
  const outcome = checkSelection({ cpu: "ryzen-5600", board: "b650m-ds3h" });
  assert.equal(outcome.status, "INCOMPATIBLE");
  assert.deepEqual(outcome.issues[0]?.categories, ["cpu", "board"]);
  assert.deepEqual(outcome.issues.filter(({ status }) => status === "INCOMPATIBLE").map(({ id }) => id), ["cpu-socket"]);
});

test("the same socket does not override a manufacturer CPU exclusion", () => {
  assert.deepEqual(componentIssues({ cpu: "ryzen-3400g", board: "b550m-pro-vdh" }), ["cpu-chipset"]);
  assert.deepEqual(componentIssues({ cpu: "ryzen-3400g", board: "prime-b550m-a" }, "3636"), []);
});

test("DDR4 vs DDR5 conflicts, and known correct RAM ranks first", () => {
  const selection = { cpu: "ryzen-7600", board: "b650m-ds3h", ram: "fury-beast-16" };
  const ids = issueIds(selection);
  assert.ok(ids.includes("ram-type"));
  assert.ok(ids.includes("cpu-memory"));
  const candidates = rankOptions("ram", selection, "");
  assert.equal(candidates[0].status, "COMPATIBLE");
  assert.equal(candidates.find(({ part }) => part.id === selection.ram)?.status, "INCOMPATIBLE");
});

test("RAM module count and total capacity are validated separately", () => {
  const selection = byIds({ board: "b550m-pro-vdh", ram: "fury-ddr4-64" });
  const board = selection.board!;
  selection.board = { ...board, specs: { ...board.specs, ramSlots: 1, maxRamGb: 32 } };
  assert.deepEqual(checkCompatibility(selection).issues.map(({ id }) => id), ["ram-slots", "ram-capacity"]);
});

test("PSU below known documented CPU and GPU power is incompatible", () => {
  const selection = byIds({ cpu: "i5-14400f", gpu: "rx-7800-xt-pulse", psu: "msi-a550bn" });
  const psu = selection.psu!;
  selection.psu = { ...psu, specs: { ...psu.specs, capacityW: 400 } };
  const result = checkCompatibility(selection);
  assert.equal(result.status, "INCOMPATIBLE");
  assert.ok(result.issues.some(({ id }) => id === "psu-capacity"));
});

test("PSU below the manufacturer recommendation warns and unknown model warns", () => {
  const selection = { cpu: "i5-14400f", gpu: "rx-7800-xt-pulse" };
  assert.equal(checkSelection(selection).status, "WARNING");
  assert.ok(issueIds(selection).includes("psu-model"));
  assert.ok(issueIds({ ...selection, psu: "msi-a650bn" }).includes("psu-headroom"));
  assert.ok(!issueIds({ ...selection, psu: "rm750e" }).includes("psu-headroom"));
  assert.equal(summarize(selection).recommendedPsu, 700);
});

test("GPU power connector and ambiguous PSU connector data are checked", () => {
  assert.ok(issueIds({ gpu: "rtx-4080-super-tuf", psu: "msi-a550bn" }).includes("gpu-power"));
  const selection = byIds({ gpu: "rx-6600-pulse", psu: "msi-a550bn" });
  selection.psu = { ...selection.psu!, specs: { ...selection.psu!.specs, connectors: null } };
  const result = checkCompatibility(selection);
  assert.ok(result.issues.some(({ id, status }) => id === "gpu-power" && status === "UNKNOWN"));
  assert.ok(result.issues.some(({ id, status }) => id === "psu-model" && status === "WARNING"));
});

test("case length and fractional GPU thickness checks are independent", () => {
  assert.deepEqual(componentIssues({ gpu: "rtx-4080-super-tuf", case: "nr400-odd" }), ["gpu-length"]);
  const selection = byIds({ gpu: "rx-7800-xt-pulse", case: "nr400-odd" });
  selection.case = { ...selection.case!, specs: { ...selection.case!.specs, gpuSlots: 2 } };
  assert.deepEqual(checkCompatibility(selection).issues.filter(({ status }) => status === "INCOMPATIBLE").map(({ id }) => id), ["gpu-slots"]);
});

test("unsupported case motherboard form factor is a conflict", () => {
  assert.deepEqual(issueIds({ board: "b650-tomahawk", case: "pop-mini-air" }), ["board-form"]);
});

test("cooler height, socket and radiator mounting checks run", () => {
  assert.deepEqual(issueIds({ case: "pop-mini-air", cooler: "arctic-lf3-360" }), ["radiator-size"]);
  const selection = byIds({ cpu: "ryzen-5600", case: "h5-flow-2022", cooler: "ak620" });
  selection.cooler = { ...selection.cooler!, specs: { ...selection.cooler!.specs, sockets: ["AM5"], heightMm: 171 } };
  assert.deepEqual(checkCompatibility(selection).issues.filter(({ status }) => status === "INCOMPATIBLE").map(({ id }) => id), ["cooler-socket", "cooler-height"]);
});

test("radiator and GPU clearance warns even when each dimension fits separately", () => {
  assert.deepEqual(componentIssues({ case: "4000d-airflow", gpu: "rx-6600-pulse", cooler: "arctic-lf3-360" }), ["combined-clearance"]);
});

test("NVMe and SATA storage use their respective form and power constraints", () => {
  const nvme = byIds({ storage: "sn770-1tb", board: "b550m-pro-vdh" });
  assert.deepEqual(checkCompatibility(nvme).issues, []);
  nvme.board = { ...nvme.board!, specs: { ...nvme.board!.specs, m2: [{ protocol: "NVMe", lengthsMm: [42] }] } };
  assert.deepEqual(checkCompatibility(nvme).issues.map(({ id }) => id), ["storage-m2"]);

  const sata = byIds({ storage: "st2000dm008", board: "b550m-pro-vdh", psu: "msi-a550bn", case: "nr400-odd" });
  assert.deepEqual(checkCompatibility(sata).issues, []);
  sata.case = { ...sata.case!, specs: { ...sata.case!.specs, bays: { "3.5": 0 } } };
  sata.psu = { ...sata.psu!, specs: { ...sata.psu!.specs, connectors: { ...sata.psu!.specs.connectors, SATA: 0 } } };
  assert.deepEqual(checkCompatibility(sata).issues.map(({ id }) => id), ["storage-bay", "storage-power"]);
});

test("missing GPU details are UNKNOWN and kept out of confirmed options", () => {
  const config = { case: "4000d-airflow", gpu: "rtx-4070-super-aero" } as const;
  const outcome = checkSelection(config);
  assert.ok(outcome.issues.some(({ id, status }) => id === "gpu-slots" && status === "UNKNOWN"));
  const candidate = rankOptions("gpu", config, "").find(({ part }) => part.id === config.gpu);
  assert.equal(candidate?.status, "UNKNOWN");
});

test("complete builds get COMPATIBLE only after checks without warnings or unknowns", () => {
  const selection = { ...spark, cpu: "i5-14400f", board: "prime-b760m-a-d4" };
  assert.equal(checkSelection(selection, "1205").status, "COMPATIBLE");
  assert.equal(checkSelection(selection).status, "WARNING");
  assert.equal(checkSelection({ ...spark, board: "prime-b550m-a" }, "2423").status, "UNKNOWN");
});

test("all four presets resolve and known conflicts are absent", () => {
  for (const preset of presets) {
    const result = checkSelection(preset.selection);
    assert.equal(result.complete, true, preset.id);
    assert.equal(result.status, "WARNING", preset.id);
  }
});

test("the known subtotal and budget delta update on replacement and removal", () => {
  const options = { cpu: "ryzen-5600", storage: "sn770-1tb" } as const;
  let cost = summarize(options, 2_000_000);
  assert.equal(cost.total, 1_910_000);
  assert.equal(cost.budgetDelta, -90_000);
  assert.equal(cost.estimated, true);
  assert.equal(cost.missingPrices, 0);

  cost = summarize({ ...options, storage: "990-pro-2tb" }, 2_000_000);
  assert.equal(cost.total, 2_840_000);
  assert.equal(cost.budgetDelta, 840_000);
  assert.equal(summarize({ storage: "990-pro-2tb" }, 2_000_000).total, 1_720_000);
  assert.equal(summarize({ ...options, storage: "sn770-500gb" }, 2_000_000).missingPrices, 1);
  assert.equal(summarize({ storage: "sn770-500gb" }, 2_000_000).budgetDelta, null);
  assert.equal(summarize({ ...options, gpu: "unknown" }).missingPrices, 1);
});

test("draft survives rehydration and board replacement invalidates saved BIOS", () => {
  type Storage = NonNullable<Parameters<typeof createBuildStore>[0]>;
  type Entry = NonNullable<Awaited<ReturnType<Storage["getItem"]>>>;
  const entries = new Map<string, Entry>();
  const storage: PersistStorage<Entry["state"]> = {
    getItem: (name) => entries.get(name) ?? null,
    setItem: (name, value) => { entries.set(name, value); },
    removeItem: (name) => { entries.delete(name); },
  };
  const store = createBuildStore(storage);
  store.getState().replace({ cpu: "ryzen-5600", board: "prime-b550m-a" }, "2423");
  store.getState().setBudget(2_000_000);
  store.getState().save("Тестовая сборка");
  const reloaded = createBuildStore(storage);
  assert.equal(reloaded.getState().biosVersion, "2423");
  assert.equal(reloaded.getState().budget, 2_000_000);
  assert.equal(reloaded.getState().saved[0].biosVersion, "2423");
  reloaded.getState().setPart(partsById.get("b550m-pro-vdh")!);
  assert.equal(reloaded.getState().selection.board, "b550m-pro-vdh");
  assert.equal(reloaded.getState().biosVersion, "");
  reloaded.getState().removePart("cpu");
  assert.equal(createBuildStore(storage).getState().selection.cpu, undefined);
});

test("legacy local drafts still restore without BIOS and budget fields", () => {
  const legacy = JSON.parse('{"state":{"selection":{"cpu":"ryzen-5600"},"saved":[]},"version":0}');
  const store = createBuildStore({ getItem: () => legacy, setItem: () => {}, removeItem: () => {} });
  assert.equal(store.getState().selection.cpu, "ryzen-5600");
  assert.equal(store.getState().biosVersion, "");
  assert.equal(store.getState().budget, null);
});

test("upgrade suggestions retain known compatibility and honor budget", () => {
  const results = suggestUpgrades(spark, "1440p", 2_000_000);
  assert.ok(results.some(({ part }) => part.id === "990-pro-2tb"));
  for (const option of results) {
    assert.ok(option.amount <= 2_000_000);
    assert.equal(categories.filter((category) => option.selection[category] !== spark[category]).length, 1);
  }
  assert.deepEqual(suggestUpgrades(spark, "work", 1), []);
  assert.deepEqual(suggestUpgrades({}, "1440p", 10_000_000), []);
  assert.deepEqual(suggestUpgrades({ ...spark, cpu: "ryzen-7600" }, "work", 10_000_000), []);
});
