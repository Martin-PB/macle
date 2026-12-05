import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../", import.meta.url));
const mime = {
  ".html":"text/html; charset=utf-8",
  ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8",
  ".mjs":"text/javascript; charset=utf-8",
  ".json":"application/json; charset=utf-8",
  ".webmanifest":"application/manifest+json",
  ".png":"image/png",
  ".svg":"image/svg+xml"
};

test("consultant Studio edits an offer, runs a case, persists review and works offline", async () => {
  const server = createServer(async (req,res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      const relative = normalize(pathname.replace(/^\/+/,"") || "apps/workbench/index.html");
      if (relative.startsWith("..")) throw new Error("Invalid path");
      let path = join(root,relative);
      let info = await stat(path);
      if (info.isDirectory()) {
        path = join(path,"index.html");
        info = await stat(path);
      }
      if (!info.isFile()) throw new Error("Not a file");
      res.writeHead(200,{"content-type":mime[extname(path)] || "application/octet-stream"});
      res.end(await readFile(path));
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const address=server.address();
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage();
  const apiRequests=[];
  await page.route("https://api.example.test/**",async route=>{
    const request=route.request(),method=request.method();
    if(method==="OPTIONS"){
      await route.fulfill({status:204,headers:{
        "access-control-allow-origin":"*",
        "access-control-allow-methods":"POST, GET, OPTIONS",
        "access-control-allow-headers":"authorization,content-type"
      }});
      return;
    }
    const body=request.postDataJSON();
    apiRequests.push({url:request.url(),method,headers:request.headers(),body});
    await route.fulfill({status:201,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({...body,id:"api-case-"+apiRequests.length})});
  });
  const pageErrors=[],consoleMessages=[],failedRequests=[],badResponses=[];
  page.on("dialog",dialog=>dialog.accept());
  page.on("pageerror",error=>pageErrors.push(error.message));
  page.on("console",message=>{if(message.type()==="error")consoleMessages.push(message.text());});
  page.on("requestfailed",request=>failedRequests.push(request.url()+" :: "+(request.failure()?.errorText||"failed")));
  page.on("response",response=>{if(response.status()>=400)badResponses.push(response.status()+" "+response.url());});
  try {
    await page.goto("http://127.0.0.1:"+address.port+"/apps/workbench/offer-studio.html");
    const brand = await page.locator(".brand").evaluate(async element => {
      const crystal = element.querySelector(".brand-crystal");
      const wordmark = element.querySelector(".brand-wordmark");
      const alphaSummary = async source => {
        const response = await fetch(source);
        if (!response.ok) throw new Error("Brand SVG unavailable: " + source);
        const svg = await response.text();
        const payload = svg.split('href="')[1]?.split('"')[0];
        if (!payload?.startsWith("data:image/png;base64,")) throw new Error("Transparent PNG payload missing from " + source);
        const image = new Image();
        image.src = payload;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d", {willReadFrequently:true});
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0, opaque = 0;
        for (let index = 3; index < pixels.length; index += 4) {
          if (pixels[index] <= 16) transparent++;
          if (pixels[index] >= 240) opaque++;
        }
        return {transparent, opaque};
      };
      return {
        crystalSrc: crystal.getAttribute("src"),
        wordmarkSrc: wordmark.getAttribute("src"),
        crystalLoaded: crystal.complete && crystal.naturalWidth > 0,
        wordmarkLoaded: wordmark.complete && wordmark.naturalWidth > 0,
        crystalAlpha: await alphaSummary(crystal.getAttribute("src")),
        wordmarkAlpha: await alphaSummary(wordmark.getAttribute("src"))
      };
    });
    assert.ok(brand.crystalSrc.includes("macle-crystal-transparent.svg?v=0.3.10"));
    assert.ok(brand.wordmarkSrc.includes("macle-wordmark-transparent.svg?v=0.3.10"));
    assert.ok(brand.crystalLoaded && brand.wordmarkLoaded, "Crystal and wordmark SVGs must load: " + JSON.stringify(brand));
    assert.ok(brand.crystalAlpha.transparent > 1000, "Crystal background must be transparent: " + JSON.stringify(brand.crystalAlpha));
    assert.ok(brand.wordmarkAlpha.transparent > 1000, "Wordmark background must be transparent: " + JSON.stringify(brand.wordmarkAlpha));
    assert.ok((await page.locator('link[rel="icon"]').getAttribute("href")).includes("macle-icon-transparent.svg"));
    try { await page.locator("#offer-form").waitFor({timeout:12000}); }
    catch(error) {
      const body=await page.locator("body").innerText().catch(()=>"(body unavailable)");
      throw new Error("Studio did not initialize. body="+body+" pageErrors="+JSON.stringify(pageErrors)+" console="+JSON.stringify(consoleMessages)+" failedRequests="+JSON.stringify(failedRequests)+" badResponses="+JSON.stringify(badResponses));
    }
    assert.equal(await page.locator("html").getAttribute("data-theme"),"light","Le thème clair doit être initialisé par défaut");
    const themeButton=page.locator("#theme-toggle");
    assert.equal(await themeButton.getAttribute("aria-label"),"Mode sombre","Le bouton doit proposer le passage au thème sombre");
    await themeButton.click();
    assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","Le clic sur la lune doit activer le thème sombre");
    assert.equal(await themeButton.getAttribute("aria-pressed"),"true");
    assert.equal(await themeButton.getAttribute("aria-label"),"Mode clair");
    const darkSurfaces=await page.evaluate(()=>({
      page:getComputedStyle(document.documentElement).backgroundColor,
      header:getComputedStyle(document.querySelector(".studio-topbar")).backgroundColor,
      navigation:getComputedStyle(document.querySelector(".left-panel")).backgroundColor,
      editor:getComputedStyle(document.querySelector(".editor-card")).backgroundColor,
      inspector:getComputedStyle(document.querySelector(".inspector-panel")).backgroundColor
    }));
    for(const [surface,color] of Object.entries(darkSurfaces))
      assert.notEqual(color,"rgb(255, 255, 255)","La surface "+surface+" ne doit pas rester blanche en mode sombre");
    assert.equal(await page.evaluate(()=>localStorage.getItem("macle-studio-theme")),"dark","Le choix du thème doit être persisté");
    await page.reload();
    await page.locator("#offer-form").waitFor();
    assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","Le thème sombre doit survivre au rechargement");
    await page.locator("#theme-toggle").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"),"light","Le retour au thème clair doit fonctionner");
    assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"),"false");
    assert.equal(await page.evaluate(()=>localStorage.getItem("macle-studio-theme")),"light");
    assert.deepEqual(pageErrors,[],"Aucune erreur JavaScript ne doit survenir pendant le changement de thème");

    assert.equal(await page.locator('input[name="title"]').inputValue(),"Diagnostic et plan d'action");

    await page.locator('input[name="title"]').fill("Diagnostic test consultant");
    await page.locator("#offer-form button[type=submit]").click();
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")).offer.title),"Diagnostic test consultant");

    await page.locator('[data-section="domain"]').click();
    await page.locator("#entity-form").waitFor();
    const selectedEntityId=await page.locator("[data-select-entity]").inputValue();
    await page.locator('#entity-form input[name="label"]').fill("Dossier d'accompagnement");
    await page.locator("#entity-form button[type=submit]").click();
    assert.equal(await page.locator('#entity-form input[name="label"]').inputValue(),"Dossier d'accompagnement");
    const updatedEntity=await page.evaluate(id=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")).domain.entities.find(item=>item.id===id).label,selectedEntityId);
    assert.equal(updatedEntity,"Dossier d'accompagnement");
    await page.locator('[data-action="add-property"]').click();
    const customPropertyId=await page.locator("[data-property-label]").last().getAttribute("data-property-label");
    await page.locator('[data-property-label="'+customPropertyId+'"]').fill("Secteur d’activité");
    await page.locator('[data-property-type="'+customPropertyId+'"]').selectOption("string");
    await page.locator('[data-action="add-relation"]').click();
    const customRelationId=await page.locator("[data-relation-label]").last().getAttribute("data-relation-label");
    await page.locator('[data-relation-label="'+customRelationId+'"]').fill("produit une synthèse");
    const domainState=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.ok(domainState.domain.relations.some(item=>item.id===customRelationId&&item.label==="produit une synthèse"));

    await page.locator('[data-section="architecture"]').click();
    await page.locator("#capability-form").waitFor();
    await page.locator('[data-action="add-capability"]').click();
    await page.locator("#capability-form").waitFor();
    const customCapabilityId=await page.locator('#capability-form input[name="id"]').inputValue();
    await page.locator('#capability-form input[name="label"]').fill("Gestion des missions");
    await page.locator('#capability-form input[name="category"]').fill("delivery");
    await page.locator('#capability-form textarea[name="inputs"]').fill("mission | application/json | single");
    await page.locator('#capability-form textarea[name="outputs"]').fill("mission-result | application/json | single");
    await page.locator('[data-action="save-capability"]').click();
    await page.locator('[data-action="add-realization"]').click();
    await page.locator("#realization-form").waitFor();
    const customRealizationId=await page.locator('#realization-form input[name="id"]').inputValue();
    await page.locator('#realization-form input[name="label"]').fill("Stockage SQL des missions");
    await page.locator('#realization-form select[name="adapter"]').selectOption("data.sql");
    await page.locator('#realization-form select[name="protocol"]').selectOption("sql.query");
    await page.locator('#realization-form textarea[name="config"]').fill('{"queryId":"save-mission"}');
    await page.locator('[data-action="save-realization"]').click();
    await page.locator('[data-action="add-resource"]').click();
    await page.locator("#resource-form").waitFor();
    await page.locator('#resource-form input[name="id"]').fill("consultant-db");
    await page.locator('#resource-form input[name="label"]').fill("Base dossiers du consultant");
    await page.locator('#resource-form input[name="type"]').fill("http.origin");
    await page.locator('#resource-form textarea[name="config"]').fill('{"baseUrl":"https://api.example.test"}');
    await page.locator('#resource-form textarea[name="secretRefs"]').fill('{"bearerToken":"vault://consultant/api-token"}');
    await page.locator('[data-action="save-resource"]').click();
    await page.locator('#realization-form select[name="resourceRef"]').selectOption("consultant-db");
    await page.locator('[data-action="save-realization"]').click();
    const authoringState=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.ok(authoringState.capabilities.some(item=>item.id===customCapabilityId&&item.label==="Gestion des missions"));
    assert.ok(authoringState.realizations.some(item=>item.id===customRealizationId&&item.adapter==="data.sql"&&item.config.resourceRef==="consultant-db"));
    assert.ok(authoringState.resources.some(item=>item.id==="consultant-db"&&item.type==="http.origin"&&item.secretRefs.bearerToken==="vault://consultant/api-token"));
    assert.ok(!JSON.stringify(authoringState).includes("session-only-token"));
    const caseStoreRealizationId=await page.evaluate(()=>{const model=JSON.parse(localStorage.getItem("macle-consultant-offer-model"));return model.composition.nodes.find(node=>node.id==="case-store").realization;});
    await page.locator("[data-select-realization]").selectOption(caseStoreRealizationId);
    await page.locator('#realization-form select[name="adapter"]').selectOption("http.json");
    await page.locator('#realization-form select[name="protocol"]').selectOption("https.request");
    await page.locator('#realization-form textarea[name="config"]').fill('{"method":"POST","path":"/v1/dossiers","inputPort":"record","outputPort":"stored","authSecretKey":"bearerToken"}');
    await page.locator('#realization-form select[name="resourceRef"]').selectOption("consultant-db");
    await page.locator('[data-action="save-realization"]').click();
    await page.locator('[data-action="allow-resource-origin"]').click();
    await page.locator('[data-action="manage-resource-secrets"]').click();
    await page.locator('#resource-secrets-dialog input[data-secret-ref="vault://consultant/api-token"]').fill("session-only-token");
    await page.locator('#resource-secrets-dialog button[type="submit"]').click();
    const localSecretsCheck=await page.evaluate(()=>({model:localStorage.getItem("macle-consultant-offer-model"),policy:localStorage.getItem("macle-consultant-runtime-allowed-origins")}));
    assert.ok(!localSecretsCheck.model.includes("session-only-token"));
    assert.ok(JSON.parse(localSecretsCheck.policy).includes("https://api.example.test"));
    await page.locator("#node-form").waitFor();
    const beforeNodes=await page.locator(".node-card").count();
    await page.locator('#node-form input[name="id"]').fill("manual-component");
    await page.locator('#node-form select[name="realization"]').selectOption("builtin-rules");
    await page.locator('#node-form button[type="submit"]').click();
    assert.equal(await page.locator(".node-card").count(),beforeNodes+1);
    await page.locator('#connection-form select[name="fromNode"]').selectOption("case-store");
    await page.locator('#connection-form select[name="fromPort"]').selectOption("stored");
    await page.locator('#connection-form select[name="toNode"]').selectOption("manual-component");
    await page.locator('#connection-form select[name="toPort"]').selectOption("case");
    await page.locator('#connection-form button[type="submit"]').click();

    await page.locator('[data-section="practice"]').click();
    await page.locator('[data-step-uses="check"]').selectOption(["rules","manual-component"]);
    await page.locator('[data-step-next="check"]').selectOption(["calculate","review"]);
    const practiceState=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    const decisionStep=practiceState.practice.processes[0].steps.find(item=>item.id==="check");
    assert.deepEqual(decisionStep.uses,["rules","manual-component"]);
    assert.deepEqual(decisionStep.next,["calculate","review"]);
    // The added demo node is intentionally unconnected; keep only the executable rules node for dossier execution.
    await page.locator('[data-step-uses="check"]').selectOption(["rules"]);
    await page.locator(".process-plan-status.is-pending").waitFor();
    await page.locator('[data-process-route="check"]').selectOption("review");
    await page.locator(".process-plan-status.is-ready").waitFor();
    const plannedSteps=await page.locator(".process-plan-list li span").allTextContents();
    assert.deepEqual(plannedSteps,["Recueillir la demande","Enregistrer le dossier","Vérifier la complétude","Examiner et valider","Produire le rapport"]);

    await page.locator('[data-step-transition-mode="check"]').selectOption("guarded");
    await page.locator('[data-transition-kind="check"][data-index="0"]').selectOption("guarded");
    await page.locator('[data-transition-path="check"][data-index="0"]').fill("outputs.rules.result.complete");
    await page.locator('[data-transition-op="check"][data-index="0"]').selectOption("eq");
    await page.locator('[data-transition-value-type="check"][data-index="0"]').selectOption("boolean");
    await page.locator('[data-transition-value="check"][data-index="0"]').fill("true");
    await page.locator('[data-transition-kind="check"][data-index="1"]').selectOption("guarded");
    await page.locator('[data-transition-path="check"][data-index="1"]').fill("outputs.rules.result.complete");
    await page.locator('[data-transition-op="check"][data-index="1"]').selectOption("eq");
    await page.locator('[data-transition-value-type="check"][data-index="1"]').selectOption("boolean");
    await page.locator('[data-transition-value="check"][data-index="1"]').fill("false");
    const guardedState=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.deepEqual(guardedState.practice.processes[0].steps.find(item=>item.id==="check").transitions,[
      {to:"calculate",when:{path:"outputs.rules.result.complete",op:"eq",value:true}},
      {to:"review",when:{path:"outputs.rules.result.complete",op:"eq",value:false}}
    ]);
    await page.locator('[data-step-transition-mode="check"]').selectOption("manual");
    assert.deepEqual((await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")))).practice.processes[0].steps.find(item=>item.id==="check").next,["calculate","review"]);

    await page.locator('[data-section="cases"]').click();
    await page.locator("#case-form").waitFor();
    await page.locator('#case-form input[name="property-5"]').waitFor();
    await page.locator('#case-form input[name="client-name"]').fill("Atelier du Test");
    await page.locator('#case-form textarea[name="context"]').fill("Clarifier les responsabilités et les priorités.");
    await page.locator('#case-form input[name="property-5"]').fill("Services");
    await page.locator('#case-form button[type="submit"]').click();
    await page.locator(".case-pending").waitFor({timeout:10000}).catch(async error=>{
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
      const inspector=await page.locator("#inspector").innerText().catch(()=>"");
      throw new Error("Process did not pause. runtime="+inspector+" state="+JSON.stringify({pendingCase:state.data.pendingCase,pendingProcessState:state.data.pendingProcessState})+" cause="+error.message);
    });
    if(await page.locator("[data-pending-route]").count()){
      await page.locator("[data-pending-route]").selectOption("calculate");
      await page.locator('[data-action="continue-case-branch"]').click();
    }
    await page.locator(".case-pending pre").waitFor();
    assert.match(await page.locator(".case-pending pre").textContent(),/Atelier du Test/);
    assert.equal(apiRequests.length,1);
    assert.equal(apiRequests[0].url,"https://api.example.test/v1/dossiers");
    assert.equal(apiRequests[0].headers.authorization,"Bearer session-only-token");
    assert.equal(apiRequests[0].body["client-name"],"Atelier du Test");
    assert.ok(!JSON.stringify(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).includes("session-only-token"));
    const pausedProcess=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.deepEqual(pausedProcess.data.pendingProcessState.completedSteps,["intake","store","check","calculate","summarize"]);
    assert.ok(pausedProcess.data.pendingProcessState.outputs.summary.draft.includes("Atelier du Test"));
    await page.locator('[data-action="approve-case"]').click();
    await page.locator(".report-preview").waitFor();
    assert.match(await page.locator(".report-preview").textContent(),/Synthèse validée/);

    const afterApproval=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.equal(afterApproval.data.records.cases.length,1);
    assert.equal(afterApproval.data.records.reports.length,1);
    assert.equal(afterApproval.data.records.cases[0].status,"valide");

    await page.locator('#case-form input[name="client-name"]').fill("Atelier refusé");
    await page.locator('#case-form textarea[name="context"]').fill("Dossier de test refusé.");
    await page.locator('#case-form input[name="property-5"]').fill("Conseil");
    await page.locator('#case-form button[type="submit"]').click();
    await page.locator(".case-pending").waitFor();
    if(await page.locator("[data-pending-route]").count()){
      await page.locator("[data-pending-route]").selectOption("calculate");
      await page.locator('[data-action="continue-case-branch"]').click();
    }
    await page.locator(".case-pending pre").waitFor();
    await page.locator('[data-action="reject-case"]').click();
    const afterRejection=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.equal(afterRejection.data.records.cases.length,2);
    assert.equal(afterRejection.data.records.reports.length,1);
    assert.equal(afterRejection.data.records.cases[1].status,"refuse");
    assert.equal(apiRequests.length,2);
    assert.equal(apiRequests[1].headers.authorization,"Bearer session-only-token");

    await page.evaluate(async()=>{await navigator.serviceWorker.ready;return true;});
    await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller),null,{timeout:10000}).catch(()=>{});
    await page.reload();
    await page.locator("#offer-form").waitFor();
    await page.context().setOffline(true);
    await page.reload();
    await page.locator("#offer-form").waitFor({timeout:10000});
    const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.equal(persisted.data.records.cases.length,2);
    assert.equal(persisted.data.records.reports.length,1);
    assert.deepEqual(pageErrors,[]);
  } finally {
    await page.context().setOffline(false).catch(()=>{});
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
});
