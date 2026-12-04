import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {extname,join,normalize} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";

const root=join(fileURLToPath(new URL("../apps/workbench/",import.meta.url)));
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json"};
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

  await page.getByRole("tab",{name:"Domaine"}).click();
  await page.locator('#tree [data-action="add-object"]').click();
  await page.locator('#inspector [data-action="add-property"]').click();
  assert.equal(await page.locator("#inspector [data-property]").count(),1,"Ajouter une propriété doit produire un champ éditable");
  await page.locator('#inspector [data-property="0"]').fill("Champ de test");
  await page.locator("#inspector").click();
  assert.equal(await page.locator('#inspector [data-property="0"]').inputValue(),"Champ de test");

  await page.getByRole("tab",{name:"Vues"}).click();
  await page.locator('#tree [data-action="add-view"]').click();
  await page.locator("#add-component").click();
  assert.equal(await page.locator("#canvas .preview-component").count(),1,"Ajouter un bloc doit l'afficher dans l'aperçu");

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
  await page.reload();
  await page.locator("#canvas .preview-component").first().waitFor();
  const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-workbench-model")));
  assert.ok(persisted.domain.objects.some(o=>o.label==="Nouvel objet"),"Les changements doivent survivre au rechargement");

  assert.deepEqual(pageErrors,[],"Aucune erreur JavaScript ne doit survenir pendant les parcours");
  console.log("Studio browser smoke tests: guide, navigation, domain editing, process editing, view composition, record CRUD, export and persistence passed.");
} finally {
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
