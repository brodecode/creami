const C="garden-1dfgtocg0sdri",F=["./","app.webmanifest","phone.webmanifest","icon-180.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil((async()=>{const n=f=>new Request(f,{cache:"reload"}),p=await fetch(n("./"));if(!p.ok||!(await p.clone().text()).includes('content="1dfgtocg0sdri"'))throw Error("not yet");const c=await caches.open(C);await c.addAll(F.slice(1).map(n));await c.put("./",p);await skipWaiting()})()));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("garden-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
// a calendar entry the page wrote on this phone: never asked for over the net
if(u.pathname.includes("/spin/"))return e.respondWith(caches.open("spin").then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.redirect(registration.scope)));
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==="navigate"?caches.match("./"):Response.error())))});
