import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {buildProjectionPlan} from "../experiments/leanui-capability-spike/specgraph-projection.mjs";

const model = JSON.parse(await readFile(new URL("../experiments/leanui-capability-spike/model.json", import.meta.url), "utf8"));

test("produces a loss-aware plan for every realization", () => {
  const plan = buildProjectionPlan(model);
  assert.equal(plan.realizationPlans.length, model.realizations.length);
  assert.ok(plan.realizationPlans.every(item => item.status === "partial"));
});

test("does not collapse abstract capabilities into LeanUI implementation nodes", () => {
  const plan = buildProjectionPlan(model);
  assert.equal(plan.capabilityHandling.status, "retained-outside-projection");
});

test("does not fabricate SpecGraph edges from matching MACLE type labels", () => {
  const plan = buildProjectionPlan(model);
  assert.equal(plan.target.emitted, false);
  assert.equal(plan.connectionHandling.status, "not-emitted");
  assert.ok(plan.structuralBlockers.length >= 2);
});

test("preserves MACLE contract dimensions that have no validated projection", () => {
  const plan = buildProjectionPlan(model);
  for (const field of ["determinism and probabilistic uncertainty", "security, privacy, authorization and data-residency obligations", "assurance claims, evidence, scope and confidence"]) {
    assert.ok(plan.nonProjectedFields.includes(field));
  }
});

test("unknown realization kinds remain unmapped rather than guessed", () => {
  const altered = structuredClone(model);
  altered.realizations[0].kind = "unknown-provider-kind";
  const plan = buildProjectionPlan(altered);
  assert.equal(plan.realizationPlans[0].status, "no-mapping");
  assert.equal(plan.status, "blocked");
});
