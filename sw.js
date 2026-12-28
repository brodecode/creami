const C="garden-3f5f56bykbesj",F=["./","app.webmanifest","phone.webmanifest","icon-180.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("garden-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
// a calendar entry the page wrote on this phone: never asked for over the net
if(u.pathname.includes("/spin/"))return e.respondWith(caches.open("spin").then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.redirect(registration.scope)));
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==="navigate"?caches.match("./"):Response.error())))});
