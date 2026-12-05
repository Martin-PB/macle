import { validateMacleDsl } from "../../dsl/validate.mjs";
import { createAdapterRegistry, planMacleProcess, runMacleProcess, runMacleProcessAsync, registeredAdapterIds, topologicalOrder } from "../../tools/macle-runtime.mjs";
import { createHttpJsonAdapter } from "../../examples/adapters/http-json.mjs";

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = "macle-consultant-offer-model";
const RUNTIME_POLICY_KEY = "macle-consultant-runtime-allowed-origins";
const sessionSecrets = new Map();
function allowedRuntimeOrigins() {
  try { const value=JSON.parse(localStorage.getItem(RUNTIME_POLICY_KEY)||"[]");return Array.isArray(value)?value.filter(item=>typeof item==="string"):[]; }
  catch { return []; }
}
function createStudioRuntimeRegistry() {
  return createAdapterRegistry({"http.json":createHttpJsonAdapter({allowedOrigins:allowedRuntimeOrigins()})},{
    resolveSecret:async reference=>{
      if(!sessionSecrets.has(reference))throw new Error("Secret non configuré dans cette session : "+reference);
      return sessionSecrets.get(reference);
    }
  });
}
window.addEventListener("pagehide",()=>sessionSecrets.clear());
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const slug = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "item";
const sectionTitles = {offer:"Votre offre",domain:"Votre métier",practice:"Votre pratique",architecture:"Composition technique",experience:"Expérience de travail",cases:"Dossiers clients"};
const sectionNotes = {
  offer:"Décrivez la valeur que vous apportez avant de choisir les outils qui vous aideront à la délivrer.",
  domain:"Définissez vos objets métier et les informations qui décrivent chaque dossier.",
  practice:"Décrivez les étapes, les acteurs et les décisions qui composent votre méthode.",
  architecture:"Choisissez les réalisations qui satisfont vos capacités et vérifiez leurs branchements.",
  experience:"Décrivez les vues et composants qui rendront votre méthode utilisable au quotidien.",
  cases:"Utilisez votre offre sur un dossier réel. La synthèse reste soumise à votre validation."
};
let model;
let section = "offer";
let selectedEntityId = "";
let selectedProcessId = "";
let processRoute = {};
let selectedViewId = "";
let selectedCapabilityId = "";
let selectedRealizationId = "";
let selectedResourceId = "";
let selectedReportId = "";
let runtimeMessage = "";

function ensureData() {
  if (!Array.isArray(model.resources)) model.resources = [];
  if (!model.data) model.data = {};
  if (!model.data.records) model.data.records = {};
  if (!Array.isArray(model.data.records.cases)) model.data.records.cases = [];
  if (!Array.isArray(model.data.records.reports)) model.data.records.reports = [];
  if (model.data.pendingProcessState === undefined) model.data.pendingProcessState = null;
  if (!model.data.primaryEntityId) model.data.primaryEntityId = model.domain.entities[0]?.id || "";
  // Migrate a dossier left pending by the previous composition-level runner.
  if (model.data.pendingCase && !model.data.pendingProcessState) {
    const processId=model.practice.processes[0]?.id;
    if(processId) {
      const resumed=runMacleProcess(model,{processId,input:compositionInput(model.data.pendingCase)});
      if(["waiting-for-human","waiting-for-human-step","branch-required"].includes(resumed.status)) {
        model.data.pendingProcessState=resumed.state;
        model.data.pendingDraft=resumed.pending?.draft||"";
      }
    }
  }
}
function entity() { return model.domain.entities.find(item => item.id === selectedEntityId) || model.domain.entities[0]; }
function process() { return model.practice.processes.find(item => item.id === selectedProcessId) || model.practice.processes[0]; }
function view() { return model.interfaces.find(item => item.id === selectedViewId) || model.interfaces[0]; }
function capability() { return model.capabilities.find(item => item.id === selectedCapabilityId) || model.capabilities[0]; }
function realization() { return model.realizations.find(item => item.id === selectedRealizationId) || model.realizations[0]; }
function resource() { return model.resources.find(item => item.id === selectedResourceId) || model.resources[0]; }
function primaryEntity() { return model.domain.entities.find(item => item.id === model.data.primaryEntityId) || model.domain.entities[0]; }
function save() {
  ensureData();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(model));
    $("#save-status").textContent = "● Enregistré localement";
    $("#workspace-name").textContent = model.offer.title;
    $("#model-title").textContent = model.offer.title;
    $("#editor-state").textContent = "Sauvegardé dans ce navigateur";
  } catch (error) {
    $("#save-status").textContent = "Stockage indisponible";
    runtimeMessage = "Impossible d'enregistrer localement : " + error.message;
  }
  renderInspector();
}
function diagnostics() { return validateMacleDsl(model); }
function field(label, name, value, options = {}) {
  const full = options.full ? " full" : "";
  const required = options.required ? " required" : "";
  const help = options.help ? '<small class="editor-help">' + esc(options.help) + '</small>' : "";
  if (options.multiline) return '<label class="editor-field' + full + '">' + esc(label) + '<textarea name="' + esc(name) + '"' + required + '>' + esc(value) + '</textarea>' + help + '</label>';
  return '<label class="editor-field' + full + '">' + esc(label) + '<input name="' + esc(name) + '" value="' + esc(value) + '"' + required + '>' + help + '</label>';
}
function intro(kicker, title, description) {
  return '<div class="editor-intro"><div class="panel-kicker">' + esc(kicker) + '</div><h2>' + esc(title) + '</h2><p>' + esc(description) + '</p></div>';
}
function selectOptions(items, selected, labelKey = "label") {
  return items.map(item => '<option value="' + esc(item.id) + '" ' + (item.id === selected ? "selected" : "") + '>' + esc(item[labelKey] || item.id) + '</option>').join("");
}
function multiSelectOptions(items, selectedIds, labelKey = "label") {
  const selected=new Set(selectedIds||[]);
  return items.map(item=>'<option value="'+esc(item.id)+'" '+(selected.has(item.id)?"selected":"")+'>'+esc(item[labelKey]||item.id)+'</option>').join("");
}

function renderOffer() {
  const offer = model.offer;
  return intro("01 · PROPOSITION DE VALEUR", "Construire votre offre", "Commencez par le problème que vous résolvez, le public auquel vous vous adressez et le résultat que vous vous engagez à produire.") +
    '<form id="offer-form" class="editor-card"><div class="editor-form-grid">' +
    field("Nom de l'offre", "title", offer.title, {full:true,required:true}) +
    field("Public visé", "audience", offer.audience, {full:true,required:true}) +
    field("Problème traité", "problem", offer.problem, {full:true,multiline:true,required:true}) +
    field("Promesse", "promise", offer.promise, {full:true,multiline:true,required:true}) +
    field("Périmètre", "scope", offer.scope, {full:true,multiline:true,required:true}) +
    field("Livrables (un par ligne)", "deliverables", (offer.deliverables || []).join("\n"), {multiline:true}) +
    field("Limites et responsabilités (une par ligne)", "boundaries", (offer.boundaries || []).join("\n"), {multiline:true}) +
    '</div><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-offer">Enregistrer l’offre</button></div></form>' +
    '<div class="editor-card"><h3>Ce que MACLE va vous aider à construire</h3><p class="editor-help">Un langage métier, une méthode de travail, une composition de composants techniques et les vues nécessaires pour délivrer cette offre. Vous gardez la maîtrise des choix et des décisions.</p></div>';
}

function renderDomain() {
  const selected = entity();
  const entitySelect = '<select class="editor-select" data-select-entity>' + selectOptions(model.domain.entities, selected?.id) + '</select>';
  const properties = (selected?.properties || []).map(property =>
    '<div class="editor-row property-row"><div><input data-property-label="' + esc(property.id) + '" value="' + esc(property.label) + '"><small>' + esc(property.id) + (property.generated ? " · généré par MACLE" : "") + '</small></div>' +
    '<select data-property-type="' + esc(property.id) + '">' + ["string","text","number","boolean","date","datetime","email","url","enum"].map(type => '<option value="' + type + '" ' + (property.type === type ? "selected" : "") + '>' + type + '</option>').join("") + '</select>' +
    '<label class="editor-check"><input type="checkbox" data-property-required="' + esc(property.id) + '" ' + (property.required ? "checked" : "") + '> requis</label>' +
    '<button class="remove-button" type="button" data-action="remove-property" data-id="' + esc(property.id) + '" aria-label="Supprimer la propriété">×</button></div>'
  ).join("");
  const relations=(model.domain.relations||[]).map(relation=>
    '<div class="editor-row relation-row"><div><input data-relation-label="'+esc(relation.id)+'" value="'+esc(relation.label)+'"><small>'+esc(relation.id)+'</small></div>'+
    '<label class="editor-field">Depuis<select data-relation-from="'+esc(relation.id)+'">'+selectOptions(model.domain.entities,relation.from)+'</select></label>'+
    '<label class="editor-field">Vers<select data-relation-to="'+esc(relation.id)+'">'+selectOptions(model.domain.entities,relation.to)+'</select></label>'+
    '<button class="remove-button" type="button" data-action="remove-relation" data-id="'+esc(relation.id)+'" aria-label="Supprimer la relation">×</button></div>'
  ).join("");
  return intro("02 · LANGAGE MÉTIER", "Les objets de votre activité", "Les objets sont le vocabulaire stable de votre métier. Définissez leurs propriétés et les relations qui structurent votre domaine, indépendamment des moteurs techniques.") +
    '<div class="editor-toolbar"><label>Objet métier ' + entitySelect + '</label><button class="add-inline" type="button" data-action="add-entity">＋ Nouvel objet</button></div>' +
    (selected ? '<form id="entity-form" class="editor-card"><div class="editor-form-grid">' +
      field("Nom affiché", "label", selected.label, {required:true}).replace('<input name="label"', '<input data-entity-label name="label"') +
      field("Identifiant stable", "id", selected.id, {required:true}) +
      '</div><div class="editor-card-head" style="margin-top:20px"><h3>Propriétés</h3><button class="add-inline" type="button" data-action="add-property">＋ Propriété</button></div>' +
      '<div class="editor-list">' + (properties || '<div class="empty-note">Aucune propriété. Ajoutez les informations nécessaires pour décrire cet objet.</div>') + '</div>' +
      '<div class="editor-actions"><button class="primary-button" type="submit" data-action="save-entity">Enregistrer l’objet</button></div></form>' : '<div class="empty-note">Créez un objet métier pour commencer.</div>') +
    '<div class="editor-card"><div class="editor-card-head"><h3>Relations métier</h3><button class="add-inline" type="button" data-action="add-relation">＋ Relation</button></div>' +
    '<div class="editor-list">' + (relations || '<div class="empty-note">Aucune relation déclarée. Reliez les objets qui composent votre domaine.</div>') + '</div></div>';
}

function processDestinations(step) {
  return Array.isArray(step.transitions) ? step.transitions.map(transition=>transition.to) : (step.next||[]);
}
function transitionValueType(value) {
  return value===null?"null":typeof value==="boolean"?"boolean":typeof value==="number"?"number":"string";
}
function parseTransitionValue(value,type) {
  if(type==="boolean")return value==="true";
  if(type==="number")return String(value).trim()===""?null:Number(value);
  if(type==="null")return null;
  return String(value);
}
function renderPractice() {
  const selected = process();
  const processSelect = '<select class="editor-select" data-select-process>' + selectOptions(model.practice.processes, selected?.id) + '</select>';
  const branches=(selected?.steps||[]).filter(step=>processDestinations(step).length>1||(step.transitions||[]).some(transition=>transition.when)).map(step=>{
    const destinations=processDestinations(step);
    return '<label class="process-route-choice">'+esc(step.label)+'<select data-process-route="'+esc(step.id)+'"><option value="">Choisir la suite…</option>'+
      destinations.map(id=>'<option value="'+esc(id)+'" '+(processRoute[step.id]===id?"selected":"")+'>'+esc(selected.steps.find(item=>item.id===id)?.label||id)+'</option>').join("")+
      '</select></label>';
  }).join("");
  const processPlan=selected?planMacleProcess(model,selected.id,{route:processRoute}):null;
  const planMarkup=!selected?'':processPlan.status==="planned"
    ?'<div class="process-plan-status is-ready">Parcours déterminé · '+processPlan.steps.length+' étapes</div><ol class="process-plan-list">'+processPlan.steps.map(step=>'<li><span>'+esc(step.label)+'</span><small>'+esc(step.actor)+' · '+(step.uses.length?step.uses.map(esc).join(", "):"sans composant lié")+'</small></li>').join("")+'</ol>'
    :processPlan.status==="branch-required"
      ?'<div class="process-plan-status is-pending">Aperçu statique : choisissez une branche à l’étape « '+esc(processPlan.steps.at(-1)?.label||processPlan.at)+' ». Les gardes ne sont évaluées qu’à l’exécution.</div>'
      :'<div class="process-plan-status is-invalid">'+(processPlan.diagnostics||[]).map(esc).join("<br>")+'</div>';
  const steps = (selected?.steps || []).map((step,index) => {
    const uses=multiSelectOptions(model.composition.nodes,step.uses||[],"id");
    const destinations=processDestinations(step);
    const mode=Array.isArray(step.transitions)?"guarded":"manual";
    const next=multiSelectOptions((selected?.steps||[]).filter(item=>item.id!==step.id),step.next||[]);
    const transitionRows=(step.transitions||[]).map((transition,transitionIndex)=>{
      const condition=transition.when||{};
      const type=transitionValueType(condition.value);
      return '<div class="guarded-transition"><div class="guarded-transition-head"><label>Destination<select data-transition-to="'+esc(step.id)+'" data-index="'+transitionIndex+'">'+selectOptions((selected?.steps||[]).filter(item=>item.id!==step.id),transition.to)+'</select></label>'+
        '<label>Règle<select data-transition-kind="'+esc(step.id)+'" data-index="'+transitionIndex+'"><option value="guarded" '+(transition.when?"selected":"")+'>Si condition vraie</option><option value="fallback" '+(!transition.when?"selected":"")+'>Sinon (repli)</option></select></label>'+
        '<button class="remove-button" type="button" data-action="remove-transition" data-id="'+esc(step.id)+'" data-index="'+transitionIndex+'" aria-label="Supprimer la transition">×</button></div>'+
        (transition.when?'<div class="guarded-transition-condition"><label>Chemin de donnée<input data-transition-path="'+esc(step.id)+'" data-index="'+transitionIndex+'" value="'+esc(condition.path||"")+'" placeholder="outputs.rules.result.complete"></label>'+
        '<label>Opérateur<select data-transition-op="'+esc(step.id)+'" data-index="'+transitionIndex+'">'+["eq","neq","gt","gte","lt","lte","contains","exists"].map(op=>'<option value="'+op+'" '+(condition.op===op?"selected":"")+'>'+op+'</option>').join("")+'</select></label>'+
        '<label>Type<select data-transition-value-type="'+esc(step.id)+'" data-index="'+transitionIndex+'">'+["string","boolean","number","null"].map(valueType=>'<option value="'+valueType+'" '+(type===valueType?"selected":"")+'>'+valueType+'</option>').join("")+'</select></label>'+
        '<label>Valeur<input data-transition-value="'+esc(step.id)+'" data-index="'+transitionIndex+'" value="'+(condition.value===null?"":esc(condition.value))+'" placeholder="true"></label></div>':'<small class="transition-fallback-note">Cette transition est utilisée si aucune garde ne correspond.</small>')+'</div>';
    }).join("");
    const transitionEditor=mode==="guarded"
      ?'<div class="guarded-transition-list">'+(transitionRows||'<div class="empty-note">Aucune transition. Ajoutez une première destination.</div>')+'</div><button class="add-inline" type="button" data-action="add-transition" data-id="'+esc(step.id)+'">＋ Transition</button>'
      :'<select multiple size="3" data-step-next="'+esc(step.id)+'">'+next+'</select>';
    return '<div class="practice-step"><div class="editor-row practice-row"><div><input data-step-label="' + esc(step.id) + '" value="' + esc(step.label) + '"><small>' + String(index + 1).padStart(2,"0") + ' · étape métier</small></div>' +
      '<select data-step-kind="' + esc(step.id) + '">' + ["human","service","decision","event","message","end"].map(kind => '<option value="' + kind + '" ' + (step.kind === kind ? "selected" : "") + '>' + kind + '</option>').join("") + '</select>' +
      '<input data-step-actor="' + esc(step.id) + '" value="' + esc(step.actor || "") + '" aria-label="Acteur">' +
      '<button class="remove-button" type="button" data-action="remove-step" data-id="' + esc(step.id) + '" aria-label="Supprimer l’étape">×</button></div>' +
      '<div class="practice-bindings"><label>Composants utilisés<select multiple size="3" data-step-uses="' + esc(step.id) + '">' + uses + '</select></label>' +
      '<div class="transition-editor"><label>Type de branchement<select data-step-transition-mode="'+esc(step.id)+'"><option value="manual" '+(mode==="manual"?"selected":"")+'>Choix manuel</option><option value="guarded" '+(mode==="guarded"?"selected":"")+'>Conditions déclaratives</option></select></label><div class="transition-editor-content">'+transitionEditor+'</div></div></div></div>';
  }).join("");
  return intro("03 · PRATIQUE PROFESSIONNELLE", "Formaliser votre méthode", "Décrivez les étapes, les responsabilités et les composants mobilisés. Choisissez des suites manuelles ou des transitions conditionnelles évaluées sur les résultats des composants.") +
    '<div class="editor-toolbar"><label>Processus ' + processSelect + '</label><button class="add-inline" type="button" data-action="add-process">＋ Processus</button></div>' +
    (selected ? '<form id="process-form" class="editor-card"><div class="editor-form-grid">' + field("Nom du processus","label",selected.label,{full:true,required:true}) + field("Finalité","purpose",selected.purpose || "",{full:true,multiline:true}) + '</div><div class="editor-card-head" style="margin-top:18px"><h3>Étapes et branchements</h3><button class="add-inline" type="button" data-action="add-step">＋ Étape</button></div><div class="editor-list">' + (steps || '<div class="empty-note">Aucune étape définie.</div>') + '</div><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-process">Enregistrer le processus</button></div></form><section class="editor-card process-plan"><div class="editor-card-head"><h3>Aperçu du parcours</h3><span class="editor-hint">Lecture seule</span></div><p>Le parcours suit vos transitions. L’aperçu ne simule pas les résultats des composants et ne les exécute pas.</p>'+(branches?'<div class="process-route-choices">'+branches+'</div>':'')+planMarkup+'</section>' : '<div class="empty-note">Créez un processus pour décrire votre méthode.</div>');
}

function portLines(ports) {
  return (ports || []).map(port => [port.id,port.mediaType,port.flow].join(" | ")).join("\n");
}
function renderArchitecture() {
  const selectedCapability=capability();
  const selectedRealization=realization();
  const selectedResource=resource();
  const realizationConfig={...(selectedRealization?.config||{})};delete realizationConfig.resourceRef;
  const adapterIds=["data.local","rules.table","compute.expression","document.template","human.task","document.local","data.sql","ai.provider","compute.service","workflow.engine","ui.component","http.client","http.json","message.queue"];
  const protocols=["local.sync","human.interaction","sql.query","https.request","event.stream","ui.binding","http.webhook","mcp.tools","openapi.http","asyncapi.message"];
  const capabilitySelect='<select class="editor-select" data-select-capability>'+selectOptions(model.capabilities,selectedCapability?.id)+'</select>';
  const realizationSelect='<select class="editor-select" data-select-realization>'+selectOptions(model.realizations,selectedRealization?.id)+'</select>';
  const resourceSelect='<select class="editor-select" data-select-resource>'+selectOptions(model.resources,selectedResource?.id)+'</select>';
  const capabilityEditor=selectedCapability?'<form id="capability-form" class="editor-card"><div class="editor-form-grid">'+
    field("Identifiant stable","id",selectedCapability.id,{required:true})+
    field("Nom de la capacité","label",selectedCapability.label,{required:true})+
    field("Catégorie métier","category",selectedCapability.category,{required:true})+
    field("Ports d’entrée — id | type MIME | flux","inputs",portLines(selectedCapability.inputs),{full:true,multiline:true,help:"Exemple : dossier | application/json | single"})+
    field("Ports de sortie — id | type MIME | flux","outputs",portLines(selectedCapability.outputs),{full:true,multiline:true,help:"Flux autorisés : single, stream, event."})+
    '</div><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-capability">Enregistrer la capacité</button></div></form>':'<div class="empty-note">Aucune capacité déclarée.</div>';
  const realizationEditor=selectedRealization?'<form id="realization-form" class="editor-card"><div class="editor-form-grid">'+
    field("Identifiant stable","id",selectedRealization.id,{required:true})+
    field("Nom de la réalisation","label",selectedRealization.label,{required:true})+
    '<label class="editor-field">Capacité satisfaite<select name="capability">'+selectOptions(model.capabilities,selectedRealization.capability)+'</select></label>'+
    '<label class="editor-field">Type d’adaptateur<select name="adapter">'+adapterIds.map(id=>'<option value="'+esc(id)+'" '+(selectedRealization.adapter===id?"selected":"")+'>'+esc(id)+(registeredAdapterIds.includes(id)?" · installé":" · catalogue")+'</option>').join("")+'</select></label>'+
    '<label class="editor-field">Protocole<select name="protocol">'+protocols.map(id=>'<option value="'+esc(id)+'" '+(selectedRealization.protocol===id?"selected":"")+'>'+esc(id)+'</option>').join("")+'</select></label>'+
    '<label class="editor-field">Niveau d’assurance<select name="assurance">'+["unknown","declared","prototype","tested","verified"].map(id=>'<option value="'+id+'" '+(selectedRealization.assurance.status===id?"selected":"")+'>'+id+'</option>').join("")+'</select></label>'+
     '<label class="editor-field">Ressource de connexion<select name="resourceRef"><option value="">Aucune ressource</option>'+selectOptions(model.resources,selectedRealization.config?.resourceRef)+'</select></label>'+
    field("Effets déclarés (un par ligne)","effects",(selectedRealization.effects||[]).join("\n"),{full:true,multiline:true})+
    field("Configuration JSON sans secret","config",JSON.stringify(realizationConfig,null,2),{full:true,multiline:true,help:"Les secrets et identifiants d’accès ne doivent jamais être inscrits dans le DSL."})+
    '</div><p class="editor-help">Le contrat d’implémentation est dérivé des ports de la capacité choisie. Une réalisation ne peut pas redéfinir seule ces ports.</p><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-realization">Enregistrer la réalisation</button></div></form>':'<div class="empty-note">Aucune réalisation déclarée.</div>';
  let resourceOrigin="",resourceOriginAllowed=false;
  try{resourceOrigin=new URL(selectedResource?.config?.baseUrl||"").origin;resourceOriginAllowed=allowedRuntimeOrigins().includes(resourceOrigin);}catch{}
  const secretStatus=(Object.entries(selectedResource?.secretRefs||{}).map(([name,ref])=>'<li>'+esc(name)+' · '+(sessionSecrets.has(ref)?'<span class="status-tag validated">CONFIGURÉ POUR CETTE SESSION</span>':'<span class="status-tag">NON CONFIGURÉ</span>')+'</li>').join(""))||'<li>Aucune référence de secret.</li>';
  const resourceEditor=selectedResource?'<form id="resource-form" class="editor-card"><div class="editor-form-grid">'+
    field("Identifiant stable","id",selectedResource.id,{required:true})+
    field("Nom de la ressource","label",selectedResource.label||"",{required:true})+
    field("Type de ressource","type",selectedResource.type,{required:true,help:"Exemples : sql.postgresql, http.origin, ai.openai."})+
    field("Configuration JSON non secrète","config",JSON.stringify(selectedResource.config||{},null,2),{full:true,multiline:true})+
    field("Références de secrets JSON","secretRefs",JSON.stringify(selectedResource.secretRefs||{},null,2),{full:true,multiline:true,help:"Exemple : {\"password\":\"vault://consultant/db-password\"}. Saisissez une référence, jamais la valeur du secret."})+
    '</div><div class="resource-runtime-policy"><p>Origine HTTP : '+esc(resourceOrigin||"baseUrl non défini")+' · '+(resourceOriginAllowed?"autorisée sur cet appareil":"non autorisée")+'</p><button class="secondary-button" type="button" data-action="allow-resource-origin" data-id="'+esc(selectedResource.id)+'">Autoriser cette origine HTTPS</button><h4>Secrets de session</h4><ul>'+secretStatus+'</ul><button class="secondary-button" type="button" data-action="manage-resource-secrets" data-id="'+esc(selectedResource.id)+'">Configurer les secrets pour cette session</button><button class="text-button" type="button" data-action="clear-session-secrets">Effacer les secrets de session</button></div><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-resource">Enregistrer la ressource</button><button class="danger-button" type="button" data-action="remove-resource" data-id="'+esc(selectedResource.id)+'">Supprimer</button></div></form>':'<div class="empty-note">Aucune ressource de connexion. Ajoutez-en une pour déclarer une connexion réutilisable.</div>';
  const nodes = model.composition.nodes.map(node => {
    const current = model.realizations.find(item => item.id === node.realization);
    const cap = model.capabilities.find(item => item.id === current?.capability);
    const alternatives = model.realizations.filter(item => item.capability === current?.capability);
    const selected = current?.id || "";
    const available = current && (registeredAdapterIds.includes(current.adapter) || current.adapter === "http.json");
    return '<article class="node-card"><div class="node-card-head"><div><strong>' + esc(node.id) + '</strong><small>' + esc(cap?.label || "Capacité inconnue") + '</small></div><span class="status-tag ' + (available ? "validated" : "rejected") + '">' + (available ? (current.adapter === "http.json" ? "ADAPTATEUR HTTP" : "ADAPTATEUR LOCAL") : "NON CONNECTÉ") + '</span></div>' +
      '<select data-node-realization="' + esc(node.id) + '">' + selectOptions(alternatives, selected) + '</select>' +
      '<div class="node-meta"><span>' + esc(current?.adapter || "adapter inconnu") + '</span><span>' + esc(current?.protocol || "protocole inconnu") + '</span><span>' + esc(current?.assurance?.status || "unknown") + '</span></div></article>';
  }).join("");
  const connections = model.composition.connections.map(connection => '<div class="connection-item"><b>' + esc(connection.from.node) + '.' + esc(connection.from.port) + '</b><span>→</span><b>' + esc(connection.to.node) + '.' + esc(connection.to.port) + '</b></div>').join("");
  const nodeOptions = model.composition.nodes.map(node => '<option value="' + esc(node.id) + '">' + esc(node.id) + '</option>').join("");
  const firstNode = model.composition.nodes[0]?.id || "";
  const portOptions = (nodeId,direction) => {
    const node=model.composition.nodes.find(item=>item.id===nodeId);
    const selected=model.realizations.find(item=>item.id===node?.realization);
    return (selected?.contract?.[direction]||[]).map(port=>'<option value="' + esc(port.id) + '">' + esc(port.id) + ' · ' + esc(port.mediaType) + ' · ' + esc(port.flow) + '</option>').join("");
  };
  return intro("04 · COMPOSITION HÉTÉROGÈNE", "Brancher les moteurs et composants", "Vous définissez les capacités et leurs contrats, puis les réalisations techniques qui les satisfont. Les nœuds de la composition sélectionnent une réalisation ; les connexions relient leurs ports.") +
    '<div class="editor-card"><div class="editor-card-head"><h3>Ressources et connexions</h3><div class="editor-toolbar"><label>Ressource '+resourceSelect+'</label><button class="add-inline" type="button" data-action="add-resource">＋ Ressource</button></div></div>'+resourceEditor+'</div>'+
    '<div class="editor-card"><div class="editor-card-head"><h3>Catalogue des capacités</h3><div class="editor-toolbar"><label>Capacité '+capabilitySelect+'</label><button class="add-inline" type="button" data-action="add-capability">＋ Capacité</button></div></div>'+capabilityEditor+'</div>'+
    '<div class="editor-card"><div class="editor-card-head"><h3>Catalogue des réalisations</h3><div class="editor-toolbar"><label>Réalisation '+realizationSelect+'</label><button class="add-inline" type="button" data-action="add-realization">＋ Réalisation</button></div></div>'+realizationEditor+'</div>'+
    '<div class="editor-card"><div class="editor-card-head"><h3>Composants sélectionnés</h3><span class="status-tag validated">'+model.composition.nodes.length+' composants</span></div><div class="editor-list">'+nodes+'</div></div>'+
    '<div class="editor-card"><h3>Ajouter un composant à la composition</h3><form id="node-form" class="editor-form-grid"><label class="editor-field">Identifiant<input name="id" value="node-'+(model.composition.nodes.length+1)+'" required></label><label class="editor-field">Réalisation<select name="realization">'+selectOptions(model.realizations,selectedRealization?.id)+'</select></label><div class="editor-actions full"><button class="primary-button" type="submit" data-action="add-node">Ajouter le composant</button></div></form></div>'+
    '<div class="editor-card"><h3>Connexions et contrats</h3><div class="connection-list">'+connections+'</div><form id="connection-form" class="editor-form-grid" style="margin-top:15px">'+
    '<label class="editor-field">Depuis le composant<select name="fromNode" data-from-node>'+nodeOptions+'</select></label><label class="editor-field">Port de sortie<select name="fromPort" data-from-port>'+portOptions(firstNode,"outputs")+'</select></label>'+
    '<label class="editor-field">Vers le composant<select name="toNode" data-to-node>'+nodeOptions+'</select></label><label class="editor-field">Port d’entrée<select name="toPort" data-to-port>'+portOptions(firstNode,"inputs")+'</select></label>'+
    '<div class="editor-actions full"><button class="primary-button" type="submit" data-action="add-connection">Ajouter la connexion</button></div></form><p class="editor-help">Les types de données, modes de flux, ports et contrats d’implémentation sont validés séparément. Une connexion incompatible ou cyclique est refusée.</p></div>';
}

function renderExperience() {
  const selected = view();
  const viewSelect = '<select class="editor-select" data-select-view>' + selectOptions(model.interfaces, selected?.id) + '</select>';
  const components = (selected?.components || []).map(component =>
    '<div class="editor-row component-row"><div><input data-component-label="' + esc(component.id) + '" value="' + esc(component.label || component.id) + '"><small>' + esc(component.id) + '</small></div>' +
    '<select data-component-type="' + esc(component.id) + '">' + ["form","list","status","document-preview","metric","text"].map(type => '<option value="' + type + '" ' + (component.type === type ? "selected" : "") + '>' + type + '</option>').join("") + '</select>' +
    '<select data-component-capability="' + esc(component.id) + '"><option value="">Sans capacité</option>' + selectOptions(model.capabilities, component.capability) + '</select>' +
    '<button class="remove-button" type="button" data-action="remove-component" data-id="' + esc(component.id) + '">×</button></div>'
  ).join("");
  return intro("05 · EXPÉRIENCE DE TRAVAIL", "Composer votre espace de travail", "Les vues exposent les objets et les actions utiles à votre pratique. Elles restent séparées du moteur qui exécute les capacités.") +
    '<div class="editor-toolbar"><label>Vue ' + viewSelect + '</label><button class="add-inline" type="button" data-action="add-view">＋ Vue</button></div>' +
    (selected ? '<form id="view-form" class="editor-card"><div class="editor-form-grid">' + field("Nom de la vue","label",selected.label,{full:true,required:true}) + '</div><div class="editor-card-head" style="margin-top:18px"><h3>Composants de la vue</h3><button class="add-inline" type="button" data-action="add-component">＋ Composant</button></div><div class="editor-list">' + (components || '<div class="empty-note">Cette vue ne contient pas encore de composant.</div>') + '</div><div class="editor-actions"><button class="primary-button" type="submit" data-action="save-view">Enregistrer la vue</button></div></form>' : '<div class="empty-note">Créez une vue pour commencer.</div>');
}

function renderCaseField(property) {
  if(property.generated||property.id==="id")return "";
  const label=esc(property.label||property.id),name=esc(property.id),required=property.required?" required":"";
  const values=property.values||property.enum||[];
  if(property.type==="enum"&&values.length){
    const defaultValue=property.default??values[0];
    return '<label class="editor-field">'+label+'<select name="'+name+'"'+required+'>'+values.map(value=>'<option value="'+esc(value)+'" '+(String(value)===String(defaultValue)?"selected":"")+'>'+esc(value)+'</option>').join("")+'</select></label>';
  }
  if(property.type==="boolean")return '<label class="editor-field">'+label+'<span><input type="checkbox" name="'+name+'" '+(property.default?"checked":"")+'></span></label>';
  if(property.type==="text")return '<label class="editor-field full">'+label+'<textarea name="'+name+'"'+required+'></textarea></label>';
  const type=({number:"number",date:"date",datetime:"datetime-local",email:"email",url:"url"})[property.type]||"text";
  return '<label class="editor-field">'+label+'<input type="'+type+'" name="'+name+'" '+(property.default!==undefined?'value="'+esc(property.default)+'"':"")+required+'></label>';
}
function renderCases() {
  const pending = model.data.pendingCase;
  const cases = model.data.records.cases || [];
  const reports = model.data.records.reports || [];
  const primary=primaryEntity();
  const entitySelector='<label class="editor-field">Objet métier principal<select data-select-case-entity>'+selectOptions(model.domain.entities,primary?.id)+'</select></label>';
  const formFields=(primary?.properties||[]).map(renderCaseField).join("");
  const nameProperty=primary?.properties.find(property=>property.id==="client-name")||primary?.properties.find(property=>!property.generated&&property.type!=="boolean")||{id:"id"};
  const statusProperty=primary?.properties.find(property=>property.id==="status");
  const pendingState=model.data.pendingProcessState;
  const branchChoices=pendingState?.pendingBranch?.choices||[];
  const pendingPanel = pending ? (branchChoices.length
    ? '<div class="case-pending"><h3>Choisir la suite du processus</h3><p class="editor-help">Plusieurs transitions sont possibles. Choisissez explicitement la prochaine étape.</p><label class="editor-field">Étape suivante<select data-pending-route><option value="">Choisir…</option>'+branchChoices.map(id=>'<option value="'+esc(id)+'">'+esc(model.practice.processes.find(p=>p.id===pendingState.processId)?.steps.find(s=>s.id===id)?.label||id)+'</option>').join("")+'</select></label><div class="case-pending-actions"><button class="primary-button" type="button" data-action="continue-case-branch">Continuer</button></div></div>'
    : pendingState?.currentStepId && !model.data.pendingDraft
      ? '<div class="case-pending"><h3>Intervention requise</h3><p class="editor-help">Étape : '+esc(model.practice.processes.find(p=>p.id===pendingState.processId)?.steps.find(s=>s.id===pendingState.currentStepId)?.label||pendingState.currentStepId)+' · Une action humaine est attendue.</p><div class="case-pending-actions"><button class="primary-button" type="button" data-action="complete-human-step">Confirmer l’étape</button></div></div>'
      : '<div class="case-pending"><h3>Validation du consultant requise</h3><p class="editor-help">Relisez le brouillon avant de décider. Le rapport ne sera produit qu’après votre approbation explicite.</p><pre>' + esc(model.data.pendingDraft || "") + '</pre><div class="case-pending-actions"><button class="danger-button" type="button" data-action="reject-case">Refuser</button><button class="primary-button" type="button" data-action="approve-case">Valider et poursuivre</button></div></div>') : "";
  const history = cases.length ? '<table class="case-history"><thead><tr><th>' + esc(nameProperty.label||"Dossier") + '</th><th>Statut</th><th>Rapport</th></tr></thead><tbody>' + cases.slice().reverse().map(record => {
    const report = reports.find(item => item.caseId === record.id);
    const status=record[statusProperty?.id||"status"]||record.status||"—";
    const statusClass = ["validé","valide","livre","approved"].includes(status) ? "validated" : ["refusé","refuse","rejected"].includes(status) ? "rejected" : "";
    return '<tr><td>' + esc(record[nameProperty.id]||record.id) + '</td><td><span class="status-tag ' + statusClass + '">' + esc(status) + '</span></td><td>' + (report ? '<button type="button" data-action="open-report" data-id="' + esc(report.id) + '">Consulter</button>' : "—") + '</td></tr>';
  }).join("") + '</tbody></table>' : '<div class="empty-note">Aucun dossier pour le moment. Créez un premier cas pour tester votre offre.</div>';
  const report = reports.find(item => item.id === selectedReportId);
  return intro("06 · DÉLIVRER VOTRE OFFRE", "Travailler sur un dossier", "Le formulaire est généré à partir de l’objet métier choisi. MACLE exécute le processus étape par étape, conserve son état et s’interrompt aux décisions humaines ou aux embranchements.") +
    pendingPanel +
    '<form id="case-form" class="editor-card case-form"><h3>Nouveau dossier</h3>'+entitySelector+
    '<div class="editor-form-grid">'+(formFields||'<div class="empty-note">Ajoutez des propriétés à cet objet métier avant de créer un dossier.</div>')+'</div>'+
    '<div class="editor-actions"><button class="primary-button" type="submit" data-action="run-case" '+(pending?"disabled":"") +'>Lancer le diagnostic</button></div></form>' +
    '<div class="editor-card"><h3>Historique des dossiers</h3>' + history + '</div>' +
    (report ? '<div class="editor-card"><div class="editor-card-head"><h3>Rapport produit</h3><button type="button" class="quiet-button" data-action="close-report">Fermer</button></div><pre class="report-preview">' + esc(report.content) + '</pre><div class="editor-actions"><button type="button" class="add-inline" data-action="download-report" data-id="' + esc(report.id) + '">Exporter le rapport</button></div></div>' : "");
}

function renderEditor() {
  const renderers = {offer:renderOffer,domain:renderDomain,practice:renderPractice,architecture:renderArchitecture,experience:renderExperience,cases:renderCases};
  $("#editor").innerHTML = (renderers[section] || renderOffer)();
  $("#canvas-title").textContent = sectionTitles[section];
  $("#section-note").textContent = sectionNotes[section];
  document.querySelectorAll("[data-section]").forEach(button => button.classList.toggle("active", button.dataset.section === section));
  $("#editor-state").textContent = "Édition locale";
  renderInspector();
}
function renderInspector() {
  if (!model) return;
  const errors = diagnostics();
  const selected = section === "architecture" ? model.composition.nodes.length + " composants branchés" : section === "cases" ? (model.data.records.cases || []).length + " dossiers conservés" : sectionTitles[section];
  $("#inspector").innerHTML = '<div class="inspector-block"><b>Élément courant</b><p>' + esc(selected) + '</p></div>' +
    '<div class="inspector-block"><b>Source de vérité</b><p>DSL MACLE 0.1.0 · JSON versionné · stockage local dans ce navigateur.</p></div>' +
    '<div class="inspector-block"><b>Assurance</b><p>La validation structurelle contrôle les références et contrats déclarés. Elle ne prouve pas la qualité métier ni le comportement des services externes.</p></div>' +
    (runtimeMessage ? '<div class="inspector-block"><b>Dernier événement</b><p>' + esc(runtimeMessage) + '</p></div>' : "");
  $("#validation").innerHTML = errors.length
    ? '<div class="validation-bad">⚠ ' + errors.length + ' problème(s) de cohérence</div><ul>' + errors.map(error => '<li>' + esc(error) + '</li>').join("") + '</ul>'
    : '<div class="validation-good">✓ DSL structurellement cohérent</div><small>Compatibilité comportementale et disponibilité des adaptateurs restent distinctes.</small>';
}

function render() {
  ensureData();
  $("#workspace-name").textContent = model.offer.title;
  $("#model-title").textContent = model.offer.title;
  renderEditor();
}

function parsePorts(value) {
  const lines=String(value||"").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const ports=lines.map((line,index)=>{
    const parts=line.split("|").map(part=>part.trim());
    if(parts.length!==3||!parts[0]||!parts[1]||!parts[2])throw new Error("Port invalide à la ligne "+(index+1)+". Format attendu : id | type MIME | flux.");
    if(!["single","stream","event"].includes(parts[2]))throw new Error("Flux invalide pour le port "+parts[0]+".");
    return {id:slug(parts[0]),mediaType:parts[1],flow:parts[2]};
  });
  if(new Set(ports.map(port=>port.id)).size!==ports.length)throw new Error("Les identifiants de ports doivent être uniques.");
  return ports;
}
function hasSecretKeys(value) {
  if(!value||typeof value!=="object")return false;
  return Object.entries(value).some(([key,child])=>key!=="authSecretKey"&&(/secret|token|password|credential|api.?key|private.?key/i.test(key)||hasSecretKeys(child)));
}


function allowResourceOrigin(id) {
  const item=model.resources.find(resource=>resource.id===id);if(!item)return;
  try {
    const url=new URL(item.config?.baseUrl||"");
    if(url.protocol!=="https:")throw new Error("Seules les origines HTTPS peuvent être autorisées.");
    const origins=allowedRuntimeOrigins();
    if(!origins.includes(url.origin)){
      if(!confirm("Autoriser MACLE à appeler "+url.origin+" depuis ce navigateur ? Les appels restent soumis au CORS du service."))return;
      origins.push(url.origin);localStorage.setItem(RUNTIME_POLICY_KEY,JSON.stringify(origins));
    }
    runtimeMessage="Origine autorisée sur cet appareil : "+url.origin;renderEditor();
  } catch(error){alert("Origine non autorisée : "+error.message);}
}
function openResourceSecrets(id) {
  const item=model.resources.find(resource=>resource.id===id);if(!item)return;
  const refs=Object.entries(item.secretRefs||{});
  if(!refs.length){alert("Déclarez d'abord des références dans le champ secretRefs de la ressource.");return;}
  document.getElementById("resource-secrets-dialog")?.remove();
  const dialog=document.createElement("dialog");dialog.id="resource-secrets-dialog";dialog.className="resource-secrets-dialog";
  dialog.innerHTML='<form class="resource-secrets-form"><h2>Secrets de session</h2><p>Les valeurs sont conservées uniquement en mémoire dans cet onglet. Elles ne sont jamais enregistrées dans le modèle ni dans localStorage.</p>'+
    refs.map(([name,ref])=>'<label>'+esc(name)+' <small>'+esc(ref)+'</small><input type="password" autocomplete="off" spellcheck="false" data-secret-ref="'+esc(ref)+'" placeholder="'+(sessionSecrets.has(ref)?"Déjà configuré · saisir pour remplacer":"Saisir le secret")+'"></label>').join("")+
    '<div class="editor-actions"><button type="button" data-secret-cancel>Annuler</button><button class="primary-button" type="submit">Enregistrer en mémoire</button></div></form>';
  document.body.appendChild(dialog);
  dialog.querySelector("form").addEventListener("submit",event=>{
    event.preventDefault();
    for(const input of dialog.querySelectorAll("[data-secret-ref]"))if(input.value)sessionSecrets.set(input.dataset.secretRef,input.value);
    dialog.close();dialog.remove();renderEditor();
  });
  dialog.querySelector("[data-secret-cancel]").addEventListener("click",()=>{dialog.close();dialog.remove();});
  dialog.addEventListener("cancel",()=>dialog.remove());
  dialog.showModal();
}
function clearSessionSecrets() {
  sessionSecrets.clear();runtimeMessage="Secrets de session effacés.";renderEditor();
}
function addResource() {
  let index=model.resources.length+1,id;
  do{id="resource-"+index;index++;}while(model.resources.some(item=>item.id===id));
  model.resources.push({id,type:"http.origin",label:"Nouvelle ressource",config:{},secretRefs:{}});
  selectedResourceId=id;save();render();
}
function submitResource(form) {
  const current=resource();if(!current)return;
  try {
    const data=new FormData(form),oldId=current.id,nextId=slug(data.get("id")||oldId);
    if(model.resources.some(item=>item!==current&&item.id===nextId))throw new Error("Cet identifiant de ressource existe déjà.");
    const config=JSON.parse(String(data.get("config")||"{}"));
    const secretRefs=JSON.parse(String(data.get("secretRefs")||"{}"));
    if(!config||typeof config!=="object"||Array.isArray(config))throw new Error("La configuration doit être un objet JSON.");
    if(!secretRefs||typeof secretRefs!=="object"||Array.isArray(secretRefs))throw new Error("Les références de secrets doivent être un objet JSON.");
    if(hasSecretKeys(config))throw new Error("Les valeurs secrètes doivent être remplacées par des références dans secretRefs.");
    for(const [name,ref] of Object.entries(secretRefs))if(typeof ref!=="string"||!ref.trim())throw new Error("Chaque référence de secret doit être une chaîne non vide.");
    current.id=nextId;current.type=String(data.get("type")||"").trim();current.label=String(data.get("label")||"").trim();current.config=config;current.secretRefs=secretRefs;
    if(oldId!==nextId)for(const item of model.realizations)if(item.config?.resourceRef===oldId)item.config.resourceRef=nextId;
    selectedResourceId=nextId;save();render();
  } catch(error){alert("Ressource non enregistrée : "+error.message);}
}
function removeResource(id) {
  model.resources=model.resources.filter(item=>item.id!==id);
  for(const item of model.realizations)if(item.config?.resourceRef===id)delete item.config.resourceRef;
  selectedResourceId=model.resources[0]?.id||"";save();render();
}
function addCapability() {
  const id="capability-"+(model.capabilities.length+1);
  const item={id,label:"Nouvelle capacité",category:"service",inputs:[{id:"input",mediaType:"application/json",flow:"single"}],outputs:[{id:"output",mediaType:"application/json",flow:"single"}]};
  model.capabilities.push(item);selectedCapabilityId=id;save();render();
}
function addRealization() {
  const cap=capability();if(!cap)return;
  const id="realization-"+(model.realizations.length+1);
  model.realizations.push({id,label:"Nouvelle réalisation",capability:cap.id,adapter:"data.local",protocol:"local.sync",effects:[],assurance:{status:"unknown",evidence:[]},contract:{inputs:structuredClone(cap.inputs||[]),outputs:structuredClone(cap.outputs||[])},config:{}});
  selectedRealizationId=id;save();render();
}
function submitCapability(form) {
  const current=capability();if(!current)return;
  try {
    const data=new FormData(form),oldId=current.id,nextId=slug(data.get("id")||oldId);
    if(model.capabilities.some(item=>item!==current&&item.id===nextId))throw new Error("Cet identifiant de capacité existe déjà.");
    const inputs=parsePorts(data.get("inputs")),outputs=parsePorts(data.get("outputs"));
    current.id=nextId;current.label=String(data.get("label")||"").trim();current.category=String(data.get("category")||"service").trim();
    current.inputs=inputs;current.outputs=outputs;
    for(const item of model.realizations)if(item.capability===oldId){item.capability=nextId;item.contract={inputs:structuredClone(inputs),outputs:structuredClone(outputs)};}
    for(const item of model.interfaces)for(const component of item.components||[])if(component.capability===oldId)component.capability=nextId;
    selectedCapabilityId=nextId;save();render();
  } catch(error){alert("Capacité non enregistrée : "+error.message);}
}
function submitRealization(form) {
  const current=realization();if(!current)return;
  try {
    const data=new FormData(form),oldId=current.id,nextId=slug(data.get("id")||oldId),capId=String(data.get("capability")||"");
    const cap=model.capabilities.find(item=>item.id===capId);
    if(!cap)throw new Error("Choisissez une capacité existante.");
    if(model.realizations.some(item=>item!==current&&item.id===nextId))throw new Error("Cet identifiant de réalisation existe déjà.");
    const config=JSON.parse(String(data.get("config")||"{}"));
    if(!config||typeof config!=="object"||Array.isArray(config))throw new Error("La configuration doit être un objet JSON.");
    if(hasSecretKeys(config))throw new Error("Les secrets doivent rester hors du DSL.");
    const resourceRef=String(data.get("resourceRef")||"");
    if(resourceRef&&!model.resources.some(item=>item.id===resourceRef))throw new Error("Choisissez une ressource existante.");
    if(resourceRef)config.resourceRef=resourceRef;else delete config.resourceRef;
    current.id=nextId;current.label=String(data.get("label")||"").trim();current.capability=capId;
    current.adapter=String(data.get("adapter")||"");current.protocol=String(data.get("protocol")||"");
    current.effects=String(data.get("effects")||"").split("\n").map(value=>value.trim()).filter(Boolean);
    current.assurance={status:String(data.get("assurance")||"unknown"),evidence:current.assurance?.evidence||[]};
    current.contract={inputs:structuredClone(cap.inputs||[]),outputs:structuredClone(cap.outputs||[])};
    current.config=config;
    for(const node of model.composition.nodes)if(node.realization===oldId)node.realization=nextId;
    selectedRealizationId=nextId;save();render();
  } catch(error){alert("Réalisation non enregistrée : "+error.message);}
}
function addEntity() {
  const id = "entity-" + (model.domain.entities.length + 1);
  model.domain.entities.push({id,label:"Nouvel objet",properties:[]});
  selectedEntityId = id; save(); render();
}
function addProperty() {
  const current = entity(); if (!current) return;
  const id = "property-" + (current.properties.length + 1);
  current.properties.push({id,label:"Nouvelle propriété",type:"string",required:false});
  save(); render();
}
function addRelation() {
  const entities=model.domain.entities||[];
  if(!entities.length){runtimeMessage="Créez au moins un objet métier avant d'ajouter une relation.";render();return;}
  let index=(model.domain.relations||[]).length+1,id="relation-"+index;
  while(model.domain.relations.some(item=>item.id===id)){index++;id="relation-"+index;}
  model.domain.relations.push({id,from:entities[0].id,to:(entities[1]||entities[0]).id,label:"Nouvelle relation"});
  save();render();
}
function removeRelation(id) {
  model.domain.relations=model.domain.relations.filter(item=>item.id!==id);
  save();render();
}
function addProcess() {
  const id = "process-" + (model.practice.processes.length + 1);
  model.practice.processes.push({id,label:"Nouvelle méthode",steps:[]});
  selectedProcessId = id; save(); render();
}
function addStep() {
  const current = process(); if (!current) return;
  const id = "step-" + (current.steps.length + 1);
  const previous = current.steps[current.steps.length - 1];
  if (previous) {
    if(Array.isArray(previous.transitions))previous.transitions.push({to:id});
    else previous.next = [...(previous.next || []), id];
  }
  current.steps.push({id,kind:"service",label:"Nouvelle étape",actor:"Consultant",uses:[],next:[]});
  save(); render();
}
function addTransition(stepId) {
  const step=process().steps.find(item=>item.id===stepId);if(!step)return;
  if(!Array.isArray(step.transitions)){step.transitions=(step.next||[]).map(to=>({to}));delete step.next;}
  const destinations=new Set(step.transitions.map(item=>item.to));
  const target=process().steps.find(item=>item.id!==step.id&&!destinations.has(item.id));
  if(!target){runtimeMessage="Aucune autre étape disponible comme destination.";render();return;}
  step.transitions.push({to:target.id,when:{path:"outputs.rules.result.complete",op:"eq",value:true}});
  processRoute={};save();renderEditor();
}
function removeTransition(stepId,index) {
  const step=process().steps.find(item=>item.id===stepId);if(!step)return;
  step.transitions.splice(Number(index),1);processRoute={};save();renderEditor();
}
function addView() {
  const id = "view-" + (model.interfaces.length + 1);
  model.interfaces.push({id,label:"Nouvelle vue",components:[]});
  selectedViewId = id; save(); render();
}
function addComponent() {
  const current = view(); if (!current) return;
  const id = "component-" + (current.components.length + 1);
  current.components.push({id,type:"form",label:"Nouveau composant",capability:model.capabilities[0]?.id || ""});
  save(); render();
}
function submitNode(form) {
  const data=new FormData(form),id=slug(data.get("id")),realization=String(data.get("realization")||"");
  if(model.composition.nodes.some(node=>node.id===id)){alert("Cet identifiant de composant existe déjà.");return;}
  if(!model.realizations.some(item=>item.id===realization)){alert("Choisissez une réalisation connue.");return;}
  model.composition.nodes.push({id,realization});save();render();
}
function submitConnection(form) {
  const data=new FormData(form),connection={id:"connection-"+(model.composition.connections.length+1),from:{node:String(data.get("fromNode")),port:String(data.get("fromPort"))},to:{node:String(data.get("toNode")),port:String(data.get("toPort"))}};
  model.composition.connections.push(connection);
  const errors=diagnostics();
  try{topologicalOrder(model.composition.nodes,model.composition.connections);}catch(error){errors.push(error.message);}
  if(errors.length){model.composition.connections.pop();alert("Connexion refusée :\n"+errors.join("\n"));return;}
  save();render();
}
function refreshConnectionPorts(direction) {
  const nodeSelect=$('[data-'+direction+'-node]'),portSelect=$('[data-'+direction+'-port]');
  if(!nodeSelect||!portSelect)return;
  const node=model.composition.nodes.find(item=>item.id===nodeSelect.value);
  const realization=model.realizations.find(item=>item.id===node?.realization);
  const ports=realization?.contract?.[direction==="from"?"outputs":"inputs"]||[];
  portSelect.innerHTML=ports.map(port=>'<option value="'+esc(port.id)+'">'+esc(port.id)+' · '+esc(port.mediaType)+' · '+esc(port.flow)+'</option>').join("");
}
function submitOffer(form) {
  const data = new FormData(form);
  for (const key of ["title","audience","problem","promise","scope"]) model.offer[key] = String(data.get(key) || "").trim();
  model.offer.deliverables = String(data.get("deliverables") || "").split("\n").map(x => x.trim()).filter(Boolean);
  model.offer.boundaries = String(data.get("boundaries") || "").split("\n").map(x => x.trim()).filter(Boolean);
  save(); render();
}
function submitEntity(form) {
  const current = entity(); if (!current) return;
  const data = new FormData(form);
  current.label = String(data.get("label") || "").trim();
  const oldId = current.id;
  const nextId = String(data.get("id") || "").trim();
  if (nextId) current.id = slug(nextId);
  if (model.data.primaryEntityId === oldId) model.data.primaryEntityId = current.id;
  for (const relation of model.domain.relations) { if (relation.from === oldId) relation.from = current.id; if (relation.to === oldId) relation.to = current.id; }
  selectedEntityId = current.id;
  save(); render();
}
function submitProcess(form) {
  const current = process(); if (!current) return;
  const data = new FormData(form);
  current.label = String(data.get("label") || "").trim();
  current.purpose = String(data.get("purpose") || "").trim();
  save(); render();
}
function submitView(form) {
  const current = view(); if (!current) return;
  const data = new FormData(form);
  current.label = String(data.get("label") || "").trim();
  save(); render();
}
function compositionInput(record) {
  const node=model.composition.nodes.find(item=>model.realizations.find(realization=>realization.id===item.realization)?.adapter==="data.local");
  if(!node)throw new Error("Aucun composant de stockage local n’est branché dans la composition.");
  const selected=model.realizations.find(item=>item.id===node.realization);
  const inputPort=selected?.contract?.inputs?.[0]?.id;
  if(!inputPort)throw new Error("Le composant de stockage ne déclare aucun port d’entrée.");
  return {[node.id]:{[inputPort]:record}};
}
function collectCaseRecord(form) {
  const entity=primaryEntity();
  if(!entity)throw new Error("Aucun objet métier principal n’est défini.");
  const data=new FormData(form),record={id:"case-"+Date.now()};
  for(const property of entity.properties||[]){
    if(property.generated||property.id==="id")continue;
    const raw=data.get(property.id);
    if(property.type==="boolean"){record[property.id]=raw==="on";continue;}
    if(raw===null||String(raw).trim()===""){
      if(property.default!==undefined)record[property.id]=property.default;
      else if(property.type==="enum"&&(property.values||[]).length)record[property.id]=property.values[0];
      continue;
    }
    record[property.id]=property.type==="number"?Number(raw):String(raw).trim();
  }
  const statusProperty=entity.properties.find(property=>property.id==="status");
  if(statusProperty&&!record.status)record.status=record[statusProperty.id]||statusProperty.default||(statusProperty.values||[])[0]||"nouveau";
  return record;
}
function storePendingProcess(record,result,message) {
  model.data.pendingCase=record;
  model.data.pendingProcessState=result.state;
  model.data.pendingDraft=result.pending?.draft||"";
  runtimeMessage=message;
  save();render();
}
function rejectCompletedCase(record) {
  const statusProperty=primaryEntity()?.properties.find(property=>property.id==="status");
  const refusedStatus=(statusProperty?.values||[]).includes("refuse")?"refuse":(statusProperty?.values||[]).includes("refusé")?"refusé":"refusé";
  record.status=refusedStatus;if(statusProperty)record[statusProperty.id]=refusedStatus;
  model.data.records.cases.push(record);
  model.data.pendingCase=null;model.data.pendingProcessState=null;model.data.pendingDraft=null;
  runtimeMessage="Processus refusé. Aucun rapport n'a été produit.";
  save();render();
}
function finishCompletedCase(record,result) {
  const reportNode=model.composition.nodes.find(node=>model.realizations.find(realization=>realization.id===node.realization)?.adapter==="document.local");
  const reportRealization=model.realizations.find(realization=>realization.id===reportNode?.realization);
  const reportPort=reportRealization?.contract?.outputs?.[0]?.id||"report";
  const content=result.outputs?.[reportNode?.id]?.[reportPort]||result.outputs?.report?.report||"";
  if(!content){runtimeMessage="Processus terminé sans produire le rapport attendu. Le dossier reste en attente de vérification.";render();return;}
  const report={id:"report-"+record.id,caseId:record.id,content,createdAt:new Date().toISOString()};
  const statusProperty=primaryEntity()?.properties.find(property=>property.id==="status");
  const validStatus=(statusProperty?.values||[]).includes("valide")?"valide":(statusProperty?.values||[]).includes("validé")?"validé":"validé";
  record.status=validStatus;if(statusProperty)record[statusProperty.id]=validStatus;
  model.data.records.cases.push(record);model.data.records.reports.push(report);
  model.data.pendingCase=null;model.data.pendingProcessState=null;model.data.pendingDraft=null;selectedReportId=report.id;
  runtimeMessage="Processus terminé. Rapport produit après votre approbation explicite.";
  save();render();
}
function handleProcessResult(record,result) {
  if(result.status==="waiting-for-human")return storePendingProcess(record,result,"Brouillon prêt. Votre approbation est requise pour poursuivre le processus.");
  if(result.status==="waiting-for-human-step")return storePendingProcess(record,result,"Une intervention humaine est requise pour poursuivre le processus.");
  if(result.status==="branch-required")return storePendingProcess(record,result,"Le processus attend votre choix explicite entre plusieurs suites.");
  if(result.status==="completed")return finishCompletedCase(record,result);
  if(result.status==="rejected")return rejectCompletedCase(record);
  runtimeMessage="Exécution du processus impossible : "+(result.error?.code||result.diagnostics?.join("; ")||result.status);
  render();
}
async function submitCase(form) {
  if(model.data.pendingCase){runtimeMessage="Un processus est déjà en attente. Terminez-le avant de créer un autre dossier.";render();return;}
  try {
    const record=collectCaseRecord(form);
    const processId=model.practice.processes[0]?.id;
    if(!processId)throw new Error("Aucun processus métier n’est défini.");
    const result=await runMacleProcessAsync(model,{processId,input:compositionInput(record),adapterRegistry:createStudioRuntimeRegistry()});
    handleProcessResult(record,result);
  } catch(error){runtimeMessage="Dossier non exécuté : "+error.message;render();}
}
async function approveCase() {
  const record=model.data.pendingCase,state=model.data.pendingProcessState;if(!record||!state)return;
  try{handleProcessResult(record,await runMacleProcessAsync(model,{state,approval:true,adapterRegistry:createStudioRuntimeRegistry()}));}
  catch(error){runtimeMessage="Échec de l'exécution : "+error.message;render();}
}
async function rejectCase() {
  const record=model.data.pendingCase,state=model.data.pendingProcessState;if(!record||!state)return;
  try{handleProcessResult(record,await runMacleProcessAsync(model,{state,approval:false,adapterRegistry:createStudioRuntimeRegistry()}));}
  catch(error){runtimeMessage="Échec du refus : "+error.message;render();}
}
async function continueCaseBranch() {
  const record=model.data.pendingCase,state=model.data.pendingProcessState;
  const routeChoice=$("[data-pending-route]")?.value;
  if(!record||!state||!routeChoice){runtimeMessage="Choisissez une étape suivante.";render();return;}
  handleProcessResult(record,await runMacleProcessAsync(model,{state,routeChoice,adapterRegistry:createStudioRuntimeRegistry()}));
}
async function completeHumanCaseStep() {
  const record=model.data.pendingCase,state=model.data.pendingProcessState;if(!record||!state)return;
  handleProcessResult(record,await runMacleProcessAsync(model,{state,completeHumanStep:true,adapterRegistry:createStudioRuntimeRegistry()}));
}
function exportModel() {
  const errors = diagnostics(); if (errors.length) { alert(errors.join("\n")); return; }
  const blob = new Blob([JSON.stringify(model,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob), anchor = document.createElement("a");
  anchor.href = url; anchor.download = slug(model.workspace.id || model.offer.id) + ".macle.json"; anchor.click(); URL.revokeObjectURL(url);
}
function downloadReport(reportId) {
  const report = model.data.records.reports.find(item => item.id === reportId); if (!report) return;
  const blob = new Blob([report.content],{type:"text/markdown"});
  const url = URL.createObjectURL(blob), anchor = document.createElement("a");
  anchor.href = url; anchor.download = report.id + ".md"; anchor.click(); URL.revokeObjectURL(url);
}

$("#sections").addEventListener("click",event=>{
  const button = event.target.closest("[data-section]"); if (!button) return;
  section = button.dataset.section; runtimeMessage = ""; renderEditor();
});
$("#editor").addEventListener("input",event=>{
  const target=event.target;
  if(target.matches("[data-entity-label]")){const current=entity();if(current){current.label=target.value;save();}}
  if(target.matches("[data-relation-label]")){const relation=model.domain.relations.find(item=>item.id===target.dataset.relationLabel);if(relation){relation.label=target.value;save();}}
  if(target.matches("[data-transition-path]")){const step=process().steps.find(item=>item.id===target.dataset.transitionPath);const transition=step?.transitions?.[Number(target.dataset.index)];if(transition?.when){transition.when.path=target.value;save();}}
  if(target.matches("[data-transition-value]")){const step=process().steps.find(item=>item.id===target.dataset.transitionValue);const transition=step?.transitions?.[Number(target.dataset.index)];const typeInput=$('[data-transition-value-type="'+target.dataset.transitionValue+'"][data-index="'+target.dataset.index+'"]');if(transition?.when&&typeInput){transition.when.value=parseTransitionValue(target.value,typeInput.value);save();}}
});
$("#editor").addEventListener("submit",event=>{
  event.preventDefault();
  if (event.target.id === "offer-form") submitOffer(event.target);
  else if (event.target.id === "entity-form") submitEntity(event.target);
  else if (event.target.id === "process-form") submitProcess(event.target);
  else if (event.target.id === "view-form") submitView(event.target);
  else if (event.target.id === "capability-form") submitCapability(event.target);
  else if (event.target.id === "realization-form") submitRealization(event.target);
  else if (event.target.id === "case-form") submitCase(event.target);
  else if (event.target.id === "node-form") submitNode(event.target);
  else if (event.target.id === "connection-form") submitConnection(event.target);
});
$("#editor").addEventListener("click",async event=>{
  const button = event.target.closest("[data-action]"); if (!button) return;
  const action = button.dataset.action, id = button.dataset.id;
  if (action === "save-offer") { event.preventDefault(); submitOffer(button.closest("form")); }
  else if (action === "save-entity") { event.preventDefault(); submitEntity(button.closest("form")); }
  else if (action === "save-process") { event.preventDefault(); submitProcess(button.closest("form")); }
  else if (action === "save-view") { event.preventDefault(); submitView(button.closest("form")); }
  else if (action === "save-capability") { event.preventDefault(); submitCapability(button.closest("form")); }
  else if (action === "save-realization") { event.preventDefault(); submitRealization(button.closest("form")); }
  else if (action === "save-resource") { event.preventDefault(); submitResource(button.closest("form")); }
  else if (action === "add-resource") addResource();
  else if (action === "remove-resource") removeResource(id);
  else if (action === "allow-resource-origin") allowResourceOrigin(id);
  else if (action === "manage-resource-secrets") openResourceSecrets(id);
  else if (action === "clear-session-secrets") clearSessionSecrets();
  else if (action === "add-capability") addCapability();
  else if (action === "add-realization") addRealization();
  else if (action === "run-case") { event.preventDefault(); await submitCase(button.closest("form")); }
  else if (action === "add-node") { event.preventDefault(); submitNode(button.closest("form")); }
  else if (action === "add-connection") { event.preventDefault(); submitConnection(button.closest("form")); }
  else if (action === "add-entity") addEntity();
  else if (action === "add-property") addProperty();
  else if (action === "add-relation") addRelation();
  else if (action === "remove-relation") removeRelation(id);
  else if (action === "remove-property") { const current=entity(); current.properties=current.properties.filter(item=>item.id!==id); save(); render(); }
  else if (action === "add-process") addProcess();
  else if (action === "add-step") addStep();
  else if (action === "add-transition") addTransition(id);
  else if (action === "remove-transition") removeTransition(id,button.dataset.index);
  else if (action === "remove-step") { const current=process(); current.steps=current.steps.filter(item=>item.id!==id); for(const step of current.steps){step.next=(step.next||[]).filter(next=>next!==id);step.transitions=(step.transitions||[]).filter(transition=>transition.to!==id);} save(); render(); }
  else if (action === "add-view") addView();
  else if (action === "add-component") addComponent();
  else if (action === "remove-component") { const current=view(); current.components=current.components.filter(item=>item.id!==id); save(); render(); }
  else if (action === "approve-case") await approveCase();
  else if (action === "reject-case") await rejectCase();
  else if (action === "continue-case-branch") await continueCaseBranch();
  else if (action === "complete-human-step") await completeHumanCaseStep();
  else if (action === "open-report") { selectedReportId=id; renderEditor(); }
  else if (action === "close-report") { selectedReportId=""; renderEditor(); }
  else if (action === "download-report") downloadReport(id);
});
$("#editor").addEventListener("change",event=>{
  const target=event.target;
  if(target.matches("[data-select-entity]")){selectedEntityId=target.value;renderEditor();return;}
  if(target.matches("[data-relation-from]")){const relation=model.domain.relations.find(item=>item.id===target.dataset.relationFrom);if(relation){relation.from=target.value;save();}return;}
  if(target.matches("[data-relation-to]")){const relation=model.domain.relations.find(item=>item.id===target.dataset.relationTo);if(relation){relation.to=target.value;save();}return;}
  if(target.matches("[data-step-uses]")){const step=process().steps.find(item=>item.id===target.dataset.stepUses);if(step){step.uses=Array.from(target.selectedOptions).map(option=>option.value);save();}return;}
  if(target.matches("[data-step-next]")){const step=process().steps.find(item=>item.id===target.dataset.stepNext);if(step){step.next=Array.from(target.selectedOptions).map(option=>option.value);processRoute={};save();renderEditor();}return;}
  if(target.matches("[data-step-transition-mode]")){
    const step=process().steps.find(item=>item.id===target.dataset.stepTransitionMode);if(!step)return;
    if(target.value==="guarded"){step.transitions=(step.next||[]).map(to=>({to}));delete step.next;}
    else{step.next=(step.transitions||[]).map(transition=>transition.to);delete step.transitions;}
    processRoute={};save();renderEditor();return;
  }
  if(target.matches("[data-transition-to]")){const step=process().steps.find(item=>item.id===target.dataset.transitionTo);if(step?.transitions?.[Number(target.dataset.index)]){step.transitions[Number(target.dataset.index)].to=target.value;processRoute={};save();renderEditor();}return;}
  if(target.matches("[data-transition-kind]")){const step=process().steps.find(item=>item.id===target.dataset.transitionKind);const transition=step?.transitions?.[Number(target.dataset.index)];if(transition){if(target.value==="guarded")transition.when={path:"outputs.rules.result.complete",op:"eq",value:true};else delete transition.when;save();renderEditor();}return;}
  if(target.matches("[data-transition-path]")){const step=process().steps.find(item=>item.id===target.dataset.transitionPath);const transition=step?.transitions?.[Number(target.dataset.index)];if(transition?.when){transition.when.path=target.value;save();}return;}
  if(target.matches("[data-transition-op]")){const step=process().steps.find(item=>item.id===target.dataset.transitionOp);const transition=step?.transitions?.[Number(target.dataset.index)];if(transition?.when){transition.when.op=target.value;save();}return;}
  if(target.matches("[data-transition-value-type]")){const step=process().steps.find(item=>item.id===target.dataset.transitionValueType);const transition=step?.transitions?.[Number(target.dataset.index)];const valueInput=$('[data-transition-value="'+target.dataset.transitionValueType+'"][data-index="'+target.dataset.index+'"]');if(transition?.when&&valueInput){transition.when.value=parseTransitionValue(valueInput.value,target.value);save();}return;}
  if(target.matches("[data-transition-value]")){const step=process().steps.find(item=>item.id===target.dataset.transitionValue);const transition=step?.transitions?.[Number(target.dataset.index)];const typeInput=$('[data-transition-value-type="'+target.dataset.transitionValue+'"][data-index="'+target.dataset.index+'"]');if(transition?.when&&typeInput){transition.when.value=parseTransitionValue(target.value,typeInput.value);save();}return;}
  if(target.matches("[data-process-route]")){processRoute[target.dataset.processRoute]=target.value;renderEditor();return;}
  if(target.matches("[data-property-label]")){const p=entity().properties.find(x=>x.id===target.dataset.propertyLabel);if(p)p.label=target.value;save();renderEditor();return;}
  if(target.matches("[data-property-required]")){const p=entity().properties.find(x=>x.id===target.dataset.propertyRequired);if(p)p.required=target.checked;save();renderEditor();return;}
  if(target.matches("[data-step-label]")){const s=process().steps.find(x=>x.id===target.dataset.stepLabel);if(s)s.label=target.value;save();renderEditor();return;}
  if(target.matches("[data-step-actor]")){const s=process().steps.find(x=>x.id===target.dataset.stepActor);if(s)s.actor=target.value;save();renderEditor();return;}
  if(target.matches("[data-component-label]")){const comp=view().components.find(x=>x.id===target.dataset.componentLabel);if(comp)comp.label=target.value;save();renderEditor();return;}
  if(target.matches("[data-component-capability]")){const comp=view().components.find(x=>x.id===target.dataset.componentCapability);if(comp)comp.capability=target.value;save();renderEditor();return;}
  if(target.matches("[data-from-node]")){refreshConnectionPorts("from");return;}
  if(target.matches("[data-to-node]")){refreshConnectionPorts("to");return;}
  if(target.matches("[data-select-process]")){selectedProcessId=target.value;processRoute={};renderEditor();return;}
  if(target.matches("[data-select-view]")){selectedViewId=target.value;renderEditor();return;}
  if(target.matches("[data-select-capability]")){selectedCapabilityId=target.value;renderEditor();return;}
  if(target.matches("[data-select-realization]")){selectedRealizationId=target.value;renderEditor();return;}
  if(target.matches("[data-select-resource]")){selectedResourceId=target.value;renderEditor();return;}
  if(target.matches("[data-select-case-entity]")){model.data.primaryEntityId=target.value;save();renderEditor();return;}
  if(target.matches("[data-property-type]")){const p=entity().properties.find(x=>x.id===target.dataset.propertyType);if(p)p.type=target.value;save();renderEditor();return;}
  if(target.matches("[data-step-kind]")){const s=process().steps.find(x=>x.id===target.dataset.stepKind);if(s)s.kind=target.value;save();renderEditor();return;}
  if(target.matches("[data-node-realization]")){const n=model.composition.nodes.find(x=>x.id===target.dataset.nodeRealization);if(n)n.realization=target.value;save();renderEditor();return;}
  if(target.matches("[data-component-type]")){const c=view().components.find(x=>x.id===target.dataset.componentType);if(c)c.type=target.value;save();renderEditor();return;}
});
$("#export-button").addEventListener("click",exportModel);
$("#import-button").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async event=>{
  const file=event.target.files?.[0]; if(!file)return;
  try {
    const imported=JSON.parse(await file.text()),errors=validateMacleDsl(imported);
    if(errors.length)throw new Error(errors.join("\n"));
    model=imported;ensureData();selectedEntityId=model.domain.entities[0]?.id||"";selectedProcessId=model.practice.processes[0]?.id||"";selectedViewId=model.interfaces[0]?.id||"";selectedCapabilityId=model.capabilities[0]?.id||"";selectedRealizationId=model.realizations[0]?.id||"";selectedReportId="";
    save();render();
  } catch(error) { alert("Import impossible : "+error.message); }
  event.target.value="";
});
$("#reset-button").addEventListener("click",async()=>{
  if(!confirm("Recharger l'exemple initial ? Les données locales de cette offre seront remplacées."))return;
  const response=await fetch("../../dsl/examples/consultant-diagnostic.macle.json");
  if(!response.ok){alert("Exemple indisponible.");return;}
  model=await response.json();ensureData();selectedEntityId=model.domain.entities[0]?.id||"";selectedProcessId=model.practice.processes[0]?.id||"";selectedViewId=model.interfaces[0]?.id||"";selectedCapabilityId=model.capabilities[0]?.id||"";selectedRealizationId=model.realizations[0]?.id||"";selectedReportId="";runtimeMessage="Exemple initial rechargé.";
  save();render();
});
const THEME_STORAGE_KEY="macle-studio-theme";
const themeToggle=$("#theme-toggle");
function applyTheme(theme) {
  const dark=theme==="dark";
  document.documentElement.dataset.theme=dark?"dark":"light";
  document.documentElement.style.colorScheme=dark?"dark":"light";
  themeToggle.textContent=dark?"☀":"☾";
  themeToggle.setAttribute("aria-label",dark?"Mode clair":"Mode sombre");
  themeToggle.setAttribute("aria-pressed",String(dark));
  themeToggle.title=dark?"Activer le mode clair":"Activer le mode sombre";
  const meta=document.querySelector('meta[name="theme-color"]'); if(meta)meta.content=dark?"#263244":"#ffffff";
}
function preferredTheme() {
  let saved=null; try{saved=localStorage.getItem(THEME_STORAGE_KEY);}catch{}
  const dark=saved==="dark"||(!saved&&window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  applyTheme(dark?"dark":"light");
}
preferredTheme();
themeToggle.addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  try{localStorage.setItem(THEME_STORAGE_KEY,next);}catch{}
  applyTheme(next);
});
window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{
  if(!localStorage.getItem(THEME_STORAGE_KEY))preferredTheme();
});

async function loadModel() {
  try {
    const saved=localStorage.getItem(STORAGE_KEY);
    if(saved) model=JSON.parse(saved);
    else {
      const response=await fetch("../../dsl/examples/consultant-diagnostic.macle.json");
      if(!response.ok)throw new Error("Exemple de DSL indisponible");
      model=await response.json();
    }
    ensureData();
    selectedEntityId=model.domain.entities[0]?.id||"";
    selectedProcessId=model.practice.processes[0]?.id||"";
    selectedViewId=model.interfaces[0]?.id||"";
    selectedCapabilityId=model.capabilities[0]?.id||"";
    selectedRealizationId=model.realizations[0]?.id||"";
    render();
    $("#save-status").textContent=localStorage.getItem(STORAGE_KEY)?"● Offre restaurée":"Exemple chargé";
  } catch(error) {
    $("#editor").innerHTML='<div class="empty-note">Impossible de charger le DSL : '+esc(error.message)+'</div>';
  }
}
loadModel();
if("serviceWorker" in navigator)navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"}).catch(()=>{});
