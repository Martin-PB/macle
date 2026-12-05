import { validateMacleDsl } from "../../dsl/validate.mjs";

export const LEANUI_REFERENCE = Object.freeze({
  repository: "wieslawsoltes/LeanUI",
  ref: "main",
  commit: "f276569f98fcc63240d5b9de90d97e926d6ae97c",
  typesBlob: "dfaab07863755702ef33a74e58315643d825265a",
  portsBlob: "34c2e9a58fc5def604013b405136a50ae7c3a2df"
});

export const LEANUI_PORT_CONTRACTS = Object.freeze({
  domain_entity: { inputs: { members: ["DomainMember","ServiceMember"], deps: ["DomainModel","LeanDecl"] }, outputs: { model: "DomainModel", schema: "List" } },
  domain_field: { inputs: { ref: ["DomainModel"] }, outputs: { field: "DomainMember" } },
  service_contract: { inputs: { members: ["ServiceMember"], models: ["DomainModel","LeanDecl"] }, outputs: { contract: "ServiceContract" } },
  service_class: { inputs: { contract: ["ServiceContract"], members: ["ServiceMember"], inject: ["Service"], data: ["List","DomainModel"] }, outputs: { service: "Service", result: "AnyValue" } },
  service_method: { inputs: { inject: ["Service"], data: ["Nat","Int","String","Bool","List","LeanDecl"] }, outputs: { method: "ServiceMember", result: "$returnType" } },
  state_machine: { inputs: { trigger: ["Event"], guard: ["Bool"] }, outputs: { state: "String", step: "Nat", terminal: "Bool", effect: "Effect" } },
  form_builder: { inputs: { fields: ["FormField"], sections: ["FormSection","FormField"], data: ["Nat","Int","String","Bool","List"], di: ["Service"] }, outputs: { onSubmit: "Event", onChange: "Event", valid: "Bool" } },
  form_field: { inputs: { data: ["Nat","Int","String","Bool","List","MathSignal"], rules: ["FormRule"] }, outputs: { field: "FormField", val: "AnyValue", valid: "Bool" } },
  report_document: { inputs: { bands: ["ReportBand","DocBlock","ReportPart"], data: ["List","Nat","Int","String","Bool"], docStyle: ["DocStyle"] }, outputs: { office: "OfficePart", onExport: "Event" } },
  report_band: { inputs: { data: ["List","Nat","Int","String","Bool"], parts: ["ReportPart","DocBlock","DocInline","DrawCmd","Scene3D"], blocks: ["DocBlock","ReportPart"] }, outputs: { band: "ReportBand", block: "DocBlock" } },
  report_field: { inputs: { data: ["Nat","Int","String","Bool","List"] }, outputs: { part: "ReportPart", inline: "DocInline", val: "AnyValue" } }
});

const slug = value => String(value || "item").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "item";
const leanType = type => {
  if (["number","integer","int","nat"].includes(String(type).toLowerCase())) return "Int";
  if (["boolean","bool"].includes(String(type).toLowerCase())) return "Bool";
  return "String";
};
const portType = mediaType => {
  const mime=String(mediaType||"").toLowerCase();
  if (mime.startsWith("text/")) return "String";
  if (mime==="application/json" || mime.includes("pdf") || mime.includes("octet-stream") || mime.startsWith("image/") || mime.startsWith("audio/") || mime.startsWith("video/")) return "List";
  return "String";
};
const formType = property => {
  if (property.type==="enum") return "select";
  if (property.type==="boolean") return "checkbox";
  if (property.type==="number") return "number";
  if (property.type==="date") return "date";
  if (property.type==="email") return "email";
  if (property.type==="text") return "textarea";
  return "text";
};
const base = (id,category,kind,name,x,y) => ({id,category,kind,name,x,y});
const edge = (id,fromNode,fromPort,toNode,toPort) => ({id,fromNode,fromPort,toNode,toPort});
const addLoss = (items,code,severity,path,description) => items.push({code,severity,path,description});
const methodName = (capability,node) => slug(capability.id+"-"+node.id);
const methodShape = (node,realization,capability) => {
  const inputs=realization.contract?.inputs||[];
  const outputs=realization.contract?.outputs||[];
  const returnType=portType(outputs[0]?.mediaType);
  const params=inputs.map(port=>({name:port.id,type:portType(port.mediaType)}));
  const paramsText=params.map(param=>param.name+" : "+param.type).join(", ");
  const isAsync=[...inputs,...outputs].some(port=>port.flow!=="single");
  const name=methodName(capability,node);
  const summary="MACLE projection only · "+realization.adapter+" · "+realization.protocol;
  return {
    name,params,paramsText,returnType,summary,
    serviceMethod:{
      ...base("method-"+slug(node.id),"domain","service_method",node.id,600,0),
      methodName:name,params:paramsText,returnType,bodyExpr:"",summary
    },
    implementation:{name,params:paramsText,returnType,bodyExpr:""}
  };
};

export function validateProjectedEdges(specGraph) {
  const byId=new Map(specGraph.nodes.map(node=>[node.id,node]));
  const errors=[];
  for(const item of specGraph.edges){
    const from=byId.get(item.fromNode),to=byId.get(item.toNode);
    if(!from||!to){errors.push("edge "+item.id+" references an unknown node");continue;}
    const source=LEANUI_PORT_CONTRACTS[from.kind]?.outputs?.[item.fromPort];
    const accepted=LEANUI_PORT_CONTRACTS[to.kind]?.inputs?.[item.toPort];
    const sourceType=source==="$returnType"?from.returnType:source;
    if(!sourceType){errors.push("edge "+item.id+" references unknown output "+from.kind+"."+item.fromPort);continue;}
    if(!accepted){errors.push("edge "+item.id+" references unknown input "+to.kind+"."+item.toPort);continue;}
    if(!accepted.includes(sourceType))errors.push("edge "+item.id+" is incompatible: "+sourceType+" → "+to.kind+"."+item.toPort);
  }
  return errors;
}

export function projectConsultantOfferToLeanUi(model) {
  const errors=validateMacleDsl(model);
  if(errors.length)throw new Error("Cannot project invalid MACLE DSL: "+errors.join("; "));
  const nodes=[],edges=[],mappings=[],lossReport=[];
  const addNode=node=>{nodes.push(node);return node;};
  const addEdge=(fromNode,fromPort,toNode,toPort)=>edges.push(edge("edge-"+(edges.length+1),fromNode,fromPort,toNode,toPort));
  const entityNodes=new Map(),contractNodes=new Map(),classNodes=new Map(),methodNodes=new Map();
  let row=0;

  for(const entity of model.domain.entities||[]){
    const id="domain-"+slug(entity.id);
    const fields=(entity.properties||[]).map(property=>({
      name:property.id,type:leanType(property.type),primaryKey:property.id==="id"||Boolean(property.primaryKey),
      required:Boolean(property.required),nullable:!property.required,
      ...(property.default!==undefined?{defaultValue:String(property.default)}:{})
    }));
    addNode({
      ...base(id,"domain","domain_entity",entity.label,0,row*180),
      entityKind:"entity",tableName:entity.id,fields,invariants:entity.invariants||[],description:"Projected from MACLE domain entity "+entity.id
    });
    entityNodes.set(entity.id,id);
    const fieldIds=[];
    for(const [index,property] of (entity.properties||[]).entries()){
      const fieldId="domain-field-"+slug(entity.id+"-"+property.id);
      addNode({
        ...base(fieldId,"domain","domain_field",property.label||property.id,260+index*20,row*180+index*75),
        fieldName:property.id,fieldType:leanType(property.type),primaryKey:property.id==="id"||Boolean(property.primaryKey),
        required:Boolean(property.required),nullable:!property.required,
        ...(property.default!==undefined?{defaultValue:String(property.default)}:{}),
        description:"MACLE property "+entity.id+"."+property.id
      });
      addEdge(fieldId,"field",id,"members");
      fieldIds.push(fieldId);
      if(property.type==="enum"||property.values?.length)addLoss(lossReport,"domain-enum-values","medium","domain.entities."+entity.id+".properties."+property.id,"LeanUI DomainFieldDef exposes a LeanType but no equivalent enum-value set; values remain in the MACLE sidecar.");
      if(["object","array","json"].includes(String(property.type).toLowerCase()))addLoss(lossReport,"domain-structured-property","high","domain.entities."+entity.id+".properties."+property.id,"The property is coerced to String because LeanUI DomainFieldNode.fieldType is limited to Nat, Int, String and Bool.");
    }
    mappings.push({sourcePath:"domain.entities."+entity.id,targetNodeIds:[id,...fieldIds],preserved:["entity identity","property identity","labels","required flags"],lossy:["enum/value constraints","nested JSON shapes","MACLE relation semantics"]});
    row++;
  }

  for(const capability of model.capabilities||[]){
    const compositionNodes=(model.composition.nodes||[]).filter(node=>{
      const realization=model.realizations.find(item=>item.id===node.realization);
      return realization?.capability===capability.id;
    });
    const methods=compositionNodes.map(node=>{
      const realization=model.realizations.find(item=>item.id===node.realization);
      return methodShape(node,realization,capability);
    });
    const firstInput=capability.inputs?.[0],firstOutput=capability.outputs?.[0];
    const interfaceName="I"+slug(capability.id).split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join("");
    const contractId="contract-"+slug(capability.id);
    addNode({
      ...base(contractId,"domain","service_contract",capability.label,500,row*180),
      interfaceName,methods:methods.length?methods.map(item=>({name:item.name,params:item.params,returnType:item.returnType,isAsync:item.isAsync,summary:item.summary})): [{
        name:capability.id,params:(capability.inputs||[]).map(port=>({name:port.id,type:portType(port.mediaType)})),returnType:portType(firstOutput?.mediaType),isAsync:[...(capability.inputs||[]),...(capability.outputs||[])].some(port=>port.flow!=="single"),summary:"MACLE capability signature"
      }],
      description:"Projected from MACLE capability "+capability.id
    });
    contractNodes.set(capability.id,contractId);
    addLoss(lossReport,"capability-realization-approximation","medium","capabilities."+capability.id,"LeanUI service_contract/service_class are an approximation; MACLE capability selection, alternative realization policy and declared category are not first-class in this projection.");
    for(const port of [...(capability.inputs||[]),...(capability.outputs||[])]){
      if(port.mediaType==="application/json")addLoss(lossReport,"json-shape-to-list","high","capabilities."+capability.id+".ports."+port.id,"application/json is projected to LeanUI List because the pinned LeanUI ServiceMethodParamDef/returnType has no arbitrary JSON-object type. Object shape and property constraints are lost.");
      addLoss(lossReport,"port-flow-semantics","medium","capabilities."+capability.id+".ports."+port.id,"MACLE flow '"+port.flow+"' has no equivalent field in LeanUI PortDefinition; the flow contract is not represented.");
    }
    if((capability.inputs||[]).length>1)addLoss(lossReport,"multi-input-port","medium","capabilities."+capability.id,"A LeanUI service_method exposes one generic data input; additional MACLE input ports survive only in the sidecar signature.");
    if((capability.outputs||[]).length>1)addLoss(lossReport,"multi-output-port","medium","capabilities."+capability.id,"A LeanUI service_method exposes one result output; additional MACLE output ports are not projected.");
    mappings.push({sourcePath:"capabilities."+capability.id,targetNodeIds:[contractId,...methods.map(item=>item.serviceMethod.id)],preserved:["capability identity","method signature approximation"],lossy:["MIME type","flow","multiple outputs","arbitrary JSON schema"]});
    row++;
  }

  for(const realization of model.realizations||[]){
    const capability=model.capabilities.find(item=>item.id===realization.capability);
    const contractId=contractNodes.get(realization.capability);
    const realizationNodes=(model.composition.nodes||[]).filter(node=>node.realization===realization.id);
    const methods=realizationNodes.map(node=>methodShape(node,realization,capability));
    const classId="class-"+slug(realization.id);
    addNode({
      ...base(classId,"domain","service_class",realization.label,980,row*180),
      className:"MacLe"+slug(realization.id).split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join(""),
      lifetime:"transient",implementsContract:contractId?("I"+slug(realization.capability).split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join("")):undefined,
      constructorDeps:[],methods:methods.map(item=>item.implementation),
      description:"MACLE adapter="+realization.adapter+"; protocol="+realization.protocol+"; assurance="+(realization.assurance?.status||"unknown")+"; projection only."
    });
    classNodes.set(realization.id,classId);
    if(contractId)addEdge(contractId,"contract",classId,"contract");
    mappings.push({sourcePath:"realizations."+realization.id,targetNodeIds:[classId],preserved:["realization identity","capability binding"],sidecar:["adapter","protocol","effects","assurance","configuration"],lossy:["no executable adapter binding"]});
    if(realization.assurance?.status||realization.assurance?.evidence?.length)addLoss(lossReport,"assurance-sidecar","high","realizations."+realization.id+".assurance","LeanUI ServiceClass has no native MACLE assurance status/evidence field; assurance is retained only in the projection sidecar.");
    if(realization.adapter||realization.protocol)addLoss(lossReport,"adapter-binding-sidecar","high","realizations."+realization.id,"Adapter and protocol identity are not LeanUI execution bindings. The projected service class is descriptive, not an executable replacement.");
  }

  for(const node of model.composition.nodes||[]){
    const realization=model.realizations.find(item=>item.id===node.realization);
    const capability=model.capabilities.find(item=>item.id===realization?.capability);
    if(!realization||!capability)continue;
    const shape=methodShape(node,realization,capability);
    const methodNode=shape.serviceMethod;
    methodNode.x=600;
    methodNode.y=300+(model.composition.nodes.indexOf(node)*150);
    addNode(methodNode);
    methodNodes.set(node.id,methodNode.id);
    const contractId=contractNodes.get(capability.id),classId=classNodes.get(realization.id);
    if(contractId)addEdge(methodNode.id,"method",contractId,"members");
    if(classId)addEdge(methodNode.id,"method",classId,"members");
    mappings.push({sourcePath:"composition.nodes."+node.id,targetNodeIds:[methodNode.id],preserved:["composition-node identity","first input/output ordering"],lossy:["adapter execution semantics","non-first ports"]});
  }

  for(const relation of model.domain.relations||[])addLoss(lossReport,"domain-relation-sidecar","high","domain.relations."+relation.id,"MACLE domain relations are not projected as LeanUI schema relations because the current relation record does not provide a complete source/target field binding.");
  for(const view of model.interfaces||[])if((view.components||[]).length)addLoss(lossReport,"interface-component-coverage","medium","interfaces."+view.id+".components","Only the domain-generated intake form and report placeholders are projected; other MACLE interface components are not represented.");
  const unprojectedConnections=[];
  for(const connection of model.composition.connections||[]){
    const sourceNode=model.composition.nodes.find(item=>item.id===connection.from.node);
    const targetNode=model.composition.nodes.find(item=>item.id===connection.to.node);
    const sourceRealization=model.realizations.find(item=>item.id===sourceNode?.realization);
    const targetRealization=model.realizations.find(item=>item.id===targetNode?.realization);
    const sourcePort=sourceRealization?.contract?.outputs?.find(item=>item.id===connection.from.port);
    const targetPort=targetRealization?.contract?.inputs?.find(item=>item.id===connection.to.port);
    if(!sourcePort||!targetPort||sourcePort.id!==sourceRealization.contract.outputs[0]?.id||targetPort.id!==targetRealization.contract.inputs[0]?.id){
      unprojectedConnections.push(connection.id);
      addLoss(lossReport,"composition-port-not-first","high","composition.connections."+connection.id,"LeanUI service_method exposes one generic data input and one result output; this connection uses a non-first or unknown MACLE port.");
      continue;
    }
    const sourceType=portType(sourcePort.mediaType);
    if(!LEANUI_PORT_CONTRACTS.service_method.inputs.data.includes(sourceType)){
      unprojectedConnections.push(connection.id);
      addLoss(lossReport,"composition-port-incompatible","high","composition.connections."+connection.id,"The mapped LeanUI result type is not accepted by the target service_method data port.");
      continue;
    }
    addEdge(methodNodes.get(connection.from.node),"result",methodNodes.get(connection.to.node),"data");
  }

  for(const process of model.practice.processes||[]){
    const steps=process.steps||[];
    const states=steps.length?steps.map(step=>step.id):["start"];
    const transitions=[];
    for(const step of steps)for(const next of step.next||[])transitions.push({from:step.id,event:"next",to:next});
    const terminalStates=steps.filter(step=>!(step.next||[]).length).map(step=>step.id);
    const id="process-"+slug(process.id);
    addNode({...base(id,"viewmodel","state_machine",process.label,0,800+row*120),states,initialState:states[0],terminalStates,transitions});
    mappings.push({sourcePath:"practice.processes."+process.id,targetNodeIds:[id],preserved:["step identity","ordered/branched transitions"],sidecar:["actor","step kind","uses","creates"],lossy:["step-to-composition bindings are not represented as graph edges"]});
    for(const step of steps)if(step.uses?.length)addLoss(lossReport,"process-step-uses","medium","practice.processes."+process.id+".steps."+step.id+".uses","LeanUI StateMachineTransition models state transitions but has no native reference to MACLE composition-node IDs.");
    row++;
  }

  addNode({
    ...base("approval-gate","viewmodel","state_machine","Validation humaine",0,1100),
    states:["draft","awaiting-approval","approved","rejected"],initialState:"draft",terminalStates:["approved","rejected"],
    transitions:[{from:"draft",event:"submit",to:"awaiting-approval"},{from:"awaiting-approval",event:"approve",to:"approved"},{from:"awaiting-approval",event:"reject",to:"rejected"}]
  });
  addLoss(lossReport,"human-authority-provenance","high","data.pendingCase","A LeanUI state machine can display approval states but does not encode the MACLE approver authority, identity, provenance, revocation or decision evidence.");
  
  const primaryEntity=model.domain.entities.find(item=>item.id===model.data?.primaryEntityId)||model.domain.entities[0];
  if(primaryEntity){
    const formId="form-"+slug(primaryEntity.id);
    addNode({...base(formId,"view","form_builder","Saisie — "+primaryEntity.label,0,1350),title:"Saisie — "+primaryEntity.label,subtitle:"Projection du formulaire de dossier MACLE",layoutMode:"vertical",submitLabel:"Soumettre",resetLabel:"Réinitialiser",showProgressBar:false,showValidationSummary:true,allowPdfExport:false,allowDocxExport:false});
    const fieldIds=[];
    for(const [index,property] of (primaryEntity.properties||[]).filter(property=>!property.generated&&property.id!=="id").entries()){
      const fieldId="form-field-"+slug(property.id);
      addNode({...base(fieldId,"design","form_field",property.label||property.id,260+index*180,1350),fieldType:formType(property),fieldKey:property.id,label:property.label||property.id,required:Boolean(property.required),...(property.default!==undefined?{defaultValue:String(property.default)}:{}),...(property.values?.length?{options:property.values.map(String)}:{})});
      addEdge(fieldId,"field",formId,"fields");fieldIds.push(fieldId);
    }
    mappings.push({sourcePath:"domain.entities."+primaryEntity.id+".properties",targetNodeIds:[formId,...fieldIds],preserved:["field key","label","required flag","enum options"],lossy:["custom validation expressions","nested object schemas","MACLE property-level evidence"]});
  }

  const template=model.realizations.find(item=>item.adapter==="document.template")?.config?.template||"";
  const placeholders=[...template.matchAll(/\{\{([a-zA-Z0-9_.-]+)\}\}/g)].map(match=>match[1]);
  const reportId="report-document";
  addNode({...base(reportId,"view","report_document",model.offer.title,0,1650),title:model.offer.title,subtitle:model.offer.promise,author:"MACLE",pageSize:"a4",orientation:"portrait",themeHex:"#0f172a",showExportBar:true,showGroupControls:false,showSummaryBar:true});
  const bandId="report-band-detail";
  addNode({...base(bandId,"design","report_band","Synthèse validée",260,1650),bandKind:"detail",title:"Synthèse validée"});
  addEdge(bandId,"band",reportId,"bands");
  const reportFieldIds=[];
  for(const [index,key] of [...new Set(placeholders)].entries()){
    const id="report-field-"+slug(key);
    addNode({...base(id,"design","report_field",key,520+index*160,1650),fieldKind:"column",label:key,fieldName:key,format:"text"});
    addEdge(id,"part",bandId,"parts");reportFieldIds.push(id);
  }
  mappings.push({sourcePath:"realizations[adapter=document.template].config.template",targetNodeIds:[reportId,bandId,...reportFieldIds],preserved:["placeholder names","report identity"],lossy:["template text/layout","safe interpolation semantics","Markdown output format"]});
  addLoss(lossReport,"report-template-rendering","high","realizations[adapter=document.template].config.template","LeanUI report nodes are a document composition model, not the MACLE deterministic placeholder evaluator or its Markdown output contract.");

  const graph={title:"MACLE → LeanUI projection — "+model.offer.title,nodes,edges};
  const edgeErrors=validateProjectedEdges(graph);
  if(edgeErrors.length)throw new Error("Invalid projected SpecGraph edges: "+edgeErrors.join("; "));
  return {
    source:{dslVersion:model.dslVersion,offerId:model.offer.id,workspaceId:model.workspace.id},
    target:LEANUI_REFERENCE,
    executable:false,
    status:lossReport.some(item=>item.severity==="high")?"partial-with-losses":"partial",
    specGraph:graph,
    mappings,
    unprojectedConnections,
    lossReport
  };
}
