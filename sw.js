importScripts('events.js');
var C='dehqon-v2',A=['./','index.html','events.js','manifest.webmanifest','icon-192.png','icon-512.png','privacy.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});
self.addEventListener('periodicsync',function(e){if(e.tag==='dehqon-check')e.waitUntil(Promise.all(due(new Date(),1).map(function(d){return self.registration.showNotification(ntitle(d),{body:d.e.n,icon:'icon-192.png',badge:'icon-192.png',tag:'dehqon-'+d.e.t+d.df})})))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(l){return l.length?l[0].focus():clients.openWindow('./')}))});
