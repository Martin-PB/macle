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
  const pageErrors=[];
  page.on("pageerror",error=>pageErrors.push(error.message));
  try {
    await page.goto("http://127.0.0.1:"+address.port+"/apps/workbench/offer-studio.html");
    await page.locator("#offer-form").waitFor();
    assert.equal(await page.locator('input[name="title"]').inputValue(),"Diagnostic et plan d'action");

    await page.locator('input[name="title"]').fill("Diagnostic test consultant");
    await page.locator("#offer-form button[type=submit]").click();
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")).offer.title),"Diagnostic test consultant");

    await page.locator('[data-section="domain"]').click();
    await page.locator("#entity-form").waitFor();
    await page.locator('input[name="label"]').fill("Dossier d'accompagnement");
    await page.locator("#entity-form button[type=submit]").click();
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")).domain.entities[0].label),"Dossier d'accompagnement");

    await page.locator('[data-section="architecture"]').click();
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

    await page.locator('[data-section="cases"]').click();
    await page.locator("#case-form").waitFor();
    await page.locator('#case-form input[name="client-name"]').fill("Atelier du Test");
    await page.locator('#case-form textarea[name="context"]').fill("Clarifier les responsabilités et les priorités.");
    await page.locator('#case-form button[type="submit"]').click();
    await page.locator(".case-pending").waitFor();
    assert.match(await page.locator(".case-pending pre").textContent(),/Atelier du Test/);
    await page.locator('[data-action="approve-case"]').click();
    await page.locator(".report-preview").waitFor();
    assert.match(await page.locator(".report-preview").textContent(),/Synthèse validée/);

    const afterApproval=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.equal(afterApproval.data.records.cases.length,1);
    assert.equal(afterApproval.data.records.reports.length,1);
    assert.equal(afterApproval.data.records.cases[0].status,"validé");

    await page.locator('#case-form input[name="client-name"]').fill("Atelier refusé");
    await page.locator('#case-form textarea[name="context"]').fill("Dossier de test refusé.");
    await page.locator('#case-form button[type="submit"]').click();
    await page.locator(".case-pending").waitFor();
    await page.locator('[data-action="reject-case"]').click();
    const afterRejection=await page.evaluate(()=>JSON.parse(localStorage.getItem("macle-consultant-offer-model")));
    assert.equal(afterRejection.data.records.cases.length,2);
    assert.equal(afterRejection.data.records.reports.length,1);
    assert.equal(afterRejection.data.records.cases[1].status,"refusé");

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
