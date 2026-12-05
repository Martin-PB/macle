import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateMacleDsl } from "../dsl/validate.mjs";
import { createAdapterRegistry, planMacleProcess, runMacleComposition, runMacleCompositionAsync, runMacleProcess, runMacleProcessAsync, topologicalOrder, registeredAdapterIds, registeredAdapterIdsFor } from "../tools/macle-runtime.mjs";
import { createHttpJsonAdapter } from "../examples/adapters/http-json.mjs";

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

test("process interpreter advances bound components and resumes after explicit human approval", () => {
  const started = runMacleProcess(model, { processId: "deliver-diagnostic", input: options.input });
  assert.equal(started.status, "waiting-for-human");
  assert.equal(started.waitingAt, "review");
  assert.deepEqual(started.state.completedSteps, ["intake","store","check","calculate","summarize"]);
  assert.ok(started.pending.draft.includes("Atelier des Possibles"));
  assert.equal(started.state.records.cases.length, 1);

  const resumed = runMacleProcess(model, { state: started.state, approval: true });
  assert.equal(resumed.status, "completed");
  assert.deepEqual(resumed.state.completedSteps, ["intake","store","check","calculate","summarize","review","report"]);
  assert.ok(resumed.outputs.report.report.includes("Synthèse validée"));
  assert.equal(resumed.records.cases.length, 1);
});

test("process interpreter preserves rejection as a terminal human outcome", () => {
  const started = runMacleProcess(model, { processId: "deliver-diagnostic", input: options.input });
  const rejected = runMacleProcess(model, { state: started.state, approval: false });
  assert.equal(rejected.status, "rejected");
  assert.equal(rejected.outputs, undefined);
  assert.equal(rejected.state.completedSteps.includes("review"), false);
});

test("process interpreter requires an explicit route choice and resumes from that branch", () => {
  const branched = structuredClone(model);
  const reportStep = branched.practice.processes[0].steps.find(step => step.id === "report");
  reportStep.next = ["close-case","archive-case"];
  branched.practice.processes[0].steps.push(
    { id:"close-case",kind:"end",label:"Clôturer le dossier",actor:"Consultant",uses:[],next:[] },
    { id:"archive-case",kind:"end",label:"Archiver le dossier",actor:"Consultant",uses:[],next:[] }
  );
  const started = runMacleProcess(branched, { processId:"deliver-diagnostic",input:options.input,approval:true });
  assert.equal(started.status,"branch-required");
  assert.equal(started.at,"report");
  const completed = runMacleProcess(branched,{state:started.state,routeChoice:"close-case"});
  assert.equal(completed.status,"completed");
  assert.equal(completed.state.completedSteps.at(-1),"close-case");
});

test("process interpreter can pause at a human-only step and explicitly resume it", () => {
  const humanOnly = structuredClone(model);
  const steps=humanOnly.practice.processes[0].steps;
  steps.find(step=>step.id==="intake").next=["human-check"];
  steps.splice(1,0,{id:"human-check",kind:"human",label:"Confirmer le périmètre",actor:"Consultant",uses:[],next:["store"]});
  const started=runMacleProcess(humanOnly,{processId:"deliver-diagnostic",input:options.input});
  assert.equal(started.status,"waiting-for-human-step");
  const resumed=runMacleProcess(humanOnly,{state:started.state,completeHumanStep:true});
  assert.equal(resumed.status,"waiting-for-human");
  assert.equal(resumed.waitingAt,"review");
});

test("guarded transitions automatically select the unique matching condition", () => {
  const guarded=structuredClone(model);
  const check=guarded.practice.processes[0].steps.find(step=>step.id==="check");
  delete check.next;
  check.transitions=[
    {to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}},
    {to:"needs-information",when:{path:"outputs.rules.result.complete",op:"eq",value:false}}
  ];
  guarded.practice.processes[0].steps.push({id:"needs-information",kind:"human",label:"Demander les informations manquantes",actor:"Consultant",uses:[],next:[]});
  const complete=runMacleProcess(guarded,{processId:"deliver-diagnostic",input:options.input});
  assert.equal(complete.status,"waiting-for-human");
  assert.equal(complete.waitingAt,"review");
  assert.ok(complete.state.completedSteps.includes("calculate"));
  const incompleteInput={...input};delete incompleteInput.context;
  const incomplete=runMacleProcess(guarded,{processId:"deliver-diagnostic",input:{ "case-store":{record:incompleteInput} }});
  assert.equal(incomplete.status,"waiting-for-human-step");
  assert.equal(incomplete.state.currentStepId,"needs-information");
  assert.ok(!incomplete.state.completedSteps.includes("calculate"));
});

test("guarded transitions use a unique unconditional fallback and fail closed without a match", () => {
  const guarded=structuredClone(model);
  const check=guarded.practice.processes[0].steps.find(step=>step.id==="check");
  delete check.next;
  check.transitions=[
    {to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}},
    {to:"needs-information"}
  ];
  guarded.practice.processes[0].steps.push({id:"needs-information",kind:"human",label:"Demander des précisions",actor:"Consultant",uses:[],next:[]});
  const incompleteInput={...input};delete incompleteInput.context;
  const fallback=runMacleProcess(guarded,{processId:"deliver-diagnostic",input:{ "case-store":{record:incompleteInput} }});
  assert.equal(fallback.status,"waiting-for-human-step");
  assert.equal(fallback.state.currentStepId,"needs-information");

  check.transitions=[
    {to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}},
    {to:"needs-information",when:{path:"outputs.rules.result.complete",op:"eq",value:"unknown"}}
  ];
  const noMatch=runMacleProcess(guarded,{processId:"deliver-diagnostic",input:{ "case-store":{record:incompleteInput} }});
  assert.equal(noMatch.status,"no-transition-matched");
  assert.equal(noMatch.at,"check");
});

test("guarded transitions expose ambiguous matches for explicit human selection", () => {
  const guarded=structuredClone(model);
  const check=guarded.practice.processes[0].steps.find(step=>step.id==="check");
  delete check.next;
  check.transitions=[
    {to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}},
    {to:"review",when:{path:"outputs.rules.result.complete",op:"eq",value:true}}
  ];
  const result=runMacleProcess(guarded,{processId:"deliver-diagnostic",input:options.input});
  assert.equal(result.status,"branch-required");
  assert.deepEqual(result.choices.map(choice=>choice.id),["calculate","review"]);
  const selected=runMacleProcess(guarded,{state:result.state,routeChoice:"calculate"});
  assert.equal(selected.status,"waiting-for-human");
  assert.equal(selected.waitingAt,"review");
});

test("condition evaluator rejects unsafe paths and unsupported operators", () => {
  const guarded=structuredClone(model);
  const check=guarded.practice.processes[0].steps.find(step=>step.id==="check");
  delete check.next;
  check.transitions=[{to:"calculate",when:{path:"outputs.__proto__.polluted",op:"eq",value:true}}];
  assert.ok(validateMacleDsl(guarded).some(error=>error.includes("invalid transition condition path")));
  check.transitions=[{to:"calculate",when:{path:"outputs.rules.result.complete",op:"exec",value:"anything"}}];
  assert.ok(validateMacleDsl(guarded).some(error=>error.includes("unsupported transition condition operator")));
});

test("static process planner does not pretend to evaluate guarded transitions", () => {
  const guarded=structuredClone(model);
  const check=guarded.practice.processes[0].steps.find(step=>step.id==="check");
  delete check.next;
  check.transitions=[{to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}}];
  const unknown=planMacleProcess(guarded,"deliver-diagnostic");
  assert.equal(unknown.status,"branch-required");
  assert.equal(unknown.at,"check");
  const assumed=planMacleProcess(guarded,"deliver-diagnostic",{route:{check:"calculate"}});
  assert.equal(assumed.status,"planned");
});

test("host adapter registry adds trusted adapters without changing the DSL", () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const storeRealization=changed.realizations.find(realization=>realization.id===storeNode.realization);
  storeRealization.adapter="test.data-store";
  const registry=createAdapterRegistry({
    "test.data-store":({inputs,realization})=>({
      outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"host-record-1"}}
    })
  });
  assert.ok(registeredAdapterIdsFor(registry).includes("test.data-store"));
  assert.ok(registeredAdapterIds.includes("data.local"));
  const result=runMacleComposition(changed,{...options,approval:true,adapterRegistry:registry});
  assert.equal(result.status,"completed");
  assert.equal(result.outputs["case-store"].stored.id,"host-record-1");
  assert.ok(result.trace.some(item=>item.adapter==="test.data-store"));
});

test("resumable process interpreter passes the host adapter registry to step execution", () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  changed.realizations.find(realization=>realization.id===storeNode.realization).adapter="test.data-store";
  const registry=createAdapterRegistry({
    "test.data-store":({inputs,realization})=>({
      outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"host-process-record"}}
    })
  });
  const result=runMacleProcess(changed,{processId:"deliver-diagnostic",input:options.input,adapterRegistry:registry});
  assert.equal(result.status,"waiting-for-human");
  assert.equal(result.state.outputs["case-store"].stored.id,"host-process-record");
});

test("host adapter registry rejects invalid identifiers, non-functions and builtin replacement", () => {
  assert.throws(()=>createAdapterRegistry({"../escape":()=>({outputs:{}})}),/Invalid adapter identifier/);
  assert.throws(()=>createAdapterRegistry({"test.invalid":"not a function"}),/must be a host function/);
  assert.throws(()=>createAdapterRegistry({"data.local":()=>({outputs:{}})}),/cannot replace a registered adapter/);
});

test("asynchronous host adapters run and validate declared outputs", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="remote.sql.query";
  const registry=createAdapterRegistry({
    "remote.sql.query":async({inputs,realization,context})=>{
      await Promise.resolve();
      assert.ok(context.signal instanceof AbortSignal);
      return {outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"remote-row-1"}}};
    }
  });
  const result=await runMacleCompositionAsync(changed,{...options,approval:true,adapterRegistry:registry});
  assert.equal(result.status,"completed");
  assert.equal(result.outputs["case-store"].stored.id,"remote-row-1");
  assert.ok(result.trace.some(item=>item.adapter==="remote.sql.query"));
});

test("synchronous runtime rejects Promise-returning adapters with an actionable error", () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  changed.realizations.find(item=>item.id===storeNode.realization).adapter="remote.sql.query";
  const registry=createAdapterRegistry({"remote.sql.query":async()=>({outputs:{stored:{id:"never-sync"}}})});
  const result=runMacleComposition(changed,{...options,approval:true,adapterRegistry:registry});
  assert.equal(result.status,"failed");
  assert.equal(result.error.code,"ASYNC_ADAPTER_REQUIRES_ASYNC_RUNTIME");
});

test("asynchronous adapters time out and support caller cancellation", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  changed.realizations.find(item=>item.id===storeNode.realization).adapter="remote.slow";
  const timeoutRegistry=createAdapterRegistry({"remote.slow":()=>new Promise(resolve=>setTimeout(()=>resolve({outputs:{stored:{id:"late"}}}),40))});
  const timedOut=await runMacleCompositionAsync(changed,{...options,adapterRegistry:timeoutRegistry,timeoutMs:2});
  assert.equal(timedOut.status,"failed");
  assert.equal(timedOut.error.code,"ADAPTER_TIMEOUT");

  const cancelRegistry=createAdapterRegistry({"remote.slow":({context})=>new Promise((_resolve,reject)=>context.signal.addEventListener("abort",()=>reject(new Error("cancelled")),{once:true}))});
  const controller=new AbortController();
  const running=runMacleCompositionAsync(changed,{...options,adapterRegistry:cancelRegistry,signal:controller.signal});
  setTimeout(()=>controller.abort("user-cancelled"),2);
  const cancelled=await running;
  assert.equal(cancelled.status,"cancelled");
});

test("asynchronous process interpreter resumes across an async adapter and human approval", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  changed.realizations.find(item=>item.id===storeNode.realization).adapter="remote.sql.query";
  const registry=createAdapterRegistry({
    "remote.sql.query":async({inputs,realization})=>({
      outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"async-process-row"}}
    })
  });
  const started=await runMacleProcessAsync(changed,{processId:"deliver-diagnostic",input:options.input,adapterRegistry:registry});
  assert.equal(started.status,"waiting-for-human");
  assert.equal(started.state.outputs["case-store"].stored.id,"async-process-row");
  const completed=await runMacleProcessAsync(changed,{state:started.state,approval:true,adapterRegistry:registry});
  assert.equal(completed.status,"completed");
  assert.ok(completed.outputs.report.report.includes("Synthèse validée"));
});

test("host adapters receive typed resources and resolve only declared secret references", () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="company.sql.query";
  realization.config={resourceRef:"customer-db"};
  changed.resources=[{
    id:"customer-db",type:"sql.postgresql",label:"Base dossiers",
    config:{host:"db.example.test",database:"consulting"},
    secretRefs:{password:"vault://consultant/db-password"}
  }];
  let resolvedRef;
  const registry=createAdapterRegistry({
    "company.sql.query":({inputs,resource,context,realization})=>{
      assert.equal(resource.id,"customer-db");
      assert.equal(resource.config.host,"db.example.test");
      const password=context.resolveSecret("password");
      assert.equal(password,"test-secret");
      return {outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"db-row-1"}}};
    }
  },{resolveSecret:ref=>{resolvedRef=ref;return "test-secret";}});
  const result=runMacleComposition(changed,{...options,approval:true,adapterRegistry:registry});
  assert.equal(result.status,"completed");
  assert.equal(result.outputs["case-store"].stored.id,"db-row-1");
  assert.equal(resolvedRef,"vault://consultant/db-password");
  assert.ok(!JSON.stringify(changed).includes("test-secret"));
});

test("secret resolution cannot access undeclared references or proceed without a host resolver", () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="company.sql.query";
  realization.config={resourceRef:"customer-db"};
  changed.resources=[{id:"customer-db",type:"sql.postgresql",config:{},secretRefs:{password:"vault://db/password"}}];
  const adapter=({context})=>{context.resolveSecret("admin-token");return {outputs:{stored:{id:"should-not-run"}}};};
  const withoutResolver=runMacleComposition(changed,{...options,adapterRegistry:createAdapterRegistry({"company.sql.query":adapter})});
  assert.equal(withoutResolver.status,"failed");
  assert.equal(withoutResolver.error.code,"ADAPTER_EXECUTION_FAILED");
  const undeclared=runMacleComposition(changed,{...options,adapterRegistry:createAdapterRegistry({"company.sql.query":adapter},{resolveSecret:()=> "secret"})});
  assert.equal(undeclared.status,"failed");
  assert.match(undeclared.error.message,/not declared/);
});

test("asynchronous host secret resolution is awaited by async adapters", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="company.sql.query";
  realization.config={resourceRef:"customer-db"};
  changed.resources=[{id:"customer-db",type:"sql.postgresql",config:{host:"db.example.test"},secretRefs:{password:"vault://db/password"}}];
  const registry=createAdapterRegistry({
    "company.sql.query":async({inputs,resource,context,realization})=>{
      const password=await context.resolveSecret("password");
      assert.equal(password,"async-secret");
      assert.equal(resource.id,"customer-db");
      return {outputs:{[realization.contract.outputs[0].id]:{...inputs[realization.contract.inputs[0].id],id:"async-db-row"}}};
    }
  },{resolveSecret:async ref=>{assert.equal(ref,"vault://db/password");return "async-secret";}});
  const result=await runMacleCompositionAsync(changed,{...options,approval:true,adapterRegistry:registry});
  assert.equal(result.status,"completed");
  assert.equal(result.outputs["case-store"].stored.id,"async-db-row");
});

test("opt-in HTTP JSON adapter invokes an allowlisted HTTPS resource with host-resolved credentials", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="http.json";
  realization.config={resourceRef:"crm-api",method:"POST",path:"/v1/dossiers",inputPort:"record",outputPort:"stored",authSecretKey:"bearerToken"};
  changed.resources=[{
    id:"crm-api",type:"http.origin",label:"CRM du consultant",
    config:{baseUrl:"https://api.example.test"},
    secretRefs:{bearerToken:"vault://consultant/crm-token"}
  }];
  let request;
  const adapter=createHttpJsonAdapter({
    allowedOrigins:["https://api.example.test"],
    fetchImpl:async(url,options)=>{
      request={url:String(url),options};
      const record=JSON.parse(options.body);
      return new Response(JSON.stringify({...record,id:"crm-case-42"}),{status:201,headers:{"content-type":"application/json"}});
    }
  });
  const registry=createAdapterRegistry({"http.json":adapter},{resolveSecret:async ref=>{
    assert.equal(ref,"vault://consultant/crm-token");return "ephemeral-test-token";
  }});
  const result=await runMacleProcessAsync(changed,{processId:"deliver-diagnostic",input:options.input,adapterRegistry:registry});
  assert.equal(result.status,"waiting-for-human");
  assert.equal(result.state.outputs["case-store"].stored.id,"crm-case-42");
  assert.equal(request.url,"https://api.example.test/v1/dossiers");
  assert.equal(request.options.method,"POST");
  assert.equal(request.options.headers.authorization,"Bearer ephemeral-test-token");
  assert.equal(request.options.redirect,"error");
  assert.equal(request.options.credentials,"omit");
  assert.equal(request.options.cache,"no-store");
  assert.equal(request.options.signal instanceof AbortSignal,true);
  assert.ok(!JSON.stringify(changed).includes("ephemeral-test-token"));
});

test("HTTP JSON adapter rejects non-allowlisted origins, insecure URLs and unsafe paths", async () => {
  assert.throws(()=>createHttpJsonAdapter({allowedOrigins:["http://api.example.test"]}),/exact HTTPS origins/);
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="http.json";
  realization.config={resourceRef:"bad-api",method:"POST",path:"//evil.example.test/steal",inputPort:"record",outputPort:"stored"};
  changed.resources=[{id:"bad-api",type:"http.origin",config:{baseUrl:"https://api.example.test"},secretRefs:{}}];
  let called=false;
  const adapter=createHttpJsonAdapter({allowedOrigins:["https://api.example.test"],fetchImpl:async()=>{called=true;return new Response("{}");}});
  const registry=createAdapterRegistry({"http.json":adapter});
  const result=await runMacleCompositionAsync(changed,{...options,adapterRegistry:registry});
  assert.equal(result.status,"failed");
  assert.match(result.error.message,/origin-relative/);
  assert.equal(called,false);

  changed.resources[0].config.baseUrl="http://api.example.test";
  const insecure=await runMacleCompositionAsync(changed,{...options,adapterRegistry:registry});
  assert.equal(insecure.status,"failed");
  assert.match(insecure.error.message,/requires HTTPS/);
});

test("HTTP JSON adapter restricts methods and bounds request/response sizes", async () => {
  const changed=structuredClone(model);
  const storeNode=changed.composition.nodes.find(node=>node.id==="case-store");
  const realization=changed.realizations.find(item=>item.id===storeNode.realization);
  realization.adapter="http.json";
  realization.config={resourceRef:"api",method:"DELETE",path:"/v1",inputPort:"record",outputPort:"stored"};
  changed.resources=[{id:"api",type:"http.origin",config:{baseUrl:"https://api.example.test"},secretRefs:{}}];
  const adapter=createHttpJsonAdapter({allowedOrigins:["https://api.example.test"],fetchImpl:async()=>new Response("{}")});
  const registry=createAdapterRegistry({"http.json":adapter});
  const disallowed=await runMacleCompositionAsync(changed,{...options,adapterRegistry:registry});
  assert.equal(disallowed.status,"failed");
  assert.match(disallowed.error.message,/not allowed/);

  realization.config.method="POST";
  const huge= "x".repeat(1024*1024+1);
  const oversized=await runMacleCompositionAsync(changed,{input:{"case-store":{record:huge}},adapterRegistry:registry});
  assert.equal(oversized.status,"failed");
  assert.match(oversized.error.message,/exceeds 1 MiB/);
});
