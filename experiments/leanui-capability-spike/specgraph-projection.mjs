import {readFile, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {dirname, resolve} from "node:path";

const here = dirname(fileURLToPath(import.meta.url));

const NODE_MAPPING = {
  "user-interface": {
    nodeKinds: ["container", "input", "button", "text", "table"],
    status: "partial",
    rationale: "LeanUI exposes composable view atoms (container, input, button, text, table); these represent the presentation surface, not the abstract capability or its full realization contract."
  },
  "database-service": {
    nodeKinds: ["datasource", "data_query"],
    status: "partial",
    rationale: "Datasource and query nodes cover data access structure; authorization, transaction semantics and the provider binding need separate modelling."
  },
  "compute-service": {
    nodeKinds: ["service_contract", "service_class", "service_method"],
    status: "partial",
    rationale: "Service nodes can describe a callable interface and implementation shape, but not every compute runtime or resource guarantee."
  },
  "ai-service": {
    nodeKinds: ["service_contract", "service_class", "service_method"],
    status: "partial",
    rationale: "The service abstraction can expose an AI endpoint; probabilistic behaviour, model identity, evaluation evidence and provider policy remain external MACLE contract data."
  },
  "rules-engine": {
    nodeKinds: ["service_contract", "service_class", "service_method"],
    status: "partial",
    rationale: "An external rules engine can be exposed as a service. Predicate/validator/action nodes are alternatives only when rules are explicitly modelled inside LeanUI."
  }
};

const NON_PROJECTED_FIELDS = [
  "capability identity and its many-to-many relation to realizations",
  "preconditions and postconditions as general structured predicates",
  "protocol, temporal and interaction semantics",
  "effects and resource budgets as compositional contracts",
  "determinism and probabilistic uncertainty",
  "assumptions and environment constraints",
  "security, privacy, authorization and data-residency obligations",
  "provenance, licence and version lifecycle",
  "assurance claims, evidence, scope and confidence"
];


export function analyzeConnectionCompatibility(model, connection) {
  const source = model.realizations.find(item => item.id === connection.from?.node);
  const target = model.realizations.find(item => item.id === connection.to?.node);
  const out = source?.ports?.find(port => port.id === connection.from?.port);
  const input = target?.ports?.find(port => port.id === connection.to?.port);
  if (!out || !input) return {connectionId: connection.id, status: "unknown", reason: "Endpoint or port is unresolved."};
  if (out.dataType !== input.dataType) return {connectionId: connection.id, status: "incompatible", reason: "Declared data types differ."};
  if (!out.protocol || !input.protocol) return {
    connectionId: connection.id,
    status: "unknown",
    reason: "Data types match, but one or both endpoint protocols are undeclared."
  };
  const dimensions = ["pattern", "cardinality", "ordering", "delivery"];
  const differences = dimensions.filter(key => out.protocol[key] !== undefined && input.protocol[key] !== undefined && out.protocol[key] !== input.protocol[key]);
  if (differences.length) return {connectionId: connection.id, status: "incompatible", differences, reason: "Declared endpoint protocol dimensions conflict."};
  const incomplete = dimensions.filter(key => out.protocol[key] === undefined || input.protocol[key] === undefined);
  if (incomplete.length) return {connectionId: connection.id, status: "unknown", incomplete, reason: "Protocol descriptions do not cover every required comparison dimension."};
  return {connectionId: connection.id, status: "compatible-at-declared-protocol-level", reason: "Declared protocol dimensions match; semantic and runtime compatibility remain unproven."};
}

export function buildProjectionPlan(model) {
  const selectedRealizations = new Set(model.composition?.realizationIds ?? []);
  const realizationPlans = model.realizations.map(realization => {
    const mapping = NODE_MAPPING[realization.kind];
    if (!mapping) {
      return {
        realizationId: realization.id,
        selected: selectedRealizations.has(realization.id),
        status: "no-mapping",
        candidateNodeKinds: [],
        rationale: "No reviewed LeanUI node mapping exists for this realization kind."
      };
    }
    return {
      realizationId: realization.id,
      capabilityId: realization.capabilityId,
      selected: selectedRealizations.has(realization.id),
      status: mapping.status,
      candidateNodeKinds: [...mapping.nodeKinds],
      rationale: mapping.rationale,
      ports: realization.ports.map(port => ({
        portId: port.id,
        direction: port.direction,
        macleType: port.dataType,
        leanUiPort: "unresolved",
        status: "requires-schema-and-port-resolution"
      }))
    };
  });

  const unsupportedKinds = [...new Set(realizationPlans.filter(item => item.status === "no-mapping").map(item => item.realizationId))];
  const structuralBlockers = [
    "No LeanUI SpecGraph object is emitted: actual node schemas, identifiers, port declarations and edge constructors must be validated against a pinned LeanUI checkout.",
    "MACLE port data types (Query, Records, Features, Classification, Decision) are not asserted to equal LeanUI PortType values.",
    "No edge is emitted until source and target port compatibility is established using LeanUI's actual port definitions."
  ];

  return {
    format: "macle-leanui-projection-plan",
    formatVersion: "1.0.0",
    sourceModel: model.title,
    status: unsupportedKinds.length ? "blocked" : "analysis-only",
    target: {
      project: "LeanUI",
      graphFormat: "SpecGraph",
      emitted: false,
      reason: "This artifact is a loss-aware mapping plan, deliberately not a fabricated SpecGraph."
    },
    realizationPlans,
    capabilityHandling: {
      status: "retained-outside-projection",
      reason: "Capability is an abstract MACLE concept; one capability may have several alternative realizations, and mapping it directly to service_class or view would collapse those levels."
    },
    connectionHandling: {
      count: model.connections.length,
      status: "not-emitted",
      reason: "Matching MACLE dataType labels is insufficient to prove LeanUI port compatibility or protocol/semantic compatibility."
    },
    protocolAnalysis: model.connections.map(connection => analyzeConnectionCompatibility(model, connection)),
    nonProjectedFields: [...NON_PROJECTED_FIELDS],
    structuralBlockers,
    assurance: {
      status: "not-assessed",
      statement: "A successful mapping plan is not a LeanUI validation, executable composition, compatibility verdict or proof."
    }
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const model = JSON.parse(await readFile(resolve(here, "model.json"), "utf8"));
  const plan = buildProjectionPlan(model);
  await writeFile(resolve(here, "projection-plan.json"), JSON.stringify(plan, null, 2) + "\n");
  process.stdout.write("Wrote projection-plan.json (analysis only; not a SpecGraph).\n");
}
