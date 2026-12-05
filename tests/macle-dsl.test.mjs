import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateMacleDsl } from "../tools/validate-macle-dsl.mjs";

const fixture = JSON.parse(await readFile(new URL("../dsl/examples/consultant-diagnostic.macle.json", import.meta.url), "utf8"));

test("consultant offer fixture is structurally and semantically coherent", () => {
  assert.deepEqual(validateMacleDsl(fixture), []);
});

test("an alternative realization can remain catalogued but unselected", () => {
  assert.ok(fixture.realizations.some(x => x.id === "remote-ai-summary"));
  assert.ok(!fixture.composition.nodes.some(x => x.realization === "remote-ai-summary"));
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
  model.realizations.find(x => x.id === "builtin-rules").contract.inputs[0].mediaType = "text/plain";
  assert.ok(validateMacleDsl(model).some(x => x.includes("differs from capability")));
});

test("incompatible flow modes are rejected between connected ports", () => {
  const model = structuredClone(fixture);
  model.realizations.find(x => x.id === "builtin-rules").contract.inputs[0].flow = "stream";
  assert.ok(validateMacleDsl(model).some(x => x.includes("differs from capability")));
  model.realizations.find(x => x.id === "builtin-rules").contract.inputs[0].flow = "single";
  model.realizations.find(x => x.id === "local-case-store").contract.outputs[0].flow = "event";
  assert.ok(validateMacleDsl(model).some(x => x.includes("incompatible flow modes")));
});

test("duplicate connection identifiers are rejected", () => {
  const model = structuredClone(fixture);
  model.composition.connections[1].id = model.composition.connections[0].id;
  assert.ok(validateMacleDsl(model).some(x => x.includes("duplicate id")));
});

test("unknown process transitions are rejected", () => {
  const model = structuredClone(fixture);
  model.practice.processes[0].steps[0].next = ["missing-step"];
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown step")));
});

test("unknown process entity references are rejected", () => {
  const model = structuredClone(fixture);
  model.practice.processes[0].steps[0].creates = ["not-an-entity"];
  assert.ok(validateMacleDsl(model).some(x => x.includes("unknown entity")));
});

test("domain relations and process-to-composition bindings support branching", () => {
  const model = structuredClone(fixture);
  model.domain.relations.push({ id: "assessment-case", from: "assessment", to: "case", label: "concerne" });
  model.composition.nodes.push({ id: "manual-component", realization: "builtin-rules" });
  const decision = model.practice.processes[0].steps.find(step => step.id === "check");
  decision.uses = ["rules", "manual-component"];
  decision.next = ["calculate", "review"];
  assert.deepEqual(validateMacleDsl(model), []);
});

test("guarded transitions are validated and cannot be mixed with legacy next", () => {
  const model = structuredClone(fixture);
  const check = model.practice.processes[0].steps.find(step => step.id === "check");
  delete check.next;
  check.transitions = [{ to:"calculate", when:{ path:"outputs.rules.result.complete", op:"eq", value:true } }];
  assert.deepEqual(validateMacleDsl(model), []);
  check.next = ["calculate"];
  assert.ok(validateMacleDsl(model).some(error => error.includes("must use either next or transitions")));
  delete check.next;
  check.transitions[0].when.path = "outputs.__proto__.polluted";
  assert.ok(validateMacleDsl(model).some(error => error.includes("invalid transition condition path")));
});

test("typed resources and opaque secret references are valid without embedding credentials", () => {
  const model=structuredClone(fixture);
  model.resources=[{
    id:"customer-db",
    type:"sql.postgresql",
    label:"Base dossiers",
    config:{host:"db.example.test",database:"consulting",sslMode:"verify-full"},
    secretRefs:{username:"vault://consultant/db-user",password:"vault://consultant/db-password"}
  }];
  model.realizations.find(item=>item.id===model.composition.nodes.find(node=>node.id==="case-store").realization).config={resourceRef:"customer-db"};
  assert.deepEqual(validateMacleDsl(model),[]);
  assert.ok(!JSON.stringify(model).includes("not-a-real-password"));
  model.realizations.find(item=>item.id===model.composition.nodes.find(node=>node.id==="case-store").realization).config.resourceRef="missing-resource";
  assert.ok(validateMacleDsl(model).some(error=>error.includes("unknown resource")));
});

test("resource identifiers, types and secret references fail closed", () => {
  const model=structuredClone(fixture);
  model.resources=[
    {id:"db",type:"SQL PostgreSQL",config:{},secretRefs:{password:" "}},
    {id:"db",type:"sql.postgresql",config:{}}
  ];
  const errors=validateMacleDsl(model);
  assert.ok(errors.some(error=>error.includes("duplicate id")));
  assert.ok(errors.some(error=>error.includes("invalid type identifier")));
  assert.ok(errors.some(error=>error.includes("secret reference password")));
  model.resources[0].config.password="plaintext-password";
  assert.ok(validateMacleDsl(model).some(error=>error.includes("use secretRefs instead")));
});
