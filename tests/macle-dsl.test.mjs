import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateMacleDsl } from "../tools/validate-macle-dsl.mjs";

const fixture = JSON.parse(await readFile(new URL("../dsl/examples/consultant-diagnostic.macle.json", import.meta.url), "utf8"));

test("consultant offer fixture is structurally and semantically coherent", () => {
  assert.deepEqual(validateMacleDsl(fixture), []);
});

test("unknown realization capability is rejected", () => {
  const model = structuredClone(fixture);
  model.realizations[0].capability = "missing";
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown capability")));
});

test("unresolved composition realization is rejected", () => {
  const model = structuredClone(fixture);
  model.composition.nodes[0].realization = "missing";
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown realization")));
});

test("unknown ports are rejected", () => {
  const model = structuredClone(fixture);
  model.composition.connections[0].from.port = "missing";
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown output port")));
});

test("incompatible media types are rejected", () => {
  const model = structuredClone(fixture);
  model.capabilities.find(x => x.id === "completeness-rules").inputs[0].mediaType = "text/plain";
  assert.ok(validateMacleDsl(model).some(x => x.includes("incompatible media types")));
});

test("duplicate connection identifiers are rejected", () => {
  const model = structuredClone(fixture);
  model.composition.connections[1].id = model.composition.connections[0].id;
  assert.ok(validateMacleDsl(model).some(x => x.includes("duplicate id")));
});

test("unknown process entity references are rejected", () => {
  const model = structuredClone(fixture);
  model.practice.processes[0].steps[0].creates = ["not-an-entity"];
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown entity")));
});
