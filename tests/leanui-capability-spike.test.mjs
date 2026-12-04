import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {validateModel, summarizeDeclaredProperties, listRealizationCandidates} from "../experiments/leanui-capability-spike/model.mjs";

const model = JSON.parse(await readFile(new URL("../experiments/leanui-capability-spike/model.json", import.meta.url), "utf8"));

test("validates the heterogeneous UI → SQL → compute → AI → rules composition", () => {
  assert.deepEqual(validateModel(model), []);
  assert.equal(model.realizations.length, 6);
  assert.equal(model.composition.realizationIds.length, 5);
  assert.equal(model.connections.length, 5);
});

test("rejects a connection whose data types differ", () => {
  const invalid = structuredClone(model);
  invalid.realizations.find(item => item.id === "sql.records").ports.find(port => port.id === "records").dataType = "Rows";
  assert.ok(validateModel(invalid).some(message => message.includes("incompatible data types")));
});

test("rejects a realization without a known abstract capability", () => {
  const invalid = structuredClone(model);
  invalid.realizations[0].capabilityId = "cap.missing";
  assert.ok(validateModel(invalid).some(message => message.includes("unknown capability")));
});

test("does not claim determinism when a probabilistic realization is present", () => {
  const summary = summarizeDeclaredProperties(model);
  assert.equal(summary.determinism, "probabilistic");
});

test("unions declared effects without claiming they are exhaustive", () => {
  const summary = summarizeDeclaredProperties(model);
  assert.deepEqual(summary.declaredEffects, ["cpu-compute", "database-read", "display", "external-data-processing", "network-egress", "policy-evaluation"]);
  assert.match(summary.scope, /not a proof/);
});

test("one abstract capability can have multiple alternative realizations", () => {
  const candidates = listRealizationCandidates(model, "cap.compute-features");
  assert.equal(candidates.length, 2);
  assert.deepEqual(candidates.map(item => item.selected), [true, false]);
  assert.deepEqual(candidates.map(item => item.executionMode), ["local-adapter", "external-service"]);
});

test("unselected realization effects do not leak into composed properties", () => {
  const summary = summarizeDeclaredProperties(model);
  assert.ok(!summary.declaredEffects.includes("remote-execution"));
  assert.ok(summary.selectedRealizations.includes("compute.features"));
  assert.ok(!summary.selectedRealizations.includes("compute.features.remote"));
});

test("rejects a connection that uses an available but unselected realization", () => {
  const invalid = structuredClone(model);
  invalid.connections.find(item => item.id === "sql-to-compute").to.node = "compute.features.remote";
  assert.ok(validateModel(invalid).some(message => message.includes("not selected in the composition")));
});
