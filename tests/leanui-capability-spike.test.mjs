import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {validateModel, summarizeDeclaredProperties} from "../experiments/leanui-capability-spike/model.mjs";

const model = JSON.parse(await readFile(new URL("../experiments/leanui-capability-spike/model.json", import.meta.url), "utf8"));

test("validates the heterogeneous UI → SQL → compute → AI → rules composition", () => {
  assert.deepEqual(validateModel(model), []);
  assert.equal(model.realizations.length, 5);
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
