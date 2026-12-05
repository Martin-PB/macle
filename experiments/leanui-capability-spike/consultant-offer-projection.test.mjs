import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  LEANUI_PORT_CONTRACTS,
  LEANUI_REFERENCE,
  projectConsultantOfferToLeanUi,
  validateProjectedEdges
} from "./consultant-offer-projection.mjs";

const model=JSON.parse(await readFile(new URL("../../dsl/examples/consultant-diagnostic.macle.json",import.meta.url),"utf8"));
const snapshot=JSON.parse(await readFile(new URL("./leanui-port-contracts.json",import.meta.url),"utf8"));

test("projection is pinned to the exact LeanUI source contracts",()=>{
  assert.equal(LEANUI_REFERENCE.commit,"f276569f98fcc63240d5b9de90d97e926d6ae97c");
  assert.equal(snapshot.source.commit,LEANUI_REFERENCE.commit);
  assert.deepEqual(snapshot.contracts,LEANUI_PORT_CONTRACTS);
});

test("consultant DSL projects to a structurally compatible but explicitly non-executable SpecGraph",()=>{
  const projection=projectConsultantOfferToLeanUi(model);
  assert.equal(projection.executable,false);
  assert.equal(projection.status,"partial-with-losses");
  assert.equal(projection.unprojectedConnections.length,0);
  const nodeIds=projection.specGraph.nodes.map(node=>node.id);
  assert.equal(new Set(nodeIds).size,nodeIds.length,"projected node IDs must be unique");
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="domain_entity"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="service_contract"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="service_class"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="service_method"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="state_machine"&&node.id==="approval-gate"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="form_builder"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="form_field"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="report_document"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="report_band"));
  assert.ok(projection.specGraph.nodes.some(node=>node.kind==="report_field"));
  assert.deepEqual(validateProjectedEdges(projection.specGraph),[]);
  assert.ok(projection.lossReport.some(item=>item.code==="json-shape-to-list"));
  assert.ok(projection.lossReport.some(item=>item.code==="capability-realization-approximation"));
  assert.ok(projection.lossReport.some(item=>item.code==="interface-component-coverage"));
  assert.ok(projection.lossReport.some(item=>item.code==="port-flow-semantics"));
  assert.ok(projection.lossReport.some(item=>item.code==="human-authority-provenance"));
  assert.ok(projection.lossReport.some(item=>item.code==="assurance-sidecar"));
  assert.ok(projection.lossReport.some(item=>item.code==="process-step-uses"));
  assert.ok(projection.lossReport.some(item=>item.code==="report-template-rendering"));
});

test("projection is deterministic and preserves a source-to-target mapping",()=>{
  const first=projectConsultantOfferToLeanUi(model);
  const second=projectConsultantOfferToLeanUi(model);
  assert.deepEqual(first.specGraph,second.specGraph);
  assert.deepEqual(first.mappings,second.mappings);
  assert.ok(first.mappings.some(item=>item.sourcePath==="composition.nodes.case-store"));
  assert.ok(first.mappings.some(item=>item.sourcePath==="capabilities.case-storage"));
  assert.ok(first.mappings.some(item=>item.sourcePath==="realizations.local-case-store"));
});
