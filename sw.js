/* lograr.live is the website now (GitHub Pages); the old web app moved into the phone apps. Browsers that installed the
   web app's offline cache fetch /sw.js on their next visit and get this, which clears the cache, removes itself and
   reloads open tabs onto the website. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){return caches.delete(k)}))})
    .then(function(){return self.registration.unregister()})
    .then(function(){return self.clients.matchAll({type:"window"})})
    .then(function(tabs){tabs.forEach(function(t){t.navigate(t.url)})}));
});
