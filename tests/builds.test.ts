import { strict as assert } from "node:assert";
import { test } from "node:test";
import { partsById } from "@/data/parts";
import { presets } from "@/data/presets";
import { categories } from "@/domain/types";
import { summarize } from "@/domain/builds";
import { checkCompatibility } from "@/domain/compatibility";
import { suggestUpgrades } from "@/domain/upgrade";

const spark = presets[0].selection;
const pulse = presets[1].selection;
const apex = presets[3].selection;

test("all four presets are complete and pass the basic checks", () => {
  for (const preset of presets) {
    assert.deepEqual(checkCompatibility(preset.selection), { complete: true, valid: true, issues: [] }, preset.id);
  }
});

test("summary ignores parts in incorrect slots and unknown IDs", () => {
  const summary = summarize({ cpu: "b550m-pro-vdh", gpu: "unknown", storage: "sn770-1tb" });
  assert.equal(summary.count, 1);
  assert.equal(summary.watts, 6);
  assert.equal(summary.total, partsById.get("sn770-1tb")?.price);
  assert.equal(checkCompatibility({}).complete, false);
});

test("socket and memory mismatches are independent conflicts", () => {
  const result = checkCompatibility({ cpu: "ryzen-5600", board: "b650m-ds3h", ram: "fury-beast-16" });
  assert.equal(result.valid, false);
  assert.deepEqual(result.issues.map(({ id }) => id), ["cpu-socket", "ram-type"]);
});

test("case form factor and radiator size are checked together", () => {
  const result = checkCompatibility({ board: "b650-tomahawk", case: "pop-mini-air", cooler: "arctic-lf3-360" });
  assert.deepEqual(result.issues.map(({ id }) => id), ["board-form", "radiator-size"]);
});

test("a card longer than the case limit is rejected", () => {
  const result = checkCompatibility({ gpu: "rtx-4080-super-tuf", case: "nr400-odd" });
  assert.deepEqual(result.issues.map(({ id }) => id), ["gpu-length"]);
});

test("GPU cables and PSU power are checked independently", () => {
  const result = checkCompatibility({ ...apex, psu: "msi-a550bn" });
  assert.deepEqual(result.issues.map(({ id }) => id), ["gpu-power", "psu-capacity"]);
});

test("show a clearance warning when separately fitting GPU and radiator share a case", () => {
  const result = checkCompatibility({ ...pulse, cooler: "arctic-lf3-360" });
  assert.equal(result.valid, true);
  assert.deepEqual(result.issues.map(({ id }) => id), ["combined-clearance"]);
});

test("upgrades respect budget, compatibility, and single-part replacement", () => {
  const budget = 9000000;
  const baseline = { ...spark, psu: "rm750e" };
  const results = suggestUpgrades(baseline, "1440p", budget);
  assert.equal(results[0]?.part.id, "rtx-4070-super-aero");
  assert.equal(suggestUpgrades(spark, "1440p", budget).some(({ part }) => part.category === "gpu"), false);
  for (const option of results) {
    assert.ok(option.part.price <= budget);
    assert.deepEqual(checkCompatibility(option.selection).issues, []);
    assert.equal(categories.filter((category) => option.selection[category] !== baseline[category]).length, 1);
  }
});

test("there are no upgrades for insufficient budgets or missing/invalid baselines", () => {
  assert.deepEqual(suggestUpgrades(spark, "work", 1), []);
  assert.deepEqual(suggestUpgrades({}, "1440p", 10000000), []);
  assert.deepEqual(suggestUpgrades({ ...spark, cpu: "ryzen-7600" }, "work", 10000000), []);
});
