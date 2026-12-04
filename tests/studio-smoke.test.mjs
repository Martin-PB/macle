import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {extname,join,normalize} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";

const root=join(fileURLToPath(new URL("../apps/workbench/",import.meta.url)));
const mime={".svg":"image/svg+xml", ".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    const relative=normalize(pathname.replace(/^\/+/, "")||"studio.html");
    if(relative.startsWith(".."))throw Error("Invalid path");
    const path=join(root,relative);
    if(!(await stat(path)).isFile())throw Error("Not a file");
    res.writeHead(200,{"content-type":mime[extname(path)]||"application/octet-stream"});
    res.end(await readFile(path));
  }catch{res.writeHead(404);res.end("Not found");}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const address=server.address();
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({acceptDownloads:true});
const pageErrors=[];
const consoleErrors=[];
const failedResponses=[];
page.on("pageerror",error=>pageErrors.push(error.message));
page.on("console",message=>{if(message.type()==="error")consoleErrors.push(message.text());});
page.on("response",response=>{if(response.status()>=400)failedResponses.push(response.status()+" "+response.url());});
try{
  await page.goto(`http://127.0.0.1:${address.port}/studio.html`);
  await page.waitForTimeout(1200);
  const brandLayout=await page.locator(".brand").evaluate(el=>{
    const crystal=el.querySelector(".brand-crystal"),wordmark=el.querySelector(".brand-wordmark"),label=el.querySelector(".brand-context");
    const box=node=>{const r=node.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
    const c=box(crystal),w=box(wordmark),st=box(label);
    return {crystalLoaded:crystal.complete&&crystal.naturalWidth>0,wordmarkLoaded:wordmark.complete&&wordmark.naturalWidth>0,crystal:c,wordmark:w,studio:st,label:label.textContent.trim(),brand:box(el)};
  });
  assert.ok(brandLayout.crystalLoaded,"Le cristal autonome doit être chargé");
  assert.ok(brandLayout.wordmarkLoaded,"Le mot MACLE autonome doit être chargé");
  assert.ok(brandLayout.crystal.width>0&&brandLayout.crystal.height>0,"Le cristal doit être visible");
  assert.ok(brandLayout.wordmark.width>0&&brandLayout.wordmark.height>0,"Le mot MACLE doit être visible");
  assert.ok(brandLayout.crystal.left>=brandLayout.brand.left-1&&brandLayout.crystal.right<=brandLayout.brand.right+1,"Le cristal ne doit pas être rogné horizontalement");
  assert.ok(brandLayout.crystal.top>=brandLayout.brand.top-1&&brandLayout.crystal.bottom<=brandLayout.brand.bottom+1,"Le cristal ne doit pas être rogné verticalement");
  assert.ok(brandLayout.studio.top>=brandLayout.wordmark.bottom-1,"STUDIO doit se trouver sous MACLE");
  const wordmarkCenter=(brandLayout.wordmark.left+brandLayout.wordmark.right)/2;
  const studioCenter=(brandLayout.studio.left+brandLayout.studio.right)/2;
  assert.ok(Math.abs(wordmarkCenter-studioCenter)<=1,"STUDIO doit être centré par rapport au mot MACLE seul");
  assert.equal(brandLayout.label,"STUDIO");

  const inspectAlpha=async src=>page.evaluate(async source=>{
    const image=new Image();image.src=source;await image.decode();
    const canvas=document.createElement("canvas");canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const context=canvas.getContext("2d",{willReadFrequently:true});context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;
    let minX=canvas.width,minY=canvas.height,maxX=-1,maxY=-1,opaque=0;
    for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
      const alpha=pixels[(y*canvas.width+x)*4+3];
      if(alpha>16){opaque++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
    }
    return {width:canvas.width,height:canvas.height,opaque,minX,minY,maxX,maxY,
      corners:[pixels[3],pixels[(canvas.width-1)*4+3],pixels[((canvas.height-1)*canvas.width)*4+3],pixels[(canvas.width*canvas.height-1)*4+3]]};
  },src);
  const crystalAlpha=await inspectAlpha("/assets/brand/macle-crystal-transparent.svg");
  const wordmarkAlpha=await inspectAlpha("/assets/brand/macle-wordmark-transparent.svg");
  assert.ok(crystalAlpha.opaque>100,"Le cristal doit contenir des pixels visibles");
  assert.ok(wordmarkAlpha.opaque>100,"Le lettrage MACLE doit contenir des pixels visibles");
  assert.ok(crystalAlpha.corners.every(alpha=>alpha<16),"Le fond du cristal doit être transparent sur les quatre coins");
  assert.ok(wordmarkAlpha.corners.every(alpha=>alpha<16),"Le fond du lettrage doit être transparent sur les quatre coins");
  assert.ok(crystalAlpha.minY>2&&crystalAlpha.maxY<crystalAlpha.height-3,"Le cristal complet doit tenir dans son viewBox sans rognage vertical");
  assert.ok(wordmarkAlpha.minY>2&&wordmarkAlpha.maxY<wordmarkAlpha.height-3,"Le lettrage complet doit tenir dans son viewBox sans rognage vertical");
  assert.ok(await page.locator('link[rel="icon"]').getAttribute("href").then(href=>href.includes("macle-icon-transparent.svg")),"Le favicon doit utiliser le cristal détouré");

  const contrastAudit=()=>page.evaluate(()=>{
    const rgb=value=>{const m=value.match(/[\d.]+/g);return m?m.slice(0,3).map(Number):null;};
    const luminance=value=>{const c=rgb(value);if(!c)return 0;const v=c.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2];};
    const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
    const background=el=>{for(let node=el;node;node=node.parentElement){const value=getComputedStyle(node).backgroundColor;const m=value.match(/[\d.]+/g);if(m&&Number(m[3]??1)>.01)return value;}return "rgb(255,255,255)";};
    const selectors=[".workspace-title",".canvas-heading h1",".mode.active",".tree-item.selected",".preview-welcome h2",".preview-welcome p",".quiet-button",".primary-button",".inspector-field",".inspector-field input",".panel-kicker",".block-label",".validation-good"];
    return selectors.map(selector=>{const el=document.querySelector(selector);if(!el)return {selector,missing:true};const style=getComputedStyle(el);return {selector,ratio:ratio(style.color,background(el)),color:style.color,background:background(el)};});
  });

  const visibleTextAudit=()=>page.evaluate(()=>{
    const components=value=>{const m=value.match(/[\d.]+/g);return m?m.slice(0,4).map(Number):null;};
    const luminance=value=>{const c=components(value);if(!c)return 0;const v=c.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2];};
    const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
    const opaqueBackground=el=>{for(let node=el;node;node=node.parentElement){const value=getComputedStyle(node).backgroundColor,m=components(value);if(m&&Number(m[3]??1)>=.99)return {value,node};}return {value:getComputedStyle(document.documentElement).backgroundColor,node:document.documentElement};};
    const failures=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode,text=node.nodeValue.trim(),el=node.parentElement;
      if(!text||!el)continue;
      const style=getComputedStyle(el),rect=el.getBoundingClientRect();
      if(style.display==="none"||style.visibility==="hidden"||Number(style.opacity)===0||rect.width===0||rect.height===0)continue;
      const bg=opaqueBackground(el);let foreground=style.color;
      if(document.documentElement.dataset.theme==="dark"&&bg.node===document.documentElement){
        const c=components(foreground);if(c)foreground="rgb("+(255-c[0])+","+(255-c[1])+","+(255-c[2])+")";
      }
      const size=parseFloat(style.fontSize),weight=parseInt(style.fontWeight,10)||400,minimum=size>=24||(size>=18&&weight>=700)?3:4.5;
      const value=ratio(foreground,bg.value);
      if(value+0.01<minimum)failures.push({text:text.slice(0,55),selector:el.tagName.toLowerCase()+"."+String(el.className?.baseVal||el.className||"").toString().trim().replace(/\s+/g,"."),ratio:Number(value.toFixed(2)),minimum,foreground,background:bg.value});
    }
    return failures.slice(0,50);
  });

  const lightTextFailures=await visibleTextAudit();
  assert.deepEqual(lightTextFailures,[],"Contraste de tous les textes visibles insuffisant en mode clair : "+JSON.stringify(lightTextFailures));
  const lightAudit=await contrastAudit();
  assert.ok(lightAudit.every(item=>!item.missing&&item.ratio>=4.5),"Contraste WCAG AA insuffisant en mode clair : "+JSON.stringify(lightAudit.filter(item=>item.missing||item.ratio<4.5)));
  await page.getByRole("button",{name:"Mode sombre"}).click();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","Le mode sombre doit s'activer");
  assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"),"true");
  const darkTextFailures=await visibleTextAudit();
  assert.deepEqual(darkTextFailures,[],"Contraste de tous les textes visibles insuffisant en mode sombre : "+JSON.stringify(darkTextFailures));
  const darkAudit=await contrastAudit();
  assert.ok(darkAudit.every(item=>!item.missing&&item.ratio>=4.5),"Contraste WCAG AA insuffisant en mode sombre : "+JSON.stringify(darkAudit.filter(item=>item.missing||item.ratio<4.5)));
  await page.reload();
  await page.locator("#canvas .preview-component").first().waitFor();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","Le thème sombre doit être mémorisé après rechargement");
  await page.getByRole("button",{name:"Mode clair"}).click();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"light","Le retour au mode clair doit fonctionner");
  assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"),"false");

  assert.equal(await page.locator(".brand-crystal").count(),1);
  assert.equal(await page.locator(".brand-wordmark").count(),1);
  await page.locator(".brand").click();
  await page.locator("#canvas .preview-component").first().waitFor();
  assert.ok(await page.locator("#canvas .preview-component").count()>0,
    "Le Studio doit afficher les composants. Canvas: "+await page.locator("#canvas").innerText()+"; page errors: "+pageErrors.join(" | ")+"; console: "+consoleErrors.join(" | ")+"; HTTP: "+failedResponses.join(" | "));
  assert.equal(await page.locator("#tree .tree-item").count(),4,"Les objets métier doivent être affichés et sélectionnables");

  await page.getByRole("button",{name:"Guide"}).click();
  assert.equal(await page.locator("#help-dialog").evaluate(el=>el.open),true,"Le guide doit s'ouvrir");
  await page.getByRole("button",{name:"Fermer"}).click();
  assert.equal(await page.locator("#help-dialog").evaluate(el=>el.open),false,"Le guide doit se fermer");

  await page.getByRole("tab",{name:"Processus"}).click();
  await page.locator('#tree [data-action="select-process"]').click();
  const beforeSteps=await page.locator("#tree .tree-child").count();
  await page.locator('#tree [data-action="add-step"]').click();
  assert.equal(await page.locator("#tree .tree-child").count(),beforeSteps+1,"Ajouter une étape doit modifier l'arbre");
  await page.locator('#inspector [data-edit="label"]').fill("Étape smoke test");
  await page.locator("#inspector").click();
  await page.getByText("Étape smoke test",{exact:true}).first().waitFor();
  await page.locator('#inspector [data-edit="kind"]').selectOption("decision");
  await page.locator('#inspector [data-edit="actor"]').fill("Responsable métier");
  await page.locator("#inspector").click();
  await page.locator('#inspector [data-edit="operation"]').fill("Évaluer les critères");
  await page.locator("#inspector").click();
  await page.locator('#inspector [data-edit="decisionQuestion"]').fill("Faut-il poursuivre ?");
  await page.locator("#inspector").click();
  await page.locator("#inspector [data-edit-guards]").fill("Critère explicite");
  await page.locator("#inspector").click();
  await page.locator('#inspector [data-edit-array="reads"]').selectOption("expertise-need");
  await page.locator('#inspector [data-edit-array="next"]').selectOption("receive");
  const processState=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-workbench-model")));
  const smokeStep=processState.processes[0].steps.find(step=>step.label==="Étape smoke test");
  assert.equal(smokeStep.kind,"decision");
  assert.equal(smokeStep.decisionQuestion,"Faut-il poursuivre ?");
  assert.deepEqual(smokeStep.guards,["Critère explicite"],JSON.stringify(smokeStep));
  assert.deepEqual(smokeStep.reads,["expertise-need"]);
  assert.deepEqual(smokeStep.next,["receive"]);

  await page.getByRole("tab",{name:"Domaine"}).click();
  await page.locator('#tree [data-action="add-object"]').click();
  await page.locator('#inspector [data-action="add-property"]').click();
  assert.equal(await page.locator("#inspector [data-property]").count(),1,"Ajouter une propriété doit produire un champ éditable");
  await page.locator('#inspector [data-property="0"]').fill("Champ de test");
  await page.locator("#inspector").click();
  assert.equal(await page.locator('#inspector [data-property="0"]').inputValue(),"Champ de test");
  await page.locator('#inspector [data-property-type="0"]').selectOption("enum");
  await page.locator('#inspector [data-property-values="0"]').fill("faible, normal, élevé");
  await page.locator('#inspector [data-property-required="0"]').check();
  await page.locator('#inspector [data-action="add-property"]').click();
  await page.locator('#inspector [data-property-type="1"]').selectOption("reference");
  await page.locator('#inspector [data-property-target="1"]').selectOption("organization");
  await page.locator('#inspector [data-action="add-relation"]').click();
  assert.equal(await page.locator("#inspector .relation-editor").count(),1,"Une relation doit être ajoutée et affichée");
  await page.locator("#inspector [data-relation-label]").fill("est associé à");
  await page.locator("#inspector").click();
  await page.locator("#inspector [data-relation-cardinality]").selectOption("many-to-many");
  const relationId=await page.locator("#inspector [data-relation-cardinality]").getAttribute("data-relation-cardinality");
  assert.equal(await page.locator("#inspector [data-relation-cardinality]").inputValue(),"many-to-many");
  await page.locator('#inspector [data-action="remove-relation"]').click();
  assert.equal(await page.locator("#inspector .relation-editor").count(),0,"Une relation doit pouvoir être supprimée");

  await page.getByRole("tab",{name:"Vues"}).click();
  await page.locator('#tree [data-action="add-view"]').click();
  await page.locator("#add-component").click();
  assert.equal(await page.locator("#canvas .preview-component").count(),1,"Ajouter un bloc doit l'afficher dans l'aperçu");
  await page.locator('#inspector [data-edit="label"]').fill("Chronologie de test");
  await page.locator("#inspector").click();
  await page.locator('#inspector [data-edit="type"]').selectOption("process-timeline");
  await page.locator('#inspector [data-edit="process"]').selectOption("qualify-match-need");
  await page.getByText("Voir le processus ↗",{exact:true}).waitFor();
  await page.locator("#add-component").click();
  const componentOrderBefore=await page.locator("#tree .tree-child[data-action='select-component']").allTextContents();
  await page.locator('#inspector [data-action="move-up"]').click();
  const componentOrderAfter=await page.locator("#tree .tree-child[data-action='select-component']").allTextContents();
  assert.notDeepEqual(componentOrderAfter,componentOrderBefore,"Les blocs doivent pouvoir être réordonnés");
  await page.locator('#inspector [data-action="remove-component"]').click();
  assert.equal(await page.locator("#canvas .preview-component").count(),1,"Un bloc doit pouvoir être supprimé");

  await page.getByRole("tab",{name:"Domaine"}).click();
  await page.locator('#tree [data-action="select-object"][data-id="expertise-need"]').click();
  await page.getByRole("tab",{name:"Vues"}).click();
  await page.locator('#tree [data-action="select-view"][data-id="network-overview"]').click();
  await page.locator('#canvas [data-component="needs-list"] [data-action="record-add"]').click();
  await page.locator('.record-form input[name="title"]').fill("Smoke test - demande");
  await page.locator('.record-form textarea[name="description"]').fill("Vérification du parcours réel de création.");
  await page.locator('.record-form select[name="urgency"]').selectOption("normale");
  await page.locator('.record-form select[name="status"]').selectOption("nouveau");
  await page.locator('.record-form select[name="requester"]').selectOption("org-atelier-nord");
  await page.locator('.record-form button[type="submit"]').click();
  await page.getByText("Smoke test - demande",{exact:true}).waitFor();

  await page.locator('#canvas [data-component="needs-list"] [data-action="record-edit"]').last().click();
  await page.locator('.record-form input[name="title"]').fill("Smoke test - modifié");
  await page.locator('.record-form button[type="submit"]').click();
  await page.getByText("Smoke test - modifié",{exact:true}).waitFor();

  page.once("dialog",dialog=>dialog.accept());
  await page.locator('#canvas [data-component="needs-list"] [data-action="record-delete"]').last().click();
  await page.getByText("Smoke test - modifié",{exact:true}).waitFor({state:"detached"});

  const downloadPromise=page.waitForEvent("download");
  await page.getByRole("button",{name:/Exporter le modèle/}).click();
  const download=await downloadPromise;
  assert.match(download.suggestedFilename(),/\.macle\.json$/,"L'export doit produire un fichier modèle JSON");

  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-workbench-model")));
  assert.ok(saved.domain.objects.some(o=>o.label==="Nouvel objet"),"Les objets créés doivent être persistés");
  await page.getByRole("button",{name:"Importer"}).click();
  await page.locator("#import-file").setInputFiles({name:"reimport.macle.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(saved))});
  await page.waitForTimeout(150);
  const imported=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-workbench-model")));
  assert.deepEqual(imported,saved,"L'import doit restaurer le modèle et ses données");
  await page.reload();
  await page.locator("#canvas .preview-component").first().waitFor();
  const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-workbench-model")));
  assert.ok(persisted.domain.objects.some(o=>o.label==="Nouvel objet"),"Les changements doivent survivre au rechargement");

  assert.deepEqual(pageErrors,[],"Aucune erreur JavaScript ne doit survenir pendant les parcours");
  console.log("Studio browser smoke tests: guide, navigation, properties, relations, process decisions/transitions, view bindings/order/removal, record CRUD, import/export and persistence passed.");
} finally {
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
