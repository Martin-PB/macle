import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = new URL("../apps/workbench/", import.meta.url);
const read = path => readFile(new URL(path, base), "utf8");
const [html, script, serviceWorker, manifest, css] = await Promise.all([
  read("offer-studio.html"),
  read("offer-studio.js"),
  read("service-worker.js"),
  read("manifest.webmanifest").then(JSON.parse),
  read("offer-studio.css")
]);

test("consultant Studio exposes all six product work areas", () => {
  for (const section of ["offer","domain","practice","architecture","experience","cases"]) {
    assert.ok(html.includes('data-section="' + section + '"'));
  }
  assert.ok(html.includes('id="editor"'));
  assert.ok(html.includes('id="inspector"'));
});

test("browser UI imports browser-safe DSL and composition modules", () => {
  assert.ok(script.includes("../../dsl/validate.mjs"));
  assert.ok(script.includes("../../tools/macle-runtime.mjs"));
  assert.ok(!script.includes("eval("));
  assert.ok(!script.includes("new Function("));
});

test("consultant data is persisted and exported from browser storage", () => {
  assert.ok(script.includes("macle-consultant-offer-model"));
  assert.ok(script.includes("localStorage.setItem"));
  assert.ok(script.includes("model.data.records.cases"));
  assert.ok(script.includes("model.data.records.reports"));
});

test("human approval gates report generation in the UI", () => {
  assert.ok(script.includes("approve-case"));
  assert.ok(script.includes("reject-case"));
  assert.ok(script.includes("runMacleProcess(model,{processId,input:compositionInput(record)}"));
  assert.ok(script.includes("pendingProcessState"));
  assert.ok(script.includes("function continueCaseBranch"));
  assert.ok(script.includes("function renderCaseField"));
  assert.ok(script.includes("function submitCapability"));
  assert.ok(script.includes("function submitRealization"));
  assert.ok(script.includes("hasSecretKeys"));
  assert.ok(script.includes("function addRelation"));
  assert.ok(script.includes("data-step-uses"));
  assert.ok(script.includes("data-step-next"));
  assert.ok(script.includes("data-step-transition-mode"));
  assert.ok(script.includes("data-transition-path"));
  assert.ok(script.includes("data-transition-value-type"));
  assert.ok(script.includes("function addTransition"));
  assert.ok(script.includes("function addResource"));
  assert.ok(script.includes("function submitResource"));
  assert.ok(script.includes("runMacleProcessAsync"));
  assert.ok(script.includes("createHttpJsonAdapter"));
  assert.ok(script.includes("sessionSecrets"));
  assert.ok(script.includes("RUNTIME_POLICY_KEY"));
  assert.ok(script.includes("function openResourceSecrets"));
  assert.ok(script.includes("function allowResourceOrigin"));
  assert.ok(script.includes('"http.json"'));
  assert.ok(script.includes("function removeResource"));
  assert.ok(script.includes("data-select-resource"));
  assert.ok(script.includes("name=\"resourceRef\""));
  assert.ok(css.includes(".guarded-transition-condition"));
  assert.ok(script.includes("planMacleProcess"));
  assert.ok(script.includes("data-process-route"));
  assert.ok(script.includes("Aperçu du parcours"));
  assert.ok(css.includes(".process-plan-list"));
});

test("PWA manifest opens the consultant Studio", () => {
  assert.equal(manifest.start_url, "./offer-studio.html");
  assert.ok(serviceWorker.includes('"./offer-studio.html"'));
  assert.ok(serviceWorker.includes('"../../dsl/validate.mjs"'));
  assert.ok(serviceWorker.includes('"../../tools/macle-runtime.mjs"'));
});

test("responsive and dark theme rules exist for the consultant editor", () => {
  assert.ok(css.includes("@media(max-width:820px)"));
  assert.ok(css.includes('html[data-theme="dark"] .offer-studio'));
});

test("all Studio entry points use transparent SVG brand assets", async () => {
  const pages = [await read("studio.html"), await read("index.html"), await read("offer-studio.html")];
  for (const html of pages) {
    assert.ok(html.includes("macle-crystal-transparent.svg"));
    assert.ok(html.includes("macle-wordmark-transparent.svg"));
    assert.ok(!html.includes("macle-crystal-transparent.png"));
    assert.ok(!html.includes("macle-wordmark-transparent.png"));
  }
  const offer = pages[2];
  assert.ok(offer.includes("macle-icon-transparent.svg"));
  assert.ok(offer.includes('type="image/svg+xml"'));
});
