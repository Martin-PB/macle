import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const root=new URL("../apps/workbench/",import.meta.url);
const [html,js,css,sw,data,manifest,crystal,wordmark,icon]=await Promise.all([
  "studio.html","studio.js","studio.css","service-worker.js","data.mjs","manifest.webmanifest",
  "assets/brand/macle-crystal-transparent.svg","assets/brand/macle-wordmark-transparent.svg","assets/brand/macle-icon-transparent.svg"
].map(path=>readFile(new URL(path,root),"utf8")));

assert.match(html,/id="tree"/);
assert.match(html,/id="canvas"/);
assert.match(html,/id="inspector"/);
assert.match(html,/studio\\.css/);
assert.match(html,/studio\\.js/);
assert.match(html,/id="help-dialog"/);
assert.match(html,/id="theme-toggle"/);
assert.match(html,/prefers-color-scheme/);
assert.match(html,/id="help-button"/);
assert.match(js,/validateWorkbench/);
assert.match(js,/showModal/);
assert.match(js,/localStorage\\.setItem\\("macle-workbench-model"/);
assert.match(js,/data-component/);
assert.match(js,/data-edit-array/);
assert.match(js,/data-record-form/);
assert.match(js,/data-relation-cardinality/);
assert.match(js,/data-property-required/);
assert.match(js,/data-property-values/);
assert.match(js,/data-edit-guards/);
assert.match(js,/validateRecordCollection/);
assert.match(data,/export function createRecord/);
assert.doesNotMatch(js,/\\beval\\s*\\(|new Function\\s*\\(/);
assert.match(css,/\\.preview-component:focus-visible/);

const brandGenerator=await readFile(new URL("../scripts/brand/generate_transparent_svg.py",import.meta.url),"utf8");
assert.match(brandGenerator,/alpha = 255 - min\\(red, green, blue\\)/);
assert.match(brandGenerator,/output\\[x, y\\] = \\(red, green, blue, alpha\\)/);
assert.match(html,/macle-crystal-transparent\\.svg\\?v=0\\.3\\.10/);
assert.match(html,/macle-wordmark-transparent\\.svg\\?v=0\\.3\\.10/);
assert.match(html,/rel="icon" type="image\\/svg\\+xml"/);
assert.match(sw,/macle-workbench-0\\.4\\.2/);
for(const asset of [crystal,wordmark,icon]){
  assert.match(asset,/<image href="data:image\\/png;base64,/);
  assert.doesNotMatch(asset,/feColorMatrix|data:image\\/jpeg/);
}
assert.match(crystal,/viewBox="55 125 520 520"/);
assert.match(wordmark,/viewBox="560 180 800 360"/);
assert.match(sw,/macle-crystal-transparent\\.svg\\?v=0\\.3\\.10/);
assert.match(sw,/macle-wordmark-transparent\\.svg\\?v=0\\.3\\.10/);
assert.match(sw,/macle-icon-transparent\\.svg\\?v=0\\.3\\.10/);
assert.match(sw,/assets\\/brand\\/macle-logo\\.svg/);
assert.doesNotMatch(sw,/macle-logo-transparent\\.png/);
assert.match(html,/rel="icon"/);
const manifestData=JSON.parse(manifest);
assert.equal(manifestData.short_name,"MACLE");
assert.equal(manifestData.icons[0].src,"./assets/brand/macle-icon-transparent.svg?v=0.3.10");
assert.equal(manifestData.icons[0].type,"image/svg+xml");

assert.match(css,/\\.brand\\{display:grid;grid-template-columns:52px 150px/);
assert.match(css,/\\.brand-context\\{grid-column:2;grid-row:2;justify-self:center/);
assert.match(css,/\\.studio\\{height:calc\\(100vh - 92px\\)/);
assert.match(sw,/self\\.skipWaiting\\(\\)/);
assert.match(sw,/self\\.clients\\.claim\\(\\)/);
assert.match(sw,/request\\.mode==="navigate"/);
assert.match(sw,/cache\\.match\\(request\\)/);
assert.doesNotMatch(sw,/caches\\.match\\(request\\)/);
assert.match(js,/updateViaCache:"none"/);
assert.match(js,/THEME_STORAGE_KEY/);
assert.match(js,/applyTheme/);
assert.match(js,/prefers-color-scheme: dark/);
assert.match(css,/html\\[data-theme="dark"\\]/);
assert.doesNotMatch(css,/html\\[data-theme="dark"\\] body\\{filter:invert/);
assert.match(css,/--ink:#e8edf4/);
assert.doesNotMatch(css,/fonts\\.googleapis\\.com/);
const smoke=await readFile(new URL("./studio-smoke.test.mjs",import.meta.url),"utf8");
assert.match(smoke,/contrastAudit/);
assert.match(smoke,/inspectAlpha/);
assert.match(smoke,/Mode sombre/);

console.log("Studio interface: SVG brand transparency, dual themes and contrast contracts passed.");
