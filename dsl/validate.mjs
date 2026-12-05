export function validateMacleDsl(model) {
  const errors = [];
  if (!model || model.dslVersion !== "0.1.0") errors.push("dslVersion must be 0.1.0");
  if (!model?.workspace?.id || !model?.offer?.id || !model?.offer?.title) errors.push("workspace and offer identity are required");
  const containsSecretField = (value, path, owner) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return;
    for (const [key,child] of Object.entries(value)) {
      if (/^(password|passwd|secret|token|api[_-]?key|client[_-]?secret|access[_-]?token|refresh[_-]?token|private[_-]?key)$/i.test(key)) errors.push(`${owner} contains a secret-like field at ${path}.${key}; use secretRefs instead`);
      else containsSecretField(child,path+"."+key,owner);
    }
  };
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
  const resourceIds = unique(model?.resources, "resource");
  for (const resource of model?.resources || []) {
    if (!/^[a-z][a-z0-9._-]*$/.test(resource.type || "")) errors.push(`resource ${resource.id} has an invalid type identifier`);
    containsSecretField(resource.config || {},`resources.${resource.id}.config`,`resource ${resource.id}`);
    for (const [name,ref] of Object.entries(resource.secretRefs || {})) {
      if (typeof ref !== "string" || !ref.trim()) errors.push(`resource ${resource.id} secret reference ${name} must be a non-empty opaque string`);
    }
  }
  unique(model?.realizations, "realization");
  const nodeIds = unique(model?.composition?.nodes, "composition node");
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
      if (step.next && step.transitions) errors.push(`step ${step.id} must use either next or transitions, not both`);
      for (const next of step.next || []) if (!stepIds.has(next)) errors.push(`step ${step.id} points to unknown step ${next}`);
      const transitionTargets = new Set();
      for (const transition of step.transitions || []) {
        if (!stepIds.has(transition.to)) errors.push(`step ${step.id} transition points to unknown step ${transition.to}`);
        if (transitionTargets.has(transition.to)) errors.push(`step ${step.id} has duplicate transition target ${transition.to}`);
        transitionTargets.add(transition.to);
        if (transition.when) {
          const path = String(transition.when.path || "");
          const validPath = /^(outputs|records|input|offer)(\.[A-Za-z0-9_-]+)+$/.test(path) && !path.split(".").some(part => ["__proto__", "prototype", "constructor"].includes(part));
          if (!validPath) errors.push(`step ${step.id} has an invalid transition condition path`);
          if (!["eq","neq","gt","gte","lt","lte","contains","exists"].includes(transition.when.op)) errors.push(`step ${step.id} has an unsupported transition condition operator`);
          if (!Object.prototype.hasOwnProperty.call(transition.when,"value")) errors.push(`step ${step.id} transition condition must declare a value`);
          if (transition.when.value !== null && !["string","number","boolean"].includes(typeof transition.when.value)) errors.push(`step ${step.id} transition condition value must be a JSON primitive`);
        }
      }
    }
  }
  const realizationById = new Map((model?.realizations || []).map(x => [x.id, x]));
  const capabilityById = new Map((model?.capabilities || []).map(x => [x.id, x]));
  const nodeById = new Map((model?.composition?.nodes || []).map(x => [x.id, x]));
  for (const realization of model?.realizations || []) {
    const capability = capabilityById.get(realization.capability);
    if (!capability) errors.push(`realization ${realization.id} implements unknown capability ${realization.capability}`);
    if (!realization.adapter || !realization.protocol) errors.push(`realization ${realization.id} must declare adapter and protocol`);
    if (realization.config?.resourceRef && !resourceIds.has(realization.config.resourceRef)) errors.push(`realization ${realization.id} references unknown resource ${realization.config.resourceRef}`);
    containsSecretField(realization.config || {},`realizations.${realization.id}.config`,`realization ${realization.id}`);
    if (!realization.contract) errors.push(`realization ${realization.id} must declare its implementation contract`);
    for (const direction of ["inputs", "outputs"]) {
      const actual = realization.contract?.[direction] || [];
      unique(actual, `${direction} port in realization ${realization.id}`);
      for (const expected of capability?.[direction] || []) {
        const implemented = actual.find(port => port.id === expected.id);
        if (!implemented) errors.push(`realization ${realization.id} does not implement ${direction} port ${expected.id}`);
        else if (implemented.mediaType !== expected.mediaType || implemented.flow !== expected.flow) {
          errors.push(`realization ${realization.id} contract for ${expected.id} differs from capability ${capability.id}`);
        }
      }
    }
  }
  for (const node of model?.composition?.nodes || []) {
    const realization = realizationById.get(node.realization);
    if (!realization) errors.push(`composition node ${node.id} references unknown realization ${node.realization}`);
    else if (!capabilityById.has(realization.capability)) errors.push(`composition node ${node.id} has no resolvable capability`);
  }
  const port = (nodeId, portId, direction) => {
    const node = nodeById.get(nodeId);
    const realization = realizationById.get(node?.realization);
    return (realization?.contract?.[direction] || []).find(x => x.id === portId);
  };
  unique(model?.composition?.connections, "connection");
  for (const connection of model?.composition?.connections || []) {
    const from = port(connection.from?.node, connection.from?.port, "outputs");
    const to = port(connection.to?.node, connection.to?.port, "inputs");
    if (!nodeIds.has(connection.from?.node) || !nodeIds.has(connection.to?.node)) errors.push(`connection ${connection.id} references an unknown node`);
    if (!from) errors.push(`connection ${connection.id} references an unknown output port`);
    if (!to) errors.push(`connection ${connection.id} references an unknown input port`);
    if (from && to && from.mediaType !== to.mediaType) errors.push(`connection ${connection.id} has incompatible media types: ${from.mediaType} -> ${to.mediaType}`);
    if (from && to && from.flow !== to.flow) errors.push(`connection ${connection.id} has incompatible flow modes: ${from.flow} -> ${to.flow}`);
  }
  for (const view of model?.interfaces || []) {
    unique(view.components, `interface component in ${view.id}`);
    for (const component of view.components || []) if (component.capability && !capabilityIds.has(component.capability)) errors.push(`interface component ${component.id} references unknown capability ${component.capability}`);
  }
  return errors;
}
