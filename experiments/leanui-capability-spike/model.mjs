const DETERMINISM = new Set(["deterministic", "probabilistic", "unknown"]);

export function validateModel(model) {
  const errors = [];
  if (!model || !Array.isArray(model.capabilities) || !Array.isArray(model.realizations) || !Array.isArray(model.connections)) {
    return ["Model must define capabilities, realizations and connections arrays"];
  }
  const capabilityIds = new Set();
  for (const capability of model.capabilities) {
    if (!capability.id || capabilityIds.has(capability.id)) errors.push(`Missing or duplicate capability id: ${capability.id ?? "<missing>"}`);
    capabilityIds.add(capability.id);
  }
  const realizationIds = new Set();
  const byId = new Map();
  for (const realization of model.realizations) {
    if (!realization.id || realizationIds.has(realization.id)) errors.push(`Missing or duplicate realization id: ${realization.id ?? "<missing>"}`);
    realizationIds.add(realization.id);
    byId.set(realization.id, realization);
    if (!capabilityIds.has(realization.capabilityId)) errors.push(`Realization ${realization.id} references unknown capability ${realization.capabilityId}`);
    if (!Array.isArray(realization.ports)) errors.push(`Realization ${realization.id} must define ports`);
    else {
      const portIds = new Set();
      for (const port of realization.ports) {
        if (!port.id || portIds.has(port.id)) errors.push(`Realization ${realization.id} has missing or duplicate port id`);
        portIds.add(port.id);
        if (!["input", "output"].includes(port.direction)) errors.push(`Port ${realization.id}.${port.id} has invalid direction`);
        if (!port.dataType) errors.push(`Port ${realization.id}.${port.id} has no dataType`);
      }
    }
    const determinism = realization.contract?.determinism;
    if (!DETERMINISM.has(determinism)) errors.push(`Realization ${realization.id} has unsupported or missing determinism value`);
  }
  const connectionIds = new Set();
  for (const connection of model.connections) {
    if (!connection.id || connectionIds.has(connection.id)) errors.push(`Missing or duplicate connection id: ${connection.id ?? "<missing>"}`);
    connectionIds.add(connection.id);
    const source = byId.get(connection.from?.node);
    const target = byId.get(connection.to?.node);
    if (!source || !target) { errors.push(`Connection ${connection.id} references an unknown realization`); continue; }
    const out = source.ports?.find(port => port.id === connection.from.port);
    const input = target.ports?.find(port => port.id === connection.to.port);
    if (!out || !input) { errors.push(`Connection ${connection.id} references an unknown port`); continue; }
    if (out.direction !== "output" || input.direction !== "input") errors.push(`Connection ${connection.id} must link output to input`);
    if (out.dataType !== input.dataType) errors.push(`Connection ${connection.id} has incompatible data types: ${out.dataType} -> ${input.dataType}`);
  }
  return errors;
}

// Deliberately narrow demonstration rule, not a general semantics of composition.
export function summarizeDeclaredProperties(model) {
  const values = model.realizations.map(item => item.contract?.determinism ?? "unknown");
  const determinism = values.includes("probabilistic") ? "probabilistic" : values.every(value => value === "deterministic") ? "deterministic" : "unknown";
  const effects = [...new Set(model.realizations.flatMap(item => item.contract?.effects ?? []))].sort();
  return {
    determinism,
    declaredEffects: effects,
    scope: "declared properties of listed realizations only; not a proof or runtime observation"
  };
}
