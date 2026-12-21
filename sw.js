var C="sales-shell-v2";
var ASSETS=["./manifest.json","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/apple-touch-icon-180.png","./icons/favicon-32.png"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();})); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);})); }).then(function(){return self.clients.claim();})); });
self.addEventListener("fetch",function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request).then(function(r){ var cp=r.clone(); caches.open(C).then(function(c){c.put("./index.html",cp);}); return r; })
      .catch(function(){ return caches.match("./index.html").then(function(r){ return r || new Response("<h1>لا يوجد اتصال</h1>",{headers:{"Content-Type":"text/html; charset=utf-8"}}); }); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){ return r || fetch(e.request); }));
});
