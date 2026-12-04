import {COMPONENT_TYPES,makeId,validateWorkbench} from "./model.mjs";
import {createRecord,validateRecordCollection} from "./data.mjs";

const $ = (selector) => document.querySelector(selector);
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sampleData = {
  "expertise-need": [
    {title:"Sécuriser une migration de données",organisation:"Atelier Nord",status:"À qualifier",urgency:"Élevée",date:"Aujourd'hui"},
    {title:"Accompagnement cybersécurité",organisation:"Coopérative des Rives",status:"En exploration",urgency:"Normale",date:"Hier"},
    {title:"Structurer une démarche qualité",organisation:"Maison Commune",status:"Nouvelle",urgency:"Normale",date:"2 déc."}
  ],
  "expertise-offer": [
    {title:"Architecture de données",organisation:"Numérique Solidaire",availability:"2 jours / semaine"},
    {title:"Audit de sécurité",organisation:"Collectif Sécu",availability:"Disponible en janvier"}
  ]
};
let model, mode="domain", selectedObject="", selectedProcess="", selectedStep="", selectedComponent="", selectedView="", activeRecord=null;

function currentView(){return model.interfaces.find(v=>v.id===selectedView)||model.interfaces[0];}
function currentObject(){return model.domain.objects.find(o=>o.id===selectedObject)||model.domain.objects[0];}
function currentProcess(){return model.processes.find(p=>p.id===selectedProcess)||model.processes[0];}
function currentStep(){const p=currentProcess();return p?.steps.find(s=>s.id===selectedStep)||p?.steps[0];}
function currentComponent(){return currentView()?.components.find(c=>c.id===selectedComponent)||currentView()?.components[0];}
function save(){
  if(!model.data)model.data={records:{}};if(!model.data.records)model.data.records={};
  localStorage.setItem("macle-workbench-model",JSON.stringify(model));
  $("#save-status").textContent="● Enregistré localement";
  $("#model-title").textContent=model.workspace.name;
  $("#workspace-name").textContent=model.workspace.name;
  validate();
}
function validate(){
  const errors=[...validateWorkbench(model),...validateRecordCollection(model)];
  $("#validation").innerHTML=errors.length
    ? '<div class="validation-bad">⚠ '+errors.length+' problème(s) de structure</div><ul>'+errors.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>"
    : '<div class="validation-good">✓ Structure cohérente</div><small>La cohérence structurelle ne prouve pas la pertinence métier ni l’ergonomie.</small>';
}
function setMode(next){mode=next;document.querySelectorAll(".mode").forEach(b=>{const active=b.dataset.mode===mode;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});render();}
function render(){
  $("#workspace-name").textContent=model.workspace.name;
  $("#model-title").textContent=model.workspace.name;
  renderTree();renderCanvas();renderInspector();validate();
}
function renderTree(){
  const tree=$("#tree");
  if(mode==="domain"){
    tree.innerHTML='<div class="tree-section"><span>OBJETS MÉTIER</span><button data-action="add-object" class="tree-add" aria-label="Ajouter un objet">＋</button></div>'+
      model.domain.objects.map(o=>'<button class="tree-item '+(o.id===selectedObject?"selected":"")+'" data-action="select-object" data-id="'+esc(o.id)+'"><span class="tree-glyph">◇</span><span>'+esc(o.label)+'</span><small>'+o.properties.length+'</small></button>').join("")+
      '<div class="tree-note">Les objets décrivent ce que le métier manipule, indépendamment des outils qui les présentent.</div>';
  } else if(mode==="process"){
    tree.innerHTML='<div class="tree-section"><span>PROCESSUS</span><button data-action="add-process" class="tree-add" aria-label="Ajouter un processus">＋</button></div>'+
      model.processes.map(p=>'<div class="tree-group"><button class="tree-item '+(p.id===selectedProcess?"selected":"")+'" data-action="select-process" data-id="'+esc(p.id)+'"><span class="tree-glyph">↝</span><span>'+esc(p.label)+'</span></button>'+
      (p.id===selectedProcess?'<div class="tree-children">'+p.steps.map(s=>'<button class="tree-child '+(s.id===selectedStep?"selected":"")+'" data-action="select-step" data-id="'+esc(s.id)+'"><span class="step-dot '+esc(s.kind)+'"></span>'+esc(s.label)+'</button>').join("")+'<button class="tree-child add-child" data-action="add-step">＋ Ajouter une étape</button></div>':"")+'</div>').join("")+
      '<div class="tree-note">Les processus relient les acteurs, les décisions et les transformations des objets métier.</div>';
  } else {
    tree.innerHTML='<div class="tree-section"><span>VUES MÉTIER</span><button data-action="add-view" class="tree-add" aria-label="Ajouter une vue">＋</button></div>'+
      model.interfaces.map(v=>'<div class="tree-group"><button class="tree-item '+(v.id===selectedView?"selected":"")+'" data-action="select-view" data-id="'+esc(v.id)+'"><span class="tree-glyph">▤</span><span>'+esc(v.label)+'</span><small>'+v.components.length+'</small></button>'+
      (v.id===selectedView?'<div class="tree-children">'+v.components.map(c=>'<button class="tree-child '+(c.id===selectedComponent?"selected":"")+'" data-action="select-component" data-id="'+esc(c.id)+'"><span class="component-glyph">▧</span>'+esc(c.label)+'</button>').join("")+'<button class="tree-child add-child" data-action="add-component">＋ Ajouter un bloc</button></div>':"")+'</div>').join("")+
      '<div class="tree-note">Les vues rassemblent les informations et les actions utiles à une situation de travail.</div>';
  }
}
function recordsFor(objectId){return model.data?.records?.[objectId]||[];}
function recordValue(property,value){
  if(value===undefined||value===null||value==="")return "—";
  if(property.type==="reference"){const target=model.domain.objects.find(o=>o.id===property.targetObject);const row=recordsFor(property.targetObject).find(r=>r.id===value);return row?.[target?.properties?.[0]?.id]||"Référence";}
  if(property.type==="boolean")return value?"Oui":"Non";
  return String(value);
}
function recordEditor(object,record){
  const fields=(object.properties||[]).map(property=>{
    const value=record?.[property.id]??"",required=property.required?" required":"";
    if(property.type==="text")return '<label class="record-field">'+esc(property.label)+(required?'<span> *</span>':'')+'<textarea name="'+esc(property.id)+'"'+required+'>'+esc(value)+'</textarea></label>';
    if(property.type==="enum")return '<label class="record-field">'+esc(property.label)+'<select name="'+esc(property.id)+'"'+required+'><option value="">Choisir…</option>'+(property.values||[]).map(option=>'<option value="'+esc(option)+'" '+(option===value?"selected":"")+'>'+esc(option)+'</option>').join("")+'</select></label>';
    if(property.type==="reference"){const target=model.domain.objects.find(o=>o.id===property.targetObject);return '<label class="record-field">'+esc(property.label)+'<select name="'+esc(property.id)+'"'+required+'><option value="">Choisir…</option>'+recordsFor(property.targetObject).map(row=>'<option value="'+esc(row.id)+'" '+(row.id===value?"selected":"")+'>'+esc(row[target?.properties?.[0]?.id]||row.id)+'</option>').join("")+'</select></label>';}
    if(property.type==="boolean")return '<label class="record-field record-check"><input type="checkbox" name="'+esc(property.id)+'" value="true" '+(value===true?"checked":"")+'><span>'+esc(property.label)+'</span></label>';
    const type=({number:"number",date:"date",datetime:"datetime-local",email:"email",url:"url"})[property.type]||"text";
    return '<label class="record-field">'+esc(property.label)+(required?'<span> *</span>':'')+'<input type="'+type+'" name="'+esc(property.id)+'" value="'+esc(value)+'"'+required+'></label>';
  }).join("");
  return '<form class="record-form" data-record-form data-object="'+esc(object.id)+'" data-record-id="'+esc(record?.id||"")+'"><div class="record-form-heading"><b>'+(record?"Modifier l’enregistrement":"Nouvel enregistrement")+' · '+esc(object.label)+'</b><button type="button" class="quiet-button" data-action="record-cancel">Fermer</button></div><div class="record-form-grid">'+fields+'</div><div class="record-form-actions"><span>Données enregistrées dans ce modèle local.</span><button class="primary-button" type="submit">Enregistrer</button></div></form>';
}
function objectCard(c){
  const o=model.domain.objects.find(x=>x.id===c.object);
  if(c.type==="heading")return '<div class="hero-block"><span class="eyebrow-light">ESPACE MÉTIER</span><h2>'+esc(c.label||"Vue métier")+'</h2><p>'+esc(c.description||"Informations et actions liées à votre activité.")+'</p></div>';
  if(c.type==="text")return '<div class="text-block"><p>'+esc(c.description||c.label)+'</p></div>';
  if(c.type==="divider")return '<hr class="preview-divider">';
  if(c.type==="metric"){const rows=recordsFor(c.object);return '<div class="metric-block"><span class="block-label">'+esc(c.label)+'</span><div class="metric-value">'+rows.length+'</div><span class="metric-foot">'+rows.length+' enregistrement(s) · '+esc(o?.label||"objet non lié")+'</span></div>';}
  if(c.type==="object-list"||c.type==="object-form"||(c.type==="message-inbox"&&c.object)){
    if(!o)return '<div class="generic-block"><h3>'+esc(c.label)+'</h3><p>Associez un objet métier dans l’inspecteur.</p></div>';
    const rows=recordsFor(o.id),properties=o.properties||[],columns=c.property?properties.filter(p=>p.id===c.property):properties.slice(0,3);
    const table='<div class="record-table">'+(rows.length?'<div class="record-table-head">'+columns.map(p=>'<span>'+esc(p.label)+'</span>').join("")+'<span>Actions</span></div>':"")+rows.map(row=>'<div class="record-table-row">'+columns.map(p=>'<span>'+esc(recordValue(p,row[p.id]))+'</span>').join("")+'<span class="record-row-actions"><button type="button" data-action="record-edit" data-id="'+esc(row.id)+'">Modifier</button><button type="button" data-action="record-delete" data-id="'+esc(row.id)+'" aria-label="Supprimer l’enregistrement">×</button></span></div>').join("")+(rows.length?"":'<p class="muted record-empty">Aucun enregistrement. Ajoutez le premier.</p>')+'</div>';
    const editor=activeRecord?.objectId===o.id?recordEditor(o,rows.find(r=>r.id===activeRecord.recordId)):"";
    return '<div class="list-block"><div class="block-heading"><div><span class="block-eyebrow">'+(c.type==="object-form"?"SAISIE MÉTIER":"DONNÉES MÉTIER")+'</span><h3>'+esc(c.label)+'</h3><small>'+rows.length+' enregistrement(s) · '+esc(o.label)+'</small></div><button type="button" class="small-action" data-action="record-add">＋ Nouveau</button></div>'+table+editor+'</div>';
  }
  if(c.type==="process-timeline"){const p=model.processes.find(x=>x.id===c.process);return '<div class="timeline-block"><div class="block-heading"><div><div class="block-eyebrow">ORGANISATION DU TRAVAIL</div><h3>'+esc(c.label)+'</h3></div><button type="button" class="small-action" data-action="open-process" data-id="'+esc(p?.id||"")+'">Voir le processus ↗</button></div><div class="timeline">'+(p?.steps||[]).map((s,i)=>'<div class="timeline-item"><span class="timeline-index">'+String(i+1).padStart(2,"0")+'</span><span class="timeline-marker '+esc(s.kind)+'"></span><div><b>'+esc(s.label)+'</b><small>'+esc(s.actor)+'</small>'+(s.next?.length?'<div class="timeline-next">'+s.next.map(nextId=>'<span>→ '+esc(p.steps.find(target=>target.id===nextId)?.label||nextId)+'</span>').join("")+'</div>':"")+'</div></div>').join("")+'</div></div>';}
  if(c.type==="decision-panel"){const process=model.processes.find(p=>p.id===c.process),decisions=(process?.steps||[]).filter(step=>step.kind==="decision");return '<div class="decision-block"><span class="block-eyebrow">POINT D’ATTENTION</span><h3>'+esc(c.label)+'</h3>'+(decisions.length?decisions.map(step=>'<div class="decision-context"><b>'+esc(step.decisionQuestion||step.label)+'</b><p>'+esc((step.guards||[]).join(" · ")||"Aucun critère explicité.")+'</p><small>Responsable : '+esc(step.actor)+'</small></div>').join(""):'<p>Reliez ce panneau à un processus pour afficher ses questions de décision et critères.</p>')+'<small>La décision reste sous la responsabilité des personnes concernées.</small></div>';}
  if(c.type==="message-inbox")return '<div class="messages-block"><div class="block-heading"><div><div class="block-eyebrow">COOPÉRATION</div><h3>'+esc(c.label)+'</h3></div></div><p class="muted">Le modèle de message est défini. Aucun transport ni partage réseau n’est encore connecté.</p></div>';
  return '<div class="generic-block"><h3>'+esc(c.label)+'</h3><p>'+esc(o?.label||"Composant à configurer")+'</p></div>';
}
function renderCanvas(){
  const v=currentView();if(!v)return;
  $("#canvas-title").textContent=v.label;
  $("#view-select").innerHTML=model.interfaces.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===v.id?"selected":"")+'>'+esc(x.label)+'</option>').join("");
  const components=v.components;
  $("#canvas").innerHTML='<div class="work-preview"><div class="preview-welcome"><div><span class="preview-kicker">ESPACE MÉTIER · DONNÉES LOCALES</span><h2>'+esc(v.label)+'</h2><p>'+esc(v.purpose)+'</p></div><div class="preview-date"><span>ESPACE</span><b>LOCAL</b><small>DONNÉES PRIVÉES</small></div></div>'+
    '<div class="preview-metrics"><div><span>OBJETS MÉTIER</span><b>'+model.domain.objects.length+'</b><small>Types définis</small></div><div><span>PROCESSUS</span><b>'+model.processes.length+'</b><small>Parcours décrits</small></div><div><span>ENREGISTREMENTS</span><b>'+Object.values(model.data?.records||{}).reduce((n,rows)=>n+rows.length,0)+'</b><small>Données locales</small></div></div>'+
    '<div class="preview-components">'+components.map(c=>'<article tabindex="0" role="button" aria-label="Sélectionner le composant '+esc(c.label)+'" class="preview-component '+(c.id===selectedComponent?"focused":"")+'" data-component="'+esc(c.id)+'">'+objectCard(c)+'</article>').join("")+
    (components.length?"":'<div class="empty-canvas"><span>＋</span><h3>Votre vue commence ici</h3><p>Ajoutez des blocs depuis le bouton « Bloc » ou l’explorateur.</p></div>')+'</div>'+
    '<div class="preview-disclaimer">Données de démonstration modifiables localement · aucun processus externe n’est exécuté</div></div>';
}
function field(label,key,value,type="text",placeholder=""){
  return '<label class="inspector-field"><span>'+label+'</span><input data-edit="'+key+'" type="'+type+'" value="'+esc(value)+'" placeholder="'+esc(placeholder)+'"></label>';
}
function renderInspector(){
  const box=$("#inspector");
  if(mode==="domain"){
    const o=currentObject();if(!o){box.innerHTML='<p class="empty-state">Ajoutez un objet métier.</p>';return;}
    box.innerHTML='<div class="selection-kind"><span class="selection-icon">◇</span><span>OBJET MÉTIER</span></div>'+field("Nom affiché","label",o.label)+
      '<label class="inspector-field"><span>Description</span><textarea data-edit="description">'+esc(o.description)+'</textarea></label>'+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Propriétés</b><button data-action="add-property" class="link-button">＋ Ajouter</button></div>'+
      o.properties.map((p,i)=>'<div class="property-inspector"><input aria-label="Nom de propriété" data-property="'+i+'" value="'+esc(p.label)+'"><select aria-label="Type de propriété" data-property-type="'+i+'">'+["string","text","number","boolean","date","datetime","email","url","enum","reference"].map(t=>'<option '+(p.type===t?"selected":"")+'>'+t+'</option>').join("")+'</select><button data-action="remove-property" data-index="'+i+'" class="remove-button" aria-label="Supprimer la propriété">×</button></div><div class="property-meta"><label><input type="checkbox" data-property-required="'+i+'" '+(p.required?"checked":"")+'> Obligatoire</label>'+(p.type==="enum"?'<input aria-label="Valeurs autorisées séparées par des virgules" data-property-values="'+i+'" value="'+esc((p.values||[]).join(", "))+'" placeholder="Valeurs séparées par des virgules">':"")+(p.type==="reference"?'<select aria-label="Objet de référence" data-property-target="'+i+'"><option value="">Objet cible…</option>'+model.domain.objects.filter(x=>x.id!==o.id).map(x=>'<option value="'+esc(x.id)+'" '+(p.targetObject===x.id?"selected":"")+'>'+esc(x.label)+'</option>').join("")+'</select>':"")+'</div>').join("")+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Relations métier</b><button data-action="add-relation" class="link-button">＋ Ajouter</button></div>'+
      (model.domain.relations.filter(r=>r.from===o.id||r.to===o.id).map(r=>'<div class="relation-editor"><input aria-label="Libellé de relation" data-relation-label="'+esc(r.id)+'" value="'+esc(r.label)+'"><select aria-label="Source" data-relation-from="'+esc(r.id)+'">'+model.domain.objects.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===r.from?"selected":"")+'>'+esc(x.label)+'</option>').join("")+'</select><select aria-label="Cible" data-relation-to="'+esc(r.id)+'">'+model.domain.objects.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===r.to?"selected":"")+'>'+esc(x.label)+'</option>').join("")+'</select><select aria-label="Cardinalité" data-relation-cardinality="'+esc(r.id)+'">'+["one-to-one","one-to-many","many-to-many"].map(x=>'<option '+(x===r.cardinality?"selected":"")+'>'+x+'</option>').join("")+'</select><button data-action="remove-relation" data-id="'+esc(r.id)+'" class="remove-button" aria-label="Supprimer la relation">×</button></div>').join("")||'<p class="muted">Aucune relation pour cet objet.</p>')+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Utilisé dans</b></div>'+usageForObject(o.id);
  } else if(mode==="process"){
    const p=currentProcess(),s=currentStep();if(!p){box.innerHTML='<p class="empty-state">Ajoutez un processus.</p>';return;}
    if(!s){box.innerHTML='<p class="empty-state">Ajoutez une étape à ce processus.</p>';return;}
    box.innerHTML='<div class="selection-kind"><span class="selection-icon">↝</span><span>PROCESSUS</span></div>'+field("Nom du processus","process-label",p.label)+'<label class="inspector-field"><span>Finalité du processus</span><textarea data-edit-process="purpose">'+esc(p.purpose)+'</textarea></label><div class="inspector-divider"></div><div class="selection-kind"><span class="selection-icon">·</span><span>ÉTAPE SÉLECTIONNÉE</span></div>'+field("Nom de l'étape","label",s.label)+
      '<label class="inspector-field"><span>Type</span><select data-edit="kind">'+["event","task","decision","message","end"].map(t=>'<option '+(s.kind===t?"selected":"")+'>'+t+'</option>').join("")+'</select></label>'+
      field("Acteur responsable","actor",s.actor)+field("Opération","operation",s.operation||"")+
      '<label class="inspector-field"><span>Objet principal</span><select data-edit="object"><option value="">Aucun</option>'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===s.object?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>'+
      (s.kind==="decision"?field("Question de décision","decisionQuestion",s.decisionQuestion||"")+'<label class="inspector-field"><span>Critères / gardes (un par ligne)</span><textarea data-edit-guards>'+esc((s.guards||[]).join("\n"))+'</textarea></label>':"")+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Interactions avec les objets</b></div>'+["reads","creates","updates"].map(k=>'<label class="inspector-field"><span>'+({reads:"Lit",creates:"Crée",updates:"Modifie"}[k])+'</span><select multiple data-edit-array="'+k+'">'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+((s[k]||[]).includes(o.id)?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>').join("")+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Transitions suivantes</b></div><label class="inspector-field"><span>Une ou plusieurs étapes cibles</span><select multiple data-edit-array="next">'+p.steps.filter(step=>step.id!==s.id).map(step=>'<option value="'+esc(step.id)+'" '+((s.next||[]).includes(step.id)?"selected":"")+'>'+esc(step.label)+'</option>').join("")+'</select></label>'+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Utilisé dans les vues</b></div>'+usageForProcess(p.id);
  } else {
    const v=currentView(),c=currentComponent();if(!v){box.innerHTML='<p class="empty-state">Ajoutez une vue.</p>';return;}
    const viewEditor='<div class="selection-kind"><span class="selection-icon">▤</span><span>VUE MÉTIER</span></div>'+field("Nom de la vue","view-label",v.label)+'<label class="inspector-field"><span>Finalité</span><textarea data-edit-view="purpose">'+esc(v.purpose)+'</textarea></label><div class="inspector-divider"></div>';
    if(!c){box.innerHTML=viewEditor+'<p class="empty-state">Ajoutez un bloc à cette vue pour commencer sa composition.</p>';return;}
    box.innerHTML=viewEditor+'<div class="selection-kind"><span class="selection-icon">▧</span><span>COMPOSANT D’INTERFACE</span></div>'+field("Libellé","label",c.label)+
      '<label class="inspector-field"><span>Type de composant</span><select data-edit="type">'+COMPONENT_TYPES.map(t=>'<option '+(c.type===t?"selected":"")+'>'+t+'</option>').join("")+'</select></label>'+
      field("Description","description",c.description||"")+
      '<label class="inspector-field"><span>Objet métier lié</span><select data-edit="object"><option value="">Aucun</option>'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===c.object?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>'+
      (c.object?'<label class="inspector-field"><span>Propriété liée</span><select data-edit="property"><option value="">Toutes les propriétés</option>'+(model.domain.objects.find(o=>o.id===c.object)?.properties||[]).map(p=>'<option value="'+esc(p.id)+'" '+(p.id===c.property?"selected":"")+'>'+esc(p.label)+'</option>').join("")+'</select></label>':"")+
      '<label class="inspector-field"><span>Processus lié</span><select data-edit="process"><option value="">Aucun</option>'+model.processes.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===c.process?"selected":"")+'>'+esc(p.label)+'</option>').join("")+'</select></label>'+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Ordre d’affichage</b><span class="muted">Position '+(currentView().components.indexOf(c)+1)+' / '+currentView().components.length+'</span></div><div class="move-actions"><button data-action="move-up" class="quiet-button">↑ Monter</button><button data-action="move-down" class="quiet-button">↓ Descendre</button></div>'+
      '<div class="inspector-divider"></div><button data-action="remove-component" class="danger-button">Supprimer ce bloc</button>';
  }
}
function usageForObject(id){
  const processes=model.processes.filter(p=>p.steps.some(s=>[s.object,...(s.reads||[]),...(s.creates||[]),...(s.updates||[])].includes(id)));
  const components=model.interfaces.flatMap(v=>v.components.filter(c=>c.object===id).map(c=>({view:v.label,component:c.label})));
  return '<div class="usage-list">'+(processes.map(p=>'<div><span>Processus</span><b>'+esc(p.label)+'</b></div>').join("")||"")+(components.map(x=>'<div><span>Composant · '+esc(x.view)+'</span><b>'+esc(x.component)+'</b></div>').join("")||"")+'<small>Les liens sont calculés depuis le modèle courant.</small></div>';
}
function usageForProcess(id){
  const components=model.interfaces.flatMap(v=>v.components.filter(c=>c.process===id).map(c=>({view:v.label,component:c.label})));
  return '<div class="usage-list">'+(components.map(x=>'<div><span>Vue · '+esc(x.view)+'</span><b>'+esc(x.component)+'</b></div>').join("")||'<small>Aucune vue ne référence encore ce processus.</small>')+'</div>';
}
function addComponent(){
  const v=currentView();if(!v)return;
  const c={id:makeId("bloc-"+(v.components.length+1)),type:"object-list",label:"Nouvelle liste",object:model.domain.objects[0]?.id||""};
  v.components.push(c);selectedComponent=c.id;mode="interface";save();render();
}
function act(action,id,index){
  if(action==="select-object"){selectedObject=id||selectedObject;mode="domain";}
  if(action==="record-add"){const objectId=currentComponent()?.object;if(objectId){activeRecord={objectId,recordId:null};mode="interface";}}
  if(action==="record-edit"){const objectId=currentComponent()?.object;if(objectId)activeRecord={objectId,recordId:id};}
  if(action==="record-delete"){const objectId=currentComponent()?.object;if(objectId&&confirm("Supprimer cet enregistrement ?")){model.data.records[objectId]=recordsFor(objectId).filter(row=>row.id!==id);activeRecord=null;}}
  if(action==="record-cancel")activeRecord=null;
  if(action==="open-process"){selectedProcess=id;selectedStep=currentProcess()?.steps[0]?.id||"";mode="process";}
  if(action==="select-process"){selectedProcess=id;selectedStep=currentProcess()?.steps[0]?.id||"";}
  if(action==="select-step")selectedStep=id;
  if(action==="select-view"){selectedView=id;selectedComponent=currentView()?.components[0]?.id||"";}
  if(action==="select-component")selectedComponent=id;
  if(action==="add-object"){const o={id:makeId("nouvel-objet-"+(model.domain.objects.length+1)),label:"Nouvel objet",description:"",properties:[]};model.domain.objects.push(o);selectedObject=o.id;}
  if(action==="add-process"){const p={id:makeId("nouveau-processus-"+(model.processes.length+1)),label:"Nouveau processus",purpose:"",steps:[{id:"debut",label:"Début",kind:"event",actor:"À préciser",next:[]}]};model.processes.push(p);selectedProcess=p.id;selectedStep=p.steps[0].id;}
  if(action==="add-step"){const p=currentProcess(),s={id:makeId("etape-"+(p.steps.length+1)),label:"Nouvelle étape",kind:"task",actor:"À préciser",next:[]};p.steps.push(s);selectedStep=s.id;}
  if(action==="add-view"){const v={id:makeId("nouvelle-vue-"+(model.interfaces.length+1)),label:"Nouvelle vue",purpose:"",components:[]};model.interfaces.push(v);selectedView=v.id;selectedComponent="";mode="interface";}
  if(action==="add-component"){addComponent();return;}
  if(action==="add-property"){const o=currentObject();o.properties.push({id:makeId("propriete-"+(o.properties.length+1)),label:"Nouvelle propriété",type:"string",required:false});}
  if(action==="add-relation"){const o=currentObject(),other=model.domain.objects.find(x=>x.id!==o?.id);if(!other){alert("Créez un second objet métier avant de définir une relation.");return;}model.domain.relations.push({id:makeId(o.id+"-"+other.id+"-relation-"+(model.domain.relations.length+1)),label:"est lié à",from:o.id,to:other.id,cardinality:"one-to-many"});}
  if(action==="remove-relation")model.domain.relations=model.domain.relations.filter(r=>r.id!==id);
  if(action==="remove-property"){currentObject().properties.splice(index,1);}
  if(action==="move-up"||action==="move-down"){
    const items=currentView().components,at=items.findIndex(c=>c.id===selectedComponent),to=action==="move-up"?at-1:at+1;
    if(to>=0&&to<items.length)[items[at],items[to]]=[items[to],items[at]];
  }
  if(action==="remove-component"){currentView().components=currentView().components.filter(c=>c.id!==selectedComponent);selectedComponent=currentView().components[0]?.id||"";}
  save();render();
}
$("#tree").addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(b)act(b.dataset.action,b.dataset.id,Number(b.dataset.index));});
$("#inspector").addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(b)act(b.dataset.action,b.dataset.id,Number(b.dataset.index));});
$("#inspector").addEventListener("change",e=>{
  const key=e.target.dataset.edit;
  if(key && key!=="view-label" && key!=="process-label"){
    const target=mode==="domain"?currentObject():mode==="process"?currentStep():currentComponent();
    if(!target)return;
    target[key]=e.target.value;
    if(key==="object"&&mode==="interface")delete target.property;
    if(key==="type"&&mode==="interface"&&!["process-timeline"].includes(target.type))delete target.process;
    save();render();
  }
  const property=e.target.dataset.property;
  if(property!==undefined){const p=currentObject().properties[Number(property)];p.label=e.target.value;save();render();}
  const propertyType=e.target.dataset.propertyType;
  if(propertyType!==undefined){const property=currentObject().properties[Number(propertyType)];property.type=e.target.value;if(property.type!=="enum")delete property.values;if(property.type!=="reference")delete property.targetObject;save();render();}
  const requiredProperty=e.target.dataset.propertyRequired;
  if(requiredProperty!==undefined){currentObject().properties[Number(requiredProperty)].required=e.target.checked;save();render();}
  const enumProperty=e.target.dataset.propertyValues;
  if(enumProperty!==undefined){currentObject().properties[Number(enumProperty)].values=e.target.value.split(",").map(x=>x.trim()).filter(Boolean);save();render();}
  const targetProperty=e.target.dataset.propertyTarget;
  if(targetProperty!==undefined){currentObject().properties[Number(targetProperty)].targetObject=e.target.value;save();render();}
  const guards=e.target.dataset.editGuards;
  if(guards!==undefined){currentStep().guards=e.target.value.split("\n").map(x=>x.trim()).filter(Boolean);save();render();}
  for(const [attribute,key] of [["relationLabel","label"],["relationFrom","from"],["relationTo","to"],["relationCardinality","cardinality"]]){const relationId=e.target.dataset[attribute];if(relationId){const relation=model.domain.relations.find(r=>r.id===relationId);if(relation){relation[key]=e.target.value;save();render();}return;}}
  const array=e.target.dataset.editArray;
  if(array){currentStep()[array]=Array.from(e.target.selectedOptions).map(x=>x.value);save();render();}
  const viewField=e.target.dataset.editView;
  if(viewField){currentView()[viewField]=e.target.value;save();render();}
  const viewLabel=e.target.dataset.edit;
  if(viewLabel==="view-label"){currentView().label=e.target.value;save();render();}
  const processField=e.target.dataset.editProcess;
  if(processField){currentProcess()[processField]=e.target.value;save();render();}
  if(e.target.dataset.edit==="process-label"){currentProcess().label=e.target.value;save();render();}
});
$("#canvas").addEventListener("click",e=>{
  const action=e.target.closest("[data-action]");
  if(e.target.closest("[data-record-form]")&&!action)return;
  const card=e.target.closest("[data-component]");
  if(action&&["record-add","record-edit","record-delete","record-cancel","open-process","select-object","add-relation","remove-relation"].includes(action.dataset.action)){if(card)selectedComponent=card.dataset.component;act(action.dataset.action,action.dataset.id||"",Number(action.dataset.index||0));return;}
  if(card){selectedComponent=card.dataset.component;mode="interface";renderTree();renderCanvas();renderInspector();}
});
$("#canvas").addEventListener("submit",e=>{
  const form=e.target.closest("[data-record-form]");if(!form)return;e.preventDefault();
  const object=model.domain.objects.find(item=>item.id===form.dataset.object);if(!object)return;
  const values={};for(const property of object.properties||[]){const input=form.elements.namedItem(property.id);if(input)values[property.id]=property.type==="boolean"?input.checked:input.value;}
  const existingId=form.dataset.recordId||"",result=createRecord(object,values,model.data.records,existingId);
  if(result.errors.length){alert(result.errors.join("\n"));return;}
  const rows=recordsFor(object.id),at=rows.findIndex(row=>row.id===existingId);
  if(at>=0)rows[at]=result.record;else rows.push(result.record);
  activeRecord=null;save();render();
});
$("#canvas").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-component]")){e.preventDefault();selectedComponent=e.target.dataset.component;mode="interface";renderTree();renderCanvas();renderInspector();}});
$("#view-select").addEventListener("change",e=>{selectedView=e.target.value;selectedComponent=currentView()?.components[0]?.id||"";render();});
$("#add-component").addEventListener("click",addComponent);
$("#help-button").addEventListener("click",()=>$("#help-dialog").showModal());
$("#close-help").addEventListener("click",()=>$("#help-dialog").close());
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
$("#export-button").addEventListener("click",()=>{
  const errors=validateWorkbench(model);if(errors.length){alert(errors.join("\n"));return;}
  const blob=new Blob([JSON.stringify(model,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=model.workspace.id+".macle.json";a.click();URL.revokeObjectURL(url);
});
$("#import-button").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{const imported=JSON.parse(await file.text());if(!imported.data)imported.data={records:{}};const errors=[...validateWorkbench(imported),...validateRecordCollection(imported)];if(errors.length)throw Error(errors.join("\n"));model=imported;selectedObject=model.domain.objects[0]?.id||"";selectedProcess=model.processes[0]?.id||"";selectedStep=currentProcess()?.steps[0]?.id||"";selectedView=model.interfaces[0]?.id||"";selectedComponent=currentView()?.components[0]?.id||"";save();render();}
  catch(error){alert("Import impossible : "+error.message);}e.target.value="";
});
fetch("./example.json").then(r=>{if(!r.ok)throw Error("Exemple indisponible");return r.json();}).then(example=>{
  try{model=JSON.parse(localStorage.getItem("macle-workbench-model"))||example;}catch{model=example;}if(!model.data)model.data=example.data||{records:{}};if(!model.data.records)model.data.records={};
  selectedObject=model.domain.objects[0]?.id||"";selectedProcess=model.processes[0]?.id||"";selectedStep=currentProcess()?.steps[0]?.id||"";selectedView=model.interfaces[0]?.id||"";selectedComponent=currentView()?.components[0]?.id||"";
  render();$("#save-status").textContent="● Modèle chargé";
}).catch(error=>{$("#canvas").innerHTML='<div class="empty-canvas">Impossible de charger le modèle : '+esc(error.message)+'</div>';});


const THEME_STORAGE_KEY="macle-studio-theme";
const themeToggle=$("#theme-toggle");
function applyTheme(theme){
  const dark=theme==="dark";
  document.documentElement.dataset.theme=dark?"dark":"light";
  document.documentElement.style.colorScheme=dark?"dark":"light";
  if(themeToggle){
    themeToggle.textContent=dark?"☀":"☾";
    themeToggle.setAttribute("aria-label",dark?"Mode clair":"Mode sombre");
    themeToggle.setAttribute("aria-pressed",String(dark));
    themeToggle.title=dark?"Activer le mode clair":"Activer le mode sombre";
  }
  const themeColor=document.querySelector('meta[name="theme-color"]');
  if(themeColor)themeColor.content=dark?"#263244":"#ffffff";
}
const systemTheme=window.matchMedia?.("(prefers-color-scheme: dark)");
function readSavedTheme(){try{return localStorage.getItem(THEME_STORAGE_KEY);}catch{return null;}}
function applyPreferredTheme(){const saved=readSavedTheme();applyTheme(saved==="dark"||(!saved&&systemTheme?.matches)?"dark":"light");}
applyPreferredTheme();
systemTheme?.addEventListener?.("change",()=>{if(!readSavedTheme())applyPreferredTheme();});
themeToggle?.addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  try{localStorage.setItem(THEME_STORAGE_KEY,next);}catch{}
  applyTheme(next);
});

if("serviceWorker" in navigator)navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"}).catch(()=>{});
