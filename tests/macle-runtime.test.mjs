import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { planMacleProcess, runMacleComposition, topologicalOrder, registeredAdapterIds } from "../tools/macle-runtime.mjs";

const model = JSON.parse(await readFile(new URL("../dsl/examples/consultant-diagnostic.macle.json", import.meta.url), "utf8"));
const input = JSON.parse(await readFile(new URL("../dsl/examples/consultant-diagnostic.input.json", import.meta.url), "utf8"));
const options = { input: { "case-store": { record: input } } };

test("local composition pauses at explicit human review by default", () => {
  const result = runMacleComposition(model, options);
  assert.equal(result.status, "waiting-for-human");
  assert.equal(result.waitingAt, "human-review-node");
  assert.ok(result.pending.draft.includes("Atelier des Possibles"));
  assert.equal(result.outputs.report, undefined);
});

test("explicit approval completes the local diagnostic and produces Markdown", () => {
  const result = runMacleComposition(model, { ...options, approval: true });
  assert.equal(result.status, "completed");
  assert.ok(result.outputs.report.report.startsWith("# Diagnostic et plan d'action"));
  assert.ok(result.outputs.report.report.includes("Synthèse validée"));
  assert.equal(result.records.cases.length, 1);
  assert.equal(result.records.cases[0].id, "cases-1");
});

test("explicit rejection does not produce a report", () => {
  const result = runMacleComposition(model, { ...options, approval: false });
  assert.equal(result.status, "rejected");
  assert.equal(result.outputs.report, undefined);
});

test("unavailable SQL or AI adapters fail closed when selected", () => {
  const changed = structuredClone(model);
  changed.composition.nodes[0].realization = "sql-case-store-alternative";
  const result = runMacleComposition(changed, options);
  assert.equal(result.status, "failed");
  assert.equal(result.error.code, "ADAPTER_UNAVAILABLE");
  assert.equal(result.error.adapter, "data.sql");
});

test("topological planner rejects cycles", () => {
  assert.throws(() => topologicalOrder(
    [{ id: "a" }, { id: "b" }],
    [
      { from: { node: "a" }, to: { node: "b" } },
      { from: { node: "b" }, to: { node: "a" } }
    ]
  ), /cycle/);
});

test("summary template is data-driven and safely interpolated", () => {
  const customized = structuredClone(model);
  customized.realizations.find(x => x.id === "local-summary-template").config.template = "Dossier {{client-name}} · {{completeness}} % · {{missingFields}}";
  const result = runMacleComposition(customized, { ...options, approval: true });
  assert.equal(result.status, "completed");
  assert.ok(result.outputs.report.report.includes("Dossier Atelier des Possibles · 100 % · aucune"));
});

test("local adapters follow declared port identifiers instead of hardcoded names", () => {
  const customized = structuredClone(model);
  const store = customized.realizations.find(item => item.id === "local-case-store");
  const capability = customized.capabilities.find(item => item.id === store.capability);
  capability.inputs[0].id = "payload";
  capability.outputs[0].id = "stored-record";
  for (const realization of customized.realizations.filter(item => item.capability === capability.id)) {
    realization.contract = { inputs: structuredClone(capability.inputs), outputs: structuredClone(capability.outputs) };
  }
  customized.composition.connections.find(connection => connection.from.node === "case-store").from.port = "stored-record";
  const result = runMacleComposition(customized, { input: { "case-store": { payload: input } }, approval: true });
  assert.equal(result.status, "completed");
  assert.equal(result.outputs["case-store"]["stored-record"]["client-name"], "Atelier des Possibles");
  assert.equal(result.outputs.rules.result.case["client-name"], "Atelier des Possibles");
  assert.equal(result.outputs.summary.draft.includes("Atelier des Possibles"), true, result.outputs.summary.draft);
  assert.ok(result.outputs.report.report.includes("Atelier des Possibles"), result.outputs.report.report);
});

test("local execution is deterministic for the same input", () => {
  const first = runMacleComposition(model, { ...options, approval: true });
  const second = runMacleComposition(model, { ...options, approval: true });
  assert.equal(first.outputs.report.report, second.outputs.report.report);
});

test("the runtime exposes only the small allowlisted adapter set", () => {
  assert.deepEqual([...registeredAdapterIds].sort(), [
    "compute.expression",
    "data.local",
    "document.local",
    "document.template",
    "human.task",
    "rules.table"
  ]);
});

test("practice process planner returns the declared linear route and component bindings", () => {
  const plan = planMacleProcess(model, "deliver-diagnostic");
  assert.equal(plan.status, "planned");
  assert.deepEqual(plan.steps.map(step => step.id), ["intake","store","check","calculate","summarize","review","report"]);
  assert.deepEqual(plan.steps.find(step => step.id === "review").uses, ["human-review-node"]);
  assert.equal(plan.terminalStep, "report");
});

test("practice process planner pauses for an explicit choice at a branch", () => {
  const branched = structuredClone(model);
  branched.practice.processes[0].steps.find(step => step.id === "check").next = ["calculate","review"];
  const plan = planMacleProcess(branched, "deliver-diagnostic");
  assert.equal(plan.status, "branch-required");
  assert.equal(plan.at, "check");
  assert.deepEqual(plan.choices.map(choice => choice.id), ["calculate","review"]);
  assert.equal(plan.steps.at(-1).id, "check");
});

test("practice process planner follows an explicitly selected branch", () => {
  const branched = structuredClone(model);
  branched.practice.processes[0].steps.find(step => step.id === "check").next = ["calculate","review"];
  const plan = planMacleProcess(branched, "deliver-diagnostic", { route: { check: "review" } });
  assert.equal(plan.status, "planned");
  assert.deepEqual(plan.steps.map(step => step.id), ["intake","store","check","review","report"]);
});

test("practice process planner rejects an invalid branch choice, cycles and unreachable steps", () => {
  const branched = structuredClone(model);
  branched.practice.processes[0].steps.find(step => step.id === "check").next = ["calculate","review"];
  assert.equal(planMacleProcess(branched, "deliver-diagnostic", { route: { check: "intake" } }).status, "invalid");
  const cyclic = structuredClone(model);
  cyclic.practice.processes[0].steps.find(step => step.id === "report").next = ["intake"];
  assert.equal(planMacleProcess(cyclic, "deliver-diagnostic").status, "invalid");
  const disconnected = structuredClone(model);
  disconnected.practice.processes[0].steps.push({ id:"orphan",kind:"human",label:"Étape isolée",actor:"Consultant" });
  assert.equal(planMacleProcess(disconnected, "deliver-diagnostic").status, "invalid");
});

test("practice process planner never invokes composition adapters", () => {
  const plan = planMacleProcess(model, "deliver-diagnostic");
  assert.equal(plan.status, "planned");
  assert.deepEqual(plan.steps.flatMap(step => step.uses), ["case-store","rules","compute","summary","human-review-node","report"]);
});
