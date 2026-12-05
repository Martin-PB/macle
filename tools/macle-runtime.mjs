import { validateMacleDsl } from "../dsl/validate.mjs";

export function topologicalOrder(nodes, connections) {
  const ids = nodes.map(node => node.id);
  const indegree = new Map(ids.map(id => [id, 0]));
  const outgoing = new Map(ids.map(id => [id, []]));
  for (const connection of connections) {
    const from = connection.from.node;
    const to = connection.to.node;
    if (!indegree.has(from) || !indegree.has(to)) throw new Error("Composition connection references an unknown node");
    outgoing.get(from).push(to);
    indegree.set(to, indegree.get(to) + 1);
  }
  const queue = ids.filter(id => indegree.get(id) === 0);
  const order = [];
  while (queue.length) {
    const id = queue.shift();
    order.push(id);
    for (const next of outgoing.get(id)) {
      indegree.set(next, indegree.get(next) - 1);
      if (indegree.get(next) === 0) queue.push(next);
    }
  }
  if (order.length !== ids.length) throw new Error("Composition contains a cycle");
  return order;
}


/**
 * Build a human-auditable route through a declared practice process.
 * This is a planner, not an execution engine: it never invokes adapters.
 * Multi-way transitions require an explicit route choice for the current step.
 */

function processTransitions(step) {
  return Array.isArray(step.transitions)
    ? step.transitions.map(transition => ({ to: transition.to, when: transition.when }))
    : (step.next || []).map(to => ({ to }));
}
function evaluateProcessCondition(condition, state) {
  const parts=String(condition?.path||"").split(".");
  if(!["outputs","records","input","offer"].includes(parts[0])||parts.some(part=>!part||["__proto__","prototype","constructor"].includes(part)))return false;
  const actual=parts.reduce((value,part)=>value==null?undefined:value[part],state);
  const expected=condition.value;
  switch(condition.op){
    case "eq": return actual===expected;
    case "neq": return actual!==expected;
    case "gt": return typeof actual==="number"&&typeof expected==="number"&&actual>expected;
    case "gte": return typeof actual==="number"&&typeof expected==="number"&&actual>=expected;
    case "lt": return typeof actual==="number"&&typeof expected==="number"&&actual<expected;
    case "lte": return typeof actual==="number"&&typeof expected==="number"&&actual<=expected;
    case "contains": return typeof actual==="string"?actual.includes(String(expected)):Array.isArray(actual)?actual.includes(expected):false;
    case "exists": return actual!==undefined&&actual!==null;
    default: return false;
  }
}

export function planMacleProcess(model, processId, { route = {} } = {}) {
  const diagnostics = validateMacleDsl(model);
  if (diagnostics.length) return { status: "invalid", diagnostics, steps: [] };
  const process = (model.practice?.processes || []).find(item => item.id === processId);
  if (!process) return { status: "invalid", diagnostics: ["Unknown process: " + processId], steps: [] };
  const steps = process.steps || [];
  if (!steps.length) return { status: "invalid", diagnostics: ["Process has no steps"], steps: [] };

  const byId = new Map(steps.map(step => [step.id, step]));
  const incoming = new Set();
  for (const step of steps) {
    for (const transition of processTransitions(step)) {
      if (!byId.has(transition.to)) return { status: "invalid", diagnostics: ["Step " + step.id + " points to unknown step " + transition.to], steps: [] };
      incoming.add(transition.to);
    }
  }
  const entries = steps.filter(step => !incoming.has(step.id));
  if (entries.length !== 1) {
    return { status: "invalid", diagnostics: ["Process must have exactly one entry step; found " + entries.length], steps: [] };
  }

  // Check the whole graph, including branches not selected for this run.
  const visiting = new Set();
  const visited = new Set();
  const visit = id => {
    if (visiting.has(id)) throw new Error("Process contains a cycle at step " + id);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const transition of processTransitions(byId.get(id))) visit(transition.to);
    visiting.delete(id);
    visited.add(id);
  };
  try { visit(entries[0].id); }
  catch (error) { return { status: "invalid", diagnostics: [error.message], steps: [] }; }
  const unreachable = steps.filter(step => !visited.has(step.id)).map(step => step.id);
  if (unreachable.length) return { status: "invalid", diagnostics: ["Unreachable process steps: " + unreachable.join(", ")], steps: [] };

  const plan = [];
  const selected = new Set();
  let current = entries[0];
  while (current) {
    if (selected.has(current.id)) return { status: "invalid", diagnostics: ["Selected route revisits step " + current.id], steps: plan };
    selected.add(current.id);
    plan.push({
      id: current.id,
      kind: current.kind,
      label: current.label,
      actor: current.actor,
      uses: [...(current.uses || [])]
    });
    const transitions = processTransitions(current);
    const next = transitions.map(transition => transition.to);
    if (!next.length) break;
    if ((next.length > 1 || transitions.some(transition => transition.when)) && route[current.id] === undefined) {
      return { status: "branch-required", at: current.id, choices: transitions.map(transition => ({ id: transition.to, label: byId.get(transition.to).label, when: transition.when || null })), steps: plan };
    }
    const chosen = next.length === 1 ? next[0] : route[current.id];
    if (!next.includes(chosen)) {
      return { status: "invalid", diagnostics: ["Route choice '" + chosen + "' is not a transition from step " + current.id], steps: plan };
    }
    current = byId.get(chosen);
  }
  return { status: "planned", process: process.id, steps: plan, terminalStep: plan.at(-1)?.id };
}

const adapters = {
  "data.local": ({ inputs, config, context, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "record";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "stored";
    const record = inputs[inputPort];
    if (!record || typeof record !== "object" || Array.isArray(record)) throw new Error("data.local requires an object on input port '" + inputPort + "'");
    const collection = config.collection || "records";
    const records = context.records[collection] || [];
    const stored = { ...record, id: record.id || collection + "-" + (records.length + 1) };
    context.records[collection] = [...records, stored];
    return { outputs: { [outputPort]: stored } };
  },
  "rules.table": ({ inputs, config, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "case";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "result";
    const record = inputs[inputPort];
    if (!record || typeof record !== "object") throw new Error("rules.table requires an object on input port '" + inputPort + "'");
    const requiredFields = config.requiredFields || ["client-name", "context"];
    const missingFields = requiredFields.filter(key => record[key] === undefined || record[key] === null || String(record[key]).trim() === "");
    return { outputs: { [outputPort]: { case: record, complete: missingFields.length === 0, missingFields } } };
  },
  "compute.expression": ({ inputs, config, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "case";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "assessment";
    const evaluation = inputs[inputPort];
    if (!evaluation || typeof evaluation !== "object") throw new Error("compute.expression requires an object on input port '" + inputPort + "'");
    const record = evaluation.case || evaluation;
    const requiredFields = config.requiredFields || ["client-name", "context"];
    const present = requiredFields.filter(key => record[key] !== undefined && record[key] !== null && String(record[key]).trim() !== "").length;
    const completeness = Math.round((present / Math.max(requiredFields.length, 1)) * 100);
    return { outputs: { [outputPort]: { case: record, completeness, complete: evaluation.complete ?? present === requiredFields.length, missingFields: evaluation.missingFields || [] } } };
  },
  "document.template": ({ inputs, config, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "evidence";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "draft";
    const assessment = inputs[inputPort];
    if (!assessment || typeof assessment !== "object") throw new Error("document.template requires an object on input port '" + inputPort + "'");
    const record = assessment.case || {};
    const missing = assessment.missingFields?.length ? assessment.missingFields.join(", ") : "aucune";
    const defaultTemplate = [
      "Synthèse de diagnostic — {{client-name}}",
      "",
      "Contexte : {{context}}",
      "Complétude des informations : {{completeness}} %",
      "Informations manquantes : {{missingFields}}",
      "",
      "Cette synthèse est un brouillon déterministe. Elle ne constitue ni une expertise autonome ni une décision."
    ].join("\n");
    const template = typeof config.template === "string" ? config.template : (config.templateId === "diagnostic-summary-v1" ? defaultTemplate : null);
    if (template === null) throw new Error("A local summary template must be declared in realization config");
    const values = { ...record, completeness: assessment.completeness ?? 0, missingFields: missing };
    const draft = template.replace(/\{\{([a-zA-Z0-9_.-]+)\}\}/g, (_match,key) => {
      const value = key.split(".").reduce((current,part) => current == null ? undefined : current[part], values);
      return value == null ? "Non renseigné" : Array.isArray(value) ? value.join(", ") : String(value);
    });
    return { outputs: { [outputPort]: draft } };
  },
  "human.task": ({ inputs, config, context, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "draft";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "approved";
    const draft = inputs[inputPort];
    if (typeof draft !== "string") throw new Error("human.task requires text on input port '" + inputPort + "'");
    if (config.requireExplicitApproval !== true) throw new Error("human.task must require explicit approval");
    if (context.approval === undefined) return { status: "waiting-for-human", pending: { draft } };
    if (context.approval !== true) return { status: "rejected", pending: { draft } };
    return { outputs: { [outputPort]: draft } };
  },
  "document.local": ({ inputs, config, context, realization }) => {
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id || "approved";
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id || "report";
    const approved = inputs[inputPort];
    if (typeof approved !== "string") throw new Error("document.local requires text on input port '" + inputPort + "'");
    if (config.format !== "markdown") throw new Error("Unsupported local report format: " + (config.format || "(missing)"));
    const report = [
      "# " + context.offer.title,
      "",
      "**Public :** " + context.offer.audience,
      "",
      "**Promesse :** " + context.offer.promise,
      "",
      "**Périmètre :** " + context.offer.scope,
      "",
      "## Synthèse validée",
      "",
      approved,
      "",
      "---",
      "Document produit localement par MACLE. La validation humaine est une étape explicite du processus."
    ].join("\n");
    return { outputs: { [outputPort]: report } };
  }
};


/**
 * Build a host-trusted adapter registry. Extensions are executable host code;
 * they are never loaded from or evaluated out of a MACLE model.
 */
export function createAdapterRegistry(extensions = {}, { resolveSecret } = {}) {
  if (resolveSecret !== undefined && typeof resolveSecret !== "function") throw new Error("Secret resolver must be a host function");
  const registry = new Map(Object.entries(adapters));
  const entries = extensions instanceof Map ? [...extensions.entries()] : Object.entries(extensions);
  for (const [id, execute] of entries) {
    if (!/^[a-z][a-z0-9._-]*$/.test(id)) throw new Error("Invalid adapter identifier: " + id);
    if (registry.has(id)) throw new Error("Adapter cannot replace a registered adapter: " + id);
    if (typeof execute !== "function") throw new Error("Adapter must be a host function: " + id);
    registry.set(id, execute);
  }
  return Object.freeze({
    get: id => registry.get(id),
    has: id => registry.has(id),
    ids: () => Object.freeze([...registry.keys()]),
    resolveSecret,
    get size() { return registry.size; }
  });
}

function adapterResourceContext(model, realization, node, registry, context, { async = false } = {}) {
  const resourceRef=realization.config?.resourceRef;
  const resource=resourceRef?(model.resources||[]).find(item=>item.id===resourceRef):undefined;
  if(resourceRef&&!resource)throw new Error("Resource is unavailable: "+resourceRef);
  const resolveSecret=name=>{
    const ref=resource?.secretRefs?.[name];
    if(!ref)throw new Error("Secret reference is not declared on resource for key: "+name);
    if(typeof registry.resolveSecret!=="function")throw new Error("No host secret resolver is configured");
    const value=registry.resolveSecret(ref,{resource,secretName:name,adapterId:realization.adapter,realization,node});
    if(!async&&value&&typeof value.then==="function")throw new Error("Async secret resolution requires the asynchronous runtime");
    return value;
  };
  return {resource,context:{...context,resource,resolveSecret}};
}

const defaultAdapterRegistry = createAdapterRegistry();
export function registeredAdapterIdsFor(registry = defaultAdapterRegistry) {
  return registry.ids();
}

export function runMacleComposition(model, { input = {}, approval, nodeIds, priorOutputs = {}, priorRecords = {}, adapterRegistry = defaultAdapterRegistry } = {}) {
  const diagnostics = validateMacleDsl(model);
  if (diagnostics.length) return { status: "invalid", diagnostics, trace: [] };
  if (!adapterRegistry || typeof adapterRegistry.get !== "function") return { status: "invalid", diagnostics: ["A valid host adapter registry is required"], trace: [] };

  let order;
  try {
    order = topologicalOrder(model.composition.nodes, model.composition.connections);
  } catch (error) {
    return { status: "invalid", diagnostics: [error.message], trace: [] };
  }

  const nodes = new Map(model.composition.nodes.map(node => [node.id, node]));
  const realizations = new Map(model.realizations.map(realization => [realization.id, realization]));
  const incoming = new Map(model.composition.nodes.map(node => [node.id, []]));
  for (const connection of model.composition.connections) incoming.get(connection.to.node).push(connection);

  const selectedNodes = nodeIds ? new Set(nodeIds) : new Set(order);
  for (const nodeId of selectedNodes) if (!nodes.has(nodeId)) return { status: "invalid", diagnostics: ["Unknown selected composition node: " + nodeId], trace: [] };
  const context = { approval, offer: model.offer, records: structuredClone(priorRecords) };
  const outputs = structuredClone(priorOutputs);
  const trace = [];

  for (const nodeId of order.filter(id => selectedNodes.has(id))) {
    const node = nodes.get(nodeId);
    const realization = realizations.get(node.realization);
    const adapter = adapterRegistry.get(realization.adapter);
    if (!adapter) {
      return {
        status: "failed",
        error: { code: "ADAPTER_UNAVAILABLE", node: nodeId, adapter: realization.adapter },
        outputs, trace, records: context.records
      };
    }

    const inputs = { ...(input[nodeId] || {}) };
    for (const connection of incoming.get(nodeId)) {
      const sourceOutputs = outputs[connection.from.node];
      if (!sourceOutputs || !(connection.from.port in sourceOutputs)) {
        return {
          status: "failed",
          error: { code: "MISSING_UPSTREAM_OUTPUT", node: nodeId, connection: connection.id },
          outputs, trace, records: context.records
        };
      }
      inputs[connection.to.port] = sourceOutputs[connection.from.port];
    }

    try {
      const resolved=adapterResourceContext(model,realization,node,adapterRegistry,context);
      const result = adapter({ inputs, config: realization.config || {}, context:resolved.context, resource:resolved.resource, model, node, realization });
      if (result && typeof result.then === "function") return { status:"failed", error:{code:"ASYNC_ADAPTER_REQUIRES_ASYNC_RUNTIME",node:nodeId,adapter:realization.adapter}, outputs, trace, records:context.records };
      if (result.status === "waiting-for-human" || result.status === "rejected") {
        trace.push({ node: nodeId, realization: realization.id, adapter: realization.adapter, status: result.status });
        return { status: result.status, waitingAt: nodeId, pending: result.pending, outputs, trace, records: context.records };
      }
      if (!result.outputs || typeof result.outputs !== "object") throw new Error("Adapter did not return an outputs object");
      for (const port of realization.contract.outputs) {
        if (!(port.id in result.outputs)) throw new Error("Adapter did not produce declared output port '" + port.id + "'");
      }
      outputs[nodeId] = result.outputs;
      trace.push({ node: nodeId, realization: realization.id, adapter: realization.adapter, status: "completed" });
    } catch (error) {
      return {
        status: "failed",
        error: { code: "ADAPTER_EXECUTION_FAILED", node: nodeId, adapter: realization.adapter, message: error.message },
        outputs, trace, records: context.records
      };
    }
  }

  return { status: "completed", outputs, trace, records: context.records };
}



/**
 * Asynchronous counterpart for host adapters that call remote services or
 * asynchronous engines. Each adapter receives an AbortSignal and a timeout.
 */
export async function runMacleCompositionAsync(model, {
  input = {}, approval, nodeIds, priorOutputs = {}, priorRecords = {},
  adapterRegistry = defaultAdapterRegistry, signal, timeoutMs = 30_000
} = {}) {
  const diagnostics=validateMacleDsl(model);
  if(diagnostics.length)return {status:"invalid",diagnostics,trace:[]};
  if(!adapterRegistry||typeof adapterRegistry.get!=="function")return {status:"invalid",diagnostics:["A valid host adapter registry is required"],trace:[]};
  let order;
  try{order=topologicalOrder(model.composition.nodes,model.composition.connections);}
  catch(error){return {status:"invalid",diagnostics:[error.message],trace:[]};}
  const nodes=new Map(model.composition.nodes.map(node=>[node.id,node]));
  const realizations=new Map(model.realizations.map(realization=>[realization.id,realization]));
  const incoming=new Map(model.composition.nodes.map(node=>[node.id,[]]));
  for(const connection of model.composition.connections)incoming.get(connection.to.node).push(connection);
  const selectedNodes=nodeIds?new Set(nodeIds):new Set(order);
  for(const nodeId of selectedNodes)if(!nodes.has(nodeId))return {status:"invalid",diagnostics:["Unknown selected composition node: "+nodeId],trace:[]};
  const context={approval,offer:model.offer,records:structuredClone(priorRecords)};
  const outputs=structuredClone(priorOutputs),trace=[];
  for(const nodeId of order.filter(id=>selectedNodes.has(id))){
    if(signal?.aborted)return {status:"cancelled",reason:String(signal.reason||"aborted"),outputs,trace,records:context.records};
    const node=nodes.get(nodeId),realization=realizations.get(node.realization),adapter=adapterRegistry.get(realization.adapter);
    if(!adapter)return {status:"failed",error:{code:"ADAPTER_UNAVAILABLE",node:nodeId,adapter:realization.adapter},outputs,trace,records:context.records};
    const inputs={...(input[nodeId]||{})};
    for(const connection of incoming.get(nodeId)){
      const sourceOutputs=outputs[connection.from.node];
      if(!sourceOutputs||!(connection.from.port in sourceOutputs))return {status:"failed",error:{code:"MISSING_UPSTREAM_OUTPUT",node:nodeId,connection:connection.id},outputs,trace,records:context.records};
      inputs[connection.to.port]=sourceOutputs[connection.from.port];
    }
    const controller=new AbortController();
    const abortFromCaller=()=>controller.abort(signal.reason||"caller-aborted");
    signal?.addEventListener("abort",abortFromCaller,{once:true});
    let timer;
    try{
      const resolved=adapterResourceContext(model,realization,node,adapterRegistry,{...context,signal:controller.signal},{async:true});
      const execution=Promise.resolve(adapter({inputs,config:realization.config||{},context:resolved.context,resource:resolved.resource,model,node,realization}));
      const result=timeoutMs>0?await Promise.race([execution,new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort("adapter-timeout");const error=new Error("Adapter timed out after "+timeoutMs+"ms");error.code="ADAPTER_TIMEOUT";reject(error);},timeoutMs);})]):await execution;
      if(result.status==="waiting-for-human"||result.status==="rejected"){
        trace.push({node:nodeId,realization:realization.id,adapter:realization.adapter,status:result.status});
        return {status:result.status,waitingAt:nodeId,pending:result.pending,outputs,trace,records:context.records};
      }
      if(!result.outputs||typeof result.outputs!=="object")throw new Error("Adapter did not return an outputs object");
      for(const port of realization.contract.outputs)if(!(port.id in result.outputs))throw new Error("Adapter did not produce declared output port '"+port.id+"'");
      outputs[nodeId]=result.outputs;
      trace.push({node:nodeId,realization:realization.id,adapter:realization.adapter,status:"completed"});
    }catch(error){
      if(signal?.aborted)return {status:"cancelled",reason:String(signal.reason||"aborted"),outputs,trace,records:context.records};
      return {status:"failed",error:{code:error.code==="ADAPTER_TIMEOUT"?"ADAPTER_TIMEOUT":"ADAPTER_EXECUTION_FAILED",node:nodeId,adapter:realization.adapter,message:error.message},outputs,trace,records:context.records};
    }finally{
      if(timer)clearTimeout(timer);
      signal?.removeEventListener("abort",abortFromCaller);
    }
  }
  return {status:"completed",outputs,trace,records:context.records};
}

/**
 * Advance a resumable practice process until it completes, reaches a human
 * gate, or requires an explicit choice between multiple outgoing transitions.
 * Component adapters are executed only for nodes bound to the current step.
 */
export function runMacleProcess(model, { processId, input = {}, state, approval, routeChoice, completeHumanStep = false, adapterRegistry = defaultAdapterRegistry } = {}) {
  const diagnostics = validateMacleDsl(model);
  if (diagnostics.length) return { status: "invalid", diagnostics };
  const process = (model.practice?.processes || []).find(item => item.id === (processId || state?.processId));
  if (!process) return { status: "invalid", diagnostics: ["Unknown process: " + (processId || state?.processId || "(missing)") ] };

  const structural = planMacleProcess(model, process.id);
  if (structural.status === "invalid") return structural;
  const byId = new Map(process.steps.map(step => [step.id, step]));
  let current = state ? structuredClone(state) : null;
  if (!current) {
    const incoming = new Set(process.steps.flatMap(step => processTransitions(step).map(transition => transition.to)));
    const entries = process.steps.filter(step => !incoming.has(step.id));
    if (entries.length !== 1) return { status: "invalid", diagnostics: ["Process must have exactly one entry step"] };
    current = { processId: process.id, currentStepId: entries[0].id, completedSteps: [], outputs: {}, records: {}, input: structuredClone(input) };
  }
  if (current.processId !== process.id || !byId.has(current.currentStepId)) {
    return { status: "invalid", diagnostics: ["Process state does not match the selected process"] };
  }
  if (current.pendingBranch) {
    const choices = current.pendingBranch.choices || [];
    if (!routeChoice) return { status: "branch-required", state: current, at: current.pendingBranch.from, choices: choices.map(id => ({ id, label: byId.get(id)?.label || id })) };
    if (!choices.includes(routeChoice)) return { status: "invalid", diagnostics: ["Invalid branch choice '" + routeChoice + "' at step " + current.pendingBranch.from] };
    current.currentStepId = routeChoice;
    current.pendingBranch = null;
    routeChoice = undefined;
  }

  let safety = 0;
  while (current.currentStepId && safety++ <= process.steps.length) {
    const step = byId.get(current.currentStepId);
    if (!step) return { status: "invalid", diagnostics: ["Unknown current process step"] };
    if (step.kind === "human" && !(step.uses || []).length && !completeHumanStep) {
      // The initial intake is considered completed because its submitted data is the process input.
      if (current.completedSteps.length === 0 && step.id === process.steps.find(item => !(process.steps.flatMap(x => processTransitions(x).map(transition => transition.to))).includes(item.id))?.id && Object.keys(current.input || {}).length) {
        // continue and mark the intake step complete
      } else {
        return { status: "waiting-for-human-step", state: current, pending: { stepId: step.id, label: step.label, actor: step.actor } };
      }
    }
    if ((step.uses || []).length) {
      const result = runMacleComposition(model, {
        input: current.input || {},
        approval,
        nodeIds: step.uses,
        priorOutputs: current.outputs || {},
        priorRecords: current.records || {},
        adapterRegistry
      });
      if (result.status === "waiting-for-human") {
        return { status: "waiting-for-human", state: current, waitingAt: step.id, pending: result.pending, trace: result.trace };
      }
      if (result.status === "rejected") {
        return { status: "rejected", state: current, waitingAt: step.id, pending: result.pending, trace: result.trace };
      }
      if (result.status !== "completed") return { ...result, state: current, waitingAt: step.id };
      current.outputs = result.outputs;
      current.records = result.records;
      if (result.trace.some(item => item.adapter === "human.task")) approval = undefined;
    } else if (step.kind === "human" && completeHumanStep) {
      completeHumanStep = false;
    }

    if (!current.completedSteps.includes(step.id)) current.completedSteps.push(step.id);
    const transitions = processTransitions(step);
    if (!transitions.length) {
      current.currentStepId = null;
      return { status: "completed", state: current, outputs: current.outputs, records: current.records };
    }
    const conditionalMatches=transitions.filter(transition=>transition.when&&evaluateProcessCondition(transition.when,{
      outputs:current.outputs,records:current.records,input:current.input,offer:model.offer
    }));
    const unconditional=transitions.filter(transition=>!transition.when);
    const candidates=conditionalMatches.length?conditionalMatches:unconditional;
    if(!candidates.length) {
      current.currentStepId=step.id;
      return {status:"no-transition-matched",state:current,at:step.id,transitions:transitions.map(transition=>({to:transition.to,when:transition.when||null}))};
    }
    if(candidates.length>1) {
      const choices=candidates.map(transition=>transition.to);
      current.currentStepId = step.id;
      current.pendingBranch = { from: step.id, choices };
      if (!routeChoice) return { status: "branch-required", state: current, at: step.id, choices: candidates.map(transition => ({ id: transition.to, label: byId.get(transition.to).label, when: transition.when || null })) };
      if (!choices.includes(routeChoice)) return { status: "invalid", diagnostics: ["Invalid branch choice '" + routeChoice + "' at step " + step.id] };
      current.currentStepId = routeChoice;
      current.pendingBranch = null;
      routeChoice = undefined;
    } else {
      if(routeChoice&&routeChoice!==candidates[0].to)return {status:"invalid",diagnostics:["Route choice '"+routeChoice+"' contradicts the only matching transition from step "+step.id]};
      current.currentStepId = candidates[0].to;
      routeChoice=undefined;
    }
  }
  return { status: "invalid", diagnostics: ["Process exceeded its safe step limit"] };
}


/** Asynchronous process interpreter for host adapters that may await I/O. */
export async function runMacleProcessAsync(model, {
  processId, input = {}, state, approval, routeChoice, completeHumanStep = false,
  adapterRegistry = defaultAdapterRegistry, signal, timeoutMs = 30_000
} = {}) {
  const diagnostics=validateMacleDsl(model);
  if(diagnostics.length)return {status:"invalid",diagnostics};
  const process=(model.practice?.processes||[]).find(item=>item.id===(processId||state?.processId));
  if(!process)return {status:"invalid",diagnostics:["Unknown process: "+(processId||state?.processId||"(missing)")]};
  const structural=planMacleProcess(model,process.id);
  if(structural.status==="invalid")return structural;
  const byId=new Map(process.steps.map(step=>[step.id,step]));
  let current=state?structuredClone(state):null;
  if(!current){
    const incoming=new Set(process.steps.flatMap(step=>processTransitions(step).map(transition=>transition.to)));
    const entries=process.steps.filter(step=>!incoming.has(step.id));
    if(entries.length!==1)return {status:"invalid",diagnostics:["Process must have exactly one entry step"]};
    current={processId:process.id,currentStepId:entries[0].id,completedSteps:[],outputs:{},records:{},input:structuredClone(input)};
  }
  if(current.processId!==process.id||!byId.has(current.currentStepId))return {status:"invalid",diagnostics:["Process state does not match the selected process"]};
  if(current.pendingBranch){
    const choices=current.pendingBranch.choices||[];
    if(!routeChoice)return {status:"branch-required",state:current,at:current.pendingBranch.from,choices:choices.map(id=>({id,label:byId.get(id)?.label||id}))};
    if(!choices.includes(routeChoice))return {status:"invalid",diagnostics:["Invalid branch choice '"+routeChoice+"' at step "+current.pendingBranch.from]};
    current.currentStepId=routeChoice;current.pendingBranch=null;routeChoice=undefined;
  }
  let safety=0;
  while(current.currentStepId&&safety++<=process.steps.length){
    if(signal?.aborted)return {status:"cancelled",state:current,reason:String(signal.reason||"aborted")};
    const step=byId.get(current.currentStepId);
    if(!step)return {status:"invalid",diagnostics:["Unknown current process step"]};
    if(step.kind==="human"&&!(step.uses||[]).length&&!completeHumanStep){
      if(current.completedSteps.length===0&&step.id===process.steps.find(item=>!process.steps.flatMap(x=>processTransitions(x).map(transition=>transition.to)).includes(item.id))?.id&&Object.keys(current.input||{}).length){
      }else return {status:"waiting-for-human-step",state:current,pending:{stepId:step.id,label:step.label,actor:step.actor}};
    }
    if((step.uses||[]).length){
      const result=await runMacleCompositionAsync(model,{
        input:current.input||{},approval,nodeIds:step.uses,priorOutputs:current.outputs||{},priorRecords:current.records||{},
        adapterRegistry,signal,timeoutMs
      });
      if(result.status==="waiting-for-human")return {status:"waiting-for-human",state:current,waitingAt:step.id,pending:result.pending,trace:result.trace};
      if(result.status==="rejected")return {status:"rejected",state:current,waitingAt:step.id,pending:result.pending,trace:result.trace};
      if(result.status==="cancelled")return {...result,state:current,waitingAt:step.id};
      if(result.status!=="completed")return {...result,state:current,waitingAt:step.id};
      current.outputs=result.outputs;current.records=result.records;
      if(result.trace.some(item=>item.adapter==="human.task"))approval=undefined;
    }else if(step.kind==="human"&&completeHumanStep){completeHumanStep=false;}
    if(!current.completedSteps.includes(step.id))current.completedSteps.push(step.id);
    const transitions=processTransitions(step);
    if(!transitions.length){current.currentStepId=null;return {status:"completed",state:current,outputs:current.outputs,records:current.records};}
    const conditionalMatches=transitions.filter(transition=>transition.when&&evaluateProcessCondition(transition.when,{outputs:current.outputs,records:current.records,input:current.input,offer:model.offer}));
    const unconditional=transitions.filter(transition=>!transition.when);
    const candidates=conditionalMatches.length?conditionalMatches:unconditional;
    if(!candidates.length){current.currentStepId=step.id;return {status:"no-transition-matched",state:current,at:step.id,transitions:transitions.map(transition=>({to:transition.to,when:transition.when||null}))};}
    if(candidates.length>1){
      const choices=candidates.map(transition=>transition.to);current.currentStepId=step.id;current.pendingBranch={from:step.id,choices};
      if(!routeChoice)return {status:"branch-required",state:current,at:step.id,choices:candidates.map(transition=>({id:transition.to,label:byId.get(transition.to).label,when:transition.when||null}))};
      if(!choices.includes(routeChoice))return {status:"invalid",diagnostics:["Invalid branch choice '"+routeChoice+"' at step "+step.id]};
      current.currentStepId=routeChoice;current.pendingBranch=null;routeChoice=undefined;
    }else{
      if(routeChoice&&routeChoice!==candidates[0].to)return {status:"invalid",diagnostics:["Route choice '"+routeChoice+"' contradicts the only matching transition from step "+step.id]};
      current.currentStepId=candidates[0].to;routeChoice=undefined;
    }
  }
  return {status:"invalid",diagnostics:["Process exceeded its safe step limit"]};
}

export const registeredAdapterIds = Object.freeze(Object.keys(adapters));
