const CACHE="macle-workbench-0.4.8";
const SHELL=[
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./model.mjs",
  "./data.mjs",
  "./example.json",
  "./manifest.webmanifest",
  "./assets/brand/macle-crystal-transparent.svg?v=0.3.10",
  "./assets/brand/macle-wordmark-transparent.svg?v=0.3.10",
  "./assets/brand/macle-icon-transparent.svg?v=0.3.10",
  "./assets/brand/macle-logo.svg",
  "./studio.html",
  "./studio.css",
  "./studio.js",
  "./offer-studio.html",
  "./offer-studio.css",
  "./offer-studio.js",
  "../../dsl/validate.mjs",
  "../../tools/macle-runtime.mjs",
  "../../examples/adapters/http-json.mjs",
  "../../dsl/examples/consultant-diagnostic.macle.json",
  "../../dsl/schema/offer-dsl-0.1.0.schema.json"
];

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys
      .filter(key=>key.startsWith("macle-workbench-")&&key!==CACHE)
      .map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;

  const isDocument=request.mode==="navigate"||request.destination==="document"||/\.html?$/.test(url.pathname);
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(isDocument){
      try{
        const response=await fetch(request);
        if(response.ok)await cache.put(request,response.clone());
        return response;
      }catch(error){
        const cached=await cache.match(request)||await cache.match("./offer-studio.html")||await cache.match("./studio.html")||await cache.match("./index.html");
        if(cached)return cached;
        throw error;
      }
    }

    const cached=await cache.match(request);
    if(cached)return cached;
    const response=await fetch(request);
    if(response.ok)await cache.put(request,response.clone());
    return response;
  })());
});
