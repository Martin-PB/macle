import {COMPONENT_TYPES,makeId,validateWorkbench} from "./model.mjs";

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
let model, mode="domain", selectedObject="", selectedProcess="", selectedStep="", selectedComponent="", selectedView="";

function currentView(){return model.interfaces.find(v=>v.id===selectedView)||model.interfaces[0];}
function currentObject(){return model.domain.objects.find(o=>o.id===selectedObject)||model.domain.objects[0];}
function currentProcess(){return model.processes.find(p=>p.id===selectedProcess)||model.processes[0];}
function currentStep(){const p=currentProcess();return p?.steps.find(s=>s.id===selectedStep)||p?.steps[0];}
function currentComponent(){return currentView()?.components.find(c=>c.id===selectedComponent)||currentView()?.components[0];}
function save(){
  localStorage.setItem("macle-workbench-model",JSON.stringify(model));
  $("#save-status").textContent="● Enregistré localement";
  $("#model-title").textContent=model.workspace.name;
  $("#workspace-name").textContent=model.workspace.name;
  validate();
}
function validate(){
  const errors=validateWorkbench(model);
  $("#validation").innerHTML=errors.length
    ? '<div class="validation-bad">⚠ '+errors.length+' problème(s) de structure</div><ul>'+errors.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>"
    : '<div class="validation-good">✓ Structure cohérente</div><small>La cohérence structurelle ne prouve pas la pertinence métier ni l'ergonomie.</small>';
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
function objectCard(c){
  const o=model.domain.objects.find(x=>x.id===c.object);
  if(c.type==="heading")return '<div class="hero-block"><span class="eyebrow-light">RÉSEAU DE COMPÉTENCES</span><h2>'+esc(c.label||"Vue métier")+'</h2><p>'+esc(c.description||"Relier les besoins aux expertises disponibles.")+'</p></div>';
  if(c.type==="text")return '<div class="text-block"><p>'+esc(c.description||c.label)+'</p></div>';
  if(c.type==="divider")return '<hr class="preview-divider">';
  if(c.type==="metric"){
    const rows=sampleData[c.object]||[];
    return '<div class="metric-block"><span class="block-label">'+esc(c.label)+'</span><div class="metric-value">'+(rows.length||"—")+'</div><span class="metric-foot"><span class="trend">↗</span> Données de démonstration</span></div>';
  }
  if(c.type==="object-list"){
    const rows=sampleData[c.object]||[];
    return '<div class="list-block"><div class="block-heading"><div><span class="block-eyebrow">DONNÉES MÉTIER</span><h3>'+esc(c.label)+'</h3></div><button class="small-action" data-action="select-object" data-id="'+esc(c.object||"")+'">Explorer ↗</button></div>'+
      (rows.length?'<div class="data-table"><div class="table-head"><span>ÉLÉMENT</span><span>ORGANISATION</span><span>STATUT</span></div>'+rows.map(r=>'<div class="table-row"><b>'+esc(r.title)+'</b><span>'+esc(r.organisation)+'</span><span><i class="status-pill '+(r.urgency==="Élevée"?"urgent":"")+'">'+esc(r.status)+'</i></span></div>').join("")+'</div>':'<p class="muted">Aucune donnée de démonstration pour cet objet.</p>')+'</div>';
  }
  if(c.type==="object-form")return '<div class="form-block"><div class="block-eyebrow">FICHE MÉTIER</div><h3>'+esc(c.label)+'</h3><div class="form-grid">'+(o?.properties||[]).slice(0,4).map(p=>'<label>'+esc(p.label)+'<input disabled placeholder="'+esc(p.type)+'"></label>').join("")+'</div><button class="form-cta" disabled>Enregistrer · aperçu</button></div>';
  if(c.type==="process-timeline"){
    const p=model.processes.find(x=>x.id===c.process);
    return '<div class="timeline-block"><div class="block-heading"><div><div class="block-eyebrow">ORGANISATION DU TRAVAIL</div><h3>'+esc(c.label)+'</h3></div><span class="soft-tag">PROCESSUS</span></div><div class="timeline">'+(p?.steps||[]).map((s,i)=>'<div class="timeline-item"><span class="timeline-index">'+String(i+1).padStart(2,"0")+'</span><span class="timeline-marker '+esc(s.kind)+'"></span><div><b>'+esc(s.label)+'</b><small>'+esc(s.actor)+'</small></div></div>').join("")+'</div></div>';
  }
  if(c.type==="decision-panel")return '<div class="decision-block"><span class="block-eyebrow">POINT D’ATTENTION</span><h3>'+esc(c.label)+'</h3><p>Comparer les contraintes explicites, la disponibilité, le contexte et les préférences des parties.</p><div class="decision-tags"><span>Adéquation</span><span>Disponibilité</span><span>Contexte</span></div><small>La décision reste sous la responsabilité des personnes concernées.</small></div>';
  if(c.type==="message-inbox")return '<div class="messages-block"><div class="block-heading"><div><div class="block-eyebrow">COOPÉRATION</div><h3>'+esc(c.label)+'</h3></div><span class="unread">2 nouveaux</span></div><div class="message-row"><span class="message-avatar">AN</span><div><b>Atelier Nord</b><p>Nous pouvons préciser le périmètre de la migration…</p><small>Besoin : migration de données · 09:42</small></div></div><div class="message-row"><span class="message-avatar alt">CS</span><div><b>Collectif Sécu</b><p>Une disponibilité se libère en janvier.</p><small>Offre : audit de sécurité · Hier</small></div></div><button class="message-cta" disabled>Ouvrir les échanges · transport non connecté</button></div>';
  return '<div class="generic-block"><h3>'+esc(c.label)+'</h3><p>'+esc(o?.label||"Composant à configurer")+'</p></div>';
}
function renderCanvas(){
  const v=currentView();if(!v)return;
  $("#canvas-title").textContent=v.label;
  $("#view-select").innerHTML=model.interfaces.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===v.id?"selected":"")+'>'+esc(x.label)+'</option>').join("");
  const components=v.components;
  $("#canvas").innerHTML='<div class="work-preview"><div class="preview-welcome"><div><span class="preview-kicker">ESPACE COLLABORATIF · EXEMPLE</span><h2>'+esc(v.label)+'</h2><p>'+esc(v.purpose)+'</p></div><div class="preview-date"><span>VENDREDI</span><b>04</b><small>DÉCEMBRE 2026</small></div></div>'+
    '<div class="preview-metrics"><div><span>BESOINS OUVERTS</span><b>08</b><small>3 à qualifier</small></div><div><span>OFFRES DISPONIBLES</span><b>14</b><small>5 organisations</small></div><div><span>MISES EN RELATION</span><b>06</b><small>Ce mois-ci</small></div></div>'+
    '<div class="preview-components">'+components.map(c=>'<article tabindex="0" role="button" aria-label="Sélectionner le composant '+esc(c.label)+'" class="preview-component '+(c.id===selectedComponent?"focused":"")+'" data-component="'+esc(c.id)+'">'+objectCard(c)+'</article>').join("")+
    (components.length?"":'<div class="empty-canvas"><span>＋</span><h3>Votre vue commence ici</h3><p>Ajoutez des blocs depuis le bouton « Bloc » ou l’explorateur.</p></div>')+'</div>'+
    '<div class="preview-disclaimer">Interface de démonstration · données fictives · aucune action métier n’est exécutée</div></div>';
}
function field(label,key,value,type="text",placeholder=""){
  return '<label class="inspector-field"><span>'+label+'</span><input data-edit="'+key+'" type="'+type+'" value="'+esc(value)+'" placeholder="'+esc(placeholder)+'"></label>';
}
function renderInspector(){
  const box=$("#inspector");
  if(mode==="domain"){
    const o=currentObject();if(!o){box.innerHTML='<p class="empty-state">Ajoutez un objet métier.</p>';return;}
    box.innerHTML='<div class="selection-kind"><span class="selection-icon">◇</span><span>OBJET MÉTIER</span></div>'+field("Nom affiché","label",o.label)+field("Identifiant","id",o.id)+
      '<label class="inspector-field"><span>Description</span><textarea data-edit="description">'+esc(o.description)+'</textarea></label>'+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Propriétés</b><button data-action="add-property" class="link-button">＋ Ajouter</button></div>'+
      o.properties.map((p,i)=>'<div class="property-inspector"><input aria-label="Nom de propriété" data-property="'+i+'" value="'+esc(p.label)+'"><select aria-label="Type de propriété" data-property-type="'+i+'">'+["string","text","number","boolean","date","datetime","email","url","enum","reference"].map(t=>'<option '+(p.type===t?"selected":"")+'>'+t+'</option>').join("")+'</select><button data-action="remove-property" data-index="'+i+'" class="remove-button" aria-label="Supprimer la propriété">×</button></div>').join("")+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Utilisé dans</b></div>'+usageForObject(o.id);
  } else if(mode==="process"){
    const p=currentProcess(),s=currentStep();if(!p){box.innerHTML='<p class="empty-state">Ajoutez un processus.</p>';return;}
    if(!s){box.innerHTML='<p class="empty-state">Ajoutez une étape à ce processus.</p>';return;}
    box.innerHTML='<div class="selection-kind"><span class="selection-icon">↝</span><span>PROCESSUS</span></div>'+field("Nom du processus","process-label",p.label)+'<label class="inspector-field"><span>Finalité du processus</span><textarea data-edit-process="purpose">'+esc(p.purpose)+'</textarea></label><div class="inspector-divider"></div><div class="selection-kind"><span class="selection-icon">·</span><span>ÉTAPE SÉLECTIONNÉE</span></div>'+field("Nom de l'étape","label",s.label)+
      '<label class="inspector-field"><span>Type</span><select data-edit="kind">'+["event","task","decision","message","end"].map(t=>'<option '+(s.kind===t?"selected":"")+'>'+t+'</option>').join("")+'</select></label>'+
      field("Acteur responsable","actor",s.actor)+field("Opération","operation",s.operation||"")+
      '<label class="inspector-field"><span>Objet principal</span><select data-edit="object"><option value="">Aucun</option>'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===s.object?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>'+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Interactions avec les objets</b></div>'+["reads","creates","updates"].map(k=>'<label class="inspector-field"><span>'+({reads:"Lit",creates:"Crée",updates:"Modifie"}[k])+'</span><select multiple data-edit-array="'+k+'">'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+((s[k]||[]).includes(o.id)?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>').join("")+
      '<div class="inspector-divider"></div><div class="inspector-subhead"><b>Utilisé dans les vues</b></div>'+usageForProcess(p.id);
  } else {
    const v=currentView(),c=currentComponent();if(!v){box.innerHTML='<p class="empty-state">Ajoutez une vue.</p>';return;}
    const viewEditor='<div class="selection-kind"><span class="selection-icon">▤</span><span>VUE MÉTIER</span></div>'+field("Nom de la vue","view-label",v.label)+'<label class="inspector-field"><span>Finalité</span><textarea data-edit-view="purpose">'+esc(v.purpose)+'</textarea></label><div class="inspector-divider"></div>';
    if(!c){box.innerHTML=viewEditor+'<p class="empty-state">Ajoutez un bloc à cette vue pour commencer sa composition.</p>';return;}
    box.innerHTML=viewEditor+'<div class="selection-kind"><span class="selection-icon">▧</span><span>COMPOSANT D’INTERFACE</span></div>'+field("Libellé","label",c.label)+
      '<label class="inspector-field"><span>Type de composant</span><select data-edit="type">'+COMPONENT_TYPES.map(t=>'<option '+(c.type===t?"selected":"")+'>'+t+'</option>').join("")+'</select></label>'+
      field("Description","description",c.description||"")+
      '<label class="inspector-field"><span>Objet métier lié</span><select data-edit="object"><option value="">Aucun</option>'+model.domain.objects.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===c.object?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>'+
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
    if(key==="id"&&mode==="domain")target.id=makeId(e.target.value);
    if(key==="label"&&mode==="domain"){target.id=makeId(e.target.value);selectedObject=target.id;}
    if(key==="type"&&mode==="interface"&&!["process-timeline"].includes(target.type))delete target.process;
    save();render();
  }
  const property=e.target.dataset.property;
  if(property!==undefined){const p=currentObject().properties[Number(property)];p.label=e.target.value;p.id=makeId(e.target.value);save();render();}
  const propertyType=e.target.dataset.propertyType;
  if(propertyType!==undefined){currentObject().properties[Number(propertyType)].type=e.target.value;save();render();}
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
$("#canvas").addEventListener("click",e=>{const object=e.target.closest("[data-action='select-object']");if(object){selectedObject=object.dataset.id;setMode("domain");return;}const card=e.target.closest("[data-component]");if(card){selectedComponent=card.dataset.component;mode="interface";renderTree();renderCanvas();renderInspector();}});
$("#canvas").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-component]")){e.preventDefault();selectedComponent=e.target.dataset.component;mode="interface";renderTree();renderCanvas();renderInspector();}});
$("#view-select").addEventListener("change",e=>{selectedView=e.target.value;selectedComponent=currentView()?.components[0]?.id||"";render();});
$("#add-component").addEventListener("click",addComponent);
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
$("#export-button").addEventListener("click",()=>{
  const errors=validateWorkbench(model);if(errors.length){alert(errors.join("\n"));return;}
  const blob=new Blob([JSON.stringify(model,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=model.workspace.id+".macle.json";a.click();URL.revokeObjectURL(url);
});
$("#import-button").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{const imported=JSON.parse(await file.text()),errors=validateWorkbench(imported);if(errors.length)throw Error(errors.join("\n"));model=imported;selectedObject=model.domain.objects[0]?.id||"";selectedProcess=model.processes[0]?.id||"";selectedStep=currentProcess()?.steps[0]?.id||"";selectedView=model.interfaces[0]?.id||"";selectedComponent=currentView()?.components[0]?.id||"";save();render();}
  catch(error){alert("Import impossible : "+error.message);}e.target.value="";
});
fetch("./example.json").then(r=>{if(!r.ok)throw Error("Exemple indisponible");return r.json();}).then(example=>{
  try{model=JSON.parse(localStorage.getItem("macle-workbench-model"))||example;}catch{model=example;}
  selectedObject=model.domain.objects[0]?.id||"";selectedProcess=model.processes[0]?.id||"";selectedStep=currentProcess()?.steps[0]?.id||"";selectedView=model.interfaces[0]?.id||"";selectedComponent=currentView()?.components[0]?.id||"";
  render();$("#save-status").textContent="● Modèle chargé";
}).catch(error=>{$("#canvas").innerHTML='<div class="empty-canvas">Impossible de charger le modèle : '+esc(error.message)+'</div>';});

if("serviceWorker" in navigator)navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
