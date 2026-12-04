export function validateRecord(object, values, recordsByObject = {}) {
  const errors = [];
  for (const property of object.properties || []) {
    const value = values[property.id];
    if (property.required && (value === undefined || value === null || String(value).trim() === "")) {
      errors.push("Le champ « " + property.label + " » est obligatoire.");
      continue;
    }
    if (value === undefined || value === null || value === "") continue;
    if (property.type === "number" && !Number.isFinite(Number(value))) errors.push("Le champ « " + property.label + " » doit être un nombre.");
    if (property.type === "boolean" && typeof value !== "boolean") errors.push("Le champ « " + property.label + " » doit être booléen.");
    if (property.type === "enum" && !(property.values || []).includes(value)) errors.push("Valeur non autorisée pour « " + property.label + " ».");
    if (property.type === "reference" && property.targetObject && !(recordsByObject[property.targetObject] || []).some(record => record.id === value)) errors.push("La référence de « " + property.label + " » ne cible aucun enregistrement existant.");
  }
  return errors;
}
export function createRecord(object, values, recordsByObject = {}, id = "") {
  const errors = validateRecord(object, values, recordsByObject);
  if (errors.length) return {record: null, errors};
  const record = {id: id || "record-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8)};
  for (const property of object.properties || []) {
    const value = values[property.id];
    if (value === undefined || value === "") continue;
    record[property.id] = property.type === "number" ? Number(value) : property.type === "boolean" ? value === true || value === "true" : value;
  }
  return {record, errors: []};
}
export function validateRecordCollection(model) {
  const errors = [];
  const records = model?.data?.records || {};
  const objects = new Map((model?.domain?.objects || []).map(object => [object.id, object]));
  for (const [objectId, rows] of Object.entries(records)) {
    const object = objects.get(objectId);
    if (!object) { errors.push("Enregistrements associés à un objet inconnu : " + objectId + "."); continue; }
    const ids = new Set();
    for (const row of rows || []) {
      if (!row.id || ids.has(row.id)) errors.push("Identifiant d'enregistrement absent ou dupliqué pour " + object.label + ".");
      ids.add(row.id);
      for (const property of object.properties || []) {
        const value = row[property.id];
        if (property.required && (value === undefined || value === null || value === "")) errors.push("Enregistrement " + row.id + " : champ obligatoire absent (" + property.label + ").");
        if (property.type === "reference" && value && property.targetObject && !(records[property.targetObject] || []).some(target => target.id === value)) errors.push("Enregistrement " + row.id + " : référence non résolue (" + property.label + ").");
      }
    }
  }
  return errors;
}
