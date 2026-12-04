const CACHE="macle-workbench-0.3.2";
const SHELL=["./","./index.html","./style.css","./app.js","./model.mjs","./data.mjs","./example.json","./manifest.webmanifest","./assets/brand/macle-logo.jpeg","./assets/brand/macle-logo.svg","./assets/brand/macle-icon.svg","./studio.html","./studio.css","./studio.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{if(new URL(e.request.url).origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return response;})));});
