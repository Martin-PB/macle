import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {buildProjectionPlan, analyzeConnectionCompatibility} from "../experiments/leanui-capability-spike/specgraph-projection.mjs";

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

test("same data type without declared protocols remains unknown, not compatible", () => {
  const connection = model.connections.find(item => item.id === "compute-to-ai");
  const result = analyzeConnectionCompatibility(model, connection);
  assert.equal(result.status, "unknown");
});

test("rejects matching data types with incompatible interaction protocols", () => {
  const altered = structuredClone(model);
  const source = altered.realizations.find(item => item.id === "compute.features").ports.find(port => port.id === "features");
  const target = altered.realizations.find(item => item.id === "ai.classifier").ports.find(port => port.id === "features");
  source.protocol = {pattern: "stream", cardinality: "multiple", ordering: "preserved"};
  target.protocol = {pattern: "request-response", cardinality: "single", ordering: "preserved"};
  const result = analyzeConnectionCompatibility(altered, altered.connections.find(item => item.id === "compute-to-ai"));
  assert.equal(source.dataType, target.dataType);
  assert.equal(result.status, "incompatible");
  assert.ok(result.differences.includes("pattern"));
  assert.ok(result.differences.includes("cardinality"));
});

test("matching complete protocol declarations receive only a scoped compatibility result", () => {
  const altered = structuredClone(model);
  const source = altered.realizations.find(item => item.id === "compute.features").ports.find(port => port.id === "features");
  const target = altered.realizations.find(item => item.id === "ai.classifier").ports.find(port => port.id === "features");
  const protocol = {pattern: "request-response", cardinality: "single", ordering: "preserved", delivery: "at-most-once"};
  source.protocol = structuredClone(protocol);
  target.protocol = structuredClone(protocol);
  const result = analyzeConnectionCompatibility(altered, altered.connections.find(item => item.id === "compute-to-ai"));
  assert.equal(result.status, "compatible-at-declared-protocol-level");
  assert.match(result.reason, /remain unproven/);
});

test("marks an alternative realization as available but not selected", () => {
  const plan = buildProjectionPlan(model);
  const local = plan.realizationPlans.find(item => item.realizationId === "compute.features");
  const remote = plan.realizationPlans.find(item => item.realizationId === "compute.features.remote");
  assert.equal(local.selected, true);
  assert.equal(remote.selected, false);
  assert.equal(remote.capabilityId, local.capabilityId);
});
