export const COMPONENT_TYPES = ["heading","text","metric","object-list","object-form","process-timeline","decision-panel","message-inbox","divider"];
export function makeId(value) {
  const id = String(value || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  return /^[a-z]/.test(id) ? id : "item-" + (id || "new");
}
export function validateWorkbench(model) {
  const errors = [];
  if (!model || model.modelVersion !== "0.1.0") errors.push("Version du modèle absente ou non prise en charge.");
  if (!model?.workspace?.name?.trim()) errors.push("Le nom de l'espace de travail est obligatoire.");
  const objects = model?.domain?.objects || [], objectIds = new Set();
  for (const object of objects) {
    if (!object.id || objectIds.has(object.id)) errors.push("Identifiant d'objet absent ou dupliqué : " + (object.id || "(vide)") + ".");
    objectIds.add(object.id);
    const props = new Set();
    for (const prop of object.properties || []) {
      if (!prop.id || props.has(prop.id)) errors.push("Propriété dupliquée dans " + object.label + " : " + (prop.id || "(vide)") + ".");
      props.add(prop.id);
      if (prop.type === "reference" && !prop.targetObject) errors.push("La propriété de référence " + prop.label + " doit désigner un objet cible.");
      if (prop.type === "reference" && prop.targetObject && !objects.some(x => x.id === prop.targetObject)) errors.push("Référence vers un objet inconnu : " + prop.targetObject + ".");
      if (prop.type === "enum" && (!Array.isArray(prop.values) || prop.values.length === 0)) errors.push("La propriété énumérée " + prop.label + " doit définir au moins une valeur autorisée.");
    }
  }
  for (const rel of model?.domain?.relations || []) if (!objectIds.has(rel.from) || !objectIds.has(rel.to)) errors.push("Relation " + rel.label + " : objet source ou cible inconnu.");
  const processes = model?.processes || [], processIds = new Set(processes.map(x => x.id));
  for (const process of processes) {
    const ids = new Set((process.steps || []).map(x => x.id));
    if (!ids.size) errors.push("Le processus " + process.label + " doit comporter une étape.");
    for (const step of process.steps || []) {
      for (const field of ["reads","creates","updates"]) for (const id of step[field] || []) if (!objectIds.has(id)) errors.push("Étape " + step.label + " : objet inconnu dans " + field + " : " + id + ".");
      if (step.object && !objectIds.has(step.object)) errors.push("Étape " + step.label + " : objet métier inconnu " + step.object + ".");
      for (const next of step.next || []) if (!ids.has(next)) errors.push("Transition vers une étape inconnue : " + next + ".");
    }
  }
  for (const view of model?.interfaces || []) {
    const ids = new Set();
    for (const c of view.components || []) {
      if (!COMPONENT_TYPES.includes(c.type)) errors.push("Composant non autorisé : " + c.type + ".");
      if (!c.id || ids.has(c.id)) errors.push("Identifiant de composant absent ou dupliqué dans " + view.label + ".");
      ids.add(c.id);
      if (c.object && !objectIds.has(c.object)) errors.push("Composant " + c.label + " : objet inconnu " + c.object + ".");
      if (c.process && !processIds.has(c.process)) errors.push("Composant " + c.label + " : processus inconnu " + c.process + ".");
      if (c.property && c.object && !objects.find(x=>x.id===c.object)?.properties?.some(x=>x.id===c.property)) errors.push("Liaison inconnue : " + c.object + "." + c.property + ".");
    }
  }
  return errors;
}
