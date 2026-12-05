#!/usr/bin/env node
import { readFile } from "node:fs/promises";

export function validateMacleDsl(model) {
  const errors = [];
  if (!model || model.dslVersion !== "0.1.0") errors.push("dslVersion must be 0.1.0");
  if (!model?.workspace?.id || !model?.offer?.id || !model?.offer?.title) errors.push("workspace and offer identity are required");
  const unique = (items, label) => {
    const seen = new Set();
    for (const item of items || []) {
      if (!item?.id || seen.has(item.id)) errors.push(`${label}: missing or duplicate id ${item?.id ?? "(empty)"}`);
      seen.add(item?.id);
    }
    return seen;
  };
  const entityIds = unique(model?.domain?.entities, "entity");
  const capabilityIds = unique(model?.capabilities, "capability");
  const realizationIds = unique(model?.realizations, "realization");
  const nodeIds = unique(model?.composition?.nodes, "composition node");
  const processIds = unique(model?.practice?.processes, "process");
  for (const entity of model?.domain?.entities || []) {
    unique(entity.properties, `property in ${entity.id}`);
    for (const property of entity.properties || []) {
      if (property.type === "enum" && !property.values?.length) errors.push(`enum property ${entity.id}.${property.id} has no values`);
    }
  }
  for (const relation of model?.domain?.relations || []) {
    if (!entityIds.has(relation.from) || !entityIds.has(relation.to)) errors.push(`relation ${relation.id} references an unknown entity`);
  }
  for (const process of model?.practice?.processes || []) {
    const stepIds = unique(process.steps, `step in ${process.id}`);
    for (const step of process.steps || []) {
      for (const ref of step.uses || []) if (!nodeIds.has(ref)) errors.push(`step ${step.id} uses unknown composition node ${ref}`);
      for (const entity of step.creates || []) if (!entityIds.has(entity)) errors.push(`step ${step.id} creates unknown entity ${entity}`);
      for (const next of step.next || []) if (!stepIds.has(next)) errors.push(`step ${step.id} points to unknown step ${next}`);
    }
  }
  for (const realization of model?.realizations || []) {
    if (!capabilityIds.has(realization.capability)) errors.push(`realization ${realization.id} implements unknown capability ${realization.capability}`);
    if (!realization.adapter || !realization.protocol) errors.push(`realization ${realization.id} must declare adapter and protocol`);
  }
  const realizationById = new Map((model?.realizations || []).map(x => [x.id, x]));
  const capabilityById = new Map((model?.capabilities || []).map(x => [x.id, x]));
  const nodeById = new Map((model?.composition?.nodes || []).map(x => [x.id, x]));
  for (const node of model?.composition?.nodes || []) {
    const realization = realizationById.get(node.realization);
    if (!realization) errors.push(`composition node ${node.id} references unknown realization ${node.realization}`);
    else if (!capabilityById.has(realization.capability)) errors.push(`composition node ${node.id} has no resolvable capability`);
  }
  const port = (nodeId, portId, direction) => {
    const node = nodeById.get(nodeId);
    const realization = realizationById.get(node?.realization);
    const capability = capabilityById.get(realization?.capability);
    const ports = capability?.[direction] || [];
    return ports.find(x => x.id === portId);
  };
  unique(model?.composition?.connections, "connection");
  for (const connection of model?.composition?.connections || []) {
    const from = port(connection.from?.node, connection.from?.port, "outputs");
    const to = port(connection.to?.node, connection.to?.port, "inputs");
    if (!nodeIds.has(connection.from?.node) || !nodeIds.has(connection.to?.node)) errors.push(`connection ${connection.id} references an unknown node`);
    if (!from) errors.push(`connection ${connection.id} references an unknown output port`);
    if (!to) errors.push(`connection ${connection.id} references an unknown input port`);
    if (from && to && from.mediaType !== to.mediaType) errors.push(`connection ${connection.id} has incompatible media types: ${from.mediaType} -> ${to.mediaType}`);
    const fromRealization = realizationById.get(nodeById.get(connection.from?.node)?.realization);
    const toRealization = realizationById.get(nodeById.get(connection.to?.node)?.realization);
    if (from && to && fromRealization && toRealization && fromRealization.protocol !== toRealization.protocol &&
        fromRealization.protocol.startsWith("local.") && toRealization.protocol.startsWith("local.")) {
      errors.push(`connection ${connection.id} crosses incompatible local protocols: ${fromRealization.protocol} -> ${toRealization.protocol}`);
    }
  }
  for (const view of model?.interfaces || []) {
    unique(view.components, `interface component in ${view.id}`);
    for (const component of view.components || []) if (component.capability && !capabilityIds.has(component.capability)) errors.push(`interface component ${component.id} references unknown capability ${component.capability}`);
  }
  return errors;
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  try {
    const model = JSON.parse(await readFile(process.argv[2], "utf8"));
    const errors = validateMacleDsl(model);
    if (errors.length) {
      console.error(errors.map(x => `- ${x}`).join("\n"));
      process.exitCode = 1;
    } else {
      console.log("MACLE DSL structure and semantic references: OK");
      console.log("This does not establish runtime availability or behavioral compatibility.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
