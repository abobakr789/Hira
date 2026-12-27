const VERSION="hira-v1581"
const DECKS="hira-decks"
const BOOKS="hira-books"
const FONTS="hira-fonts"
const TASMEE="hira-tasmee-1"
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"]
const CURRICULUM=/\/rest\/v1\/(units|lessons|learning_outcomes|lesson_outcomes|fw_domains|fw_axes|fw_standards|evidences|identity_tags|lesson_identity_links|success_criteria|lesson_book_texts|lesson_readers|game_items|reader_word_en)\b/
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(SHELL.map(u=>c.add(new Request(u,{cache:"reload"})))).then(async()=>{const r=await c.match("./index.html"),m=r&&/app-more\.js\?v=[0-9a-f]+/.exec(await r.text())
if(m)await c.add("./"+m[0]).catch(()=>{})})).then(()=>self.skipWaiting()))})
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION&&k!==DECKS&&k!==TASMEE&&k!==BOOKS&&k!==FONTS).map(k=>caches.delete(k)))).then(async()=>{const c=await caches.open(FONTS)
for(const r of await c.keys())if(/amiri-quran/.test(r.url)){try{const n=await fetch(r.url,{cache:"reload"})
if(n.ok)await c.put(r,n)}catch(e){}}}).catch(()=>{}).then(()=>self.clients.claim()))})
const networkFirst=async(req,key)=>{const cache=await caches.open(VERSION)
try{const res=await fetch(req,{cache:"no-cache"})
if(res.ok)cache.put(key||req,res.clone())
return res}catch(err){const hit=await cache.match(key||req)||await caches.match(key||req,{ignoreSearch:true})
if(hit)return hit
throw err}}
const appShell=(e,req)=>{const net=networkFirst(req,"./index.html")
e.waitUntil(net.catch(()=>{}))
e.respondWith((async()=>{const hit=await(await caches.open(VERSION)).match("./index.html")
if(!hit)return net
return Promise.race([net,new Promise(done=>setTimeout(()=>done(hit),3500))])})())}
const cacheFirst=async req=>{const cache=await caches.open(FONTS)
const hit=await cache.match(req,{ignoreVary:true})||await caches.match(req)
if(hit)return hit
const res=await fetch(req)
if(res.ok||res.type==="opaque")cache.put(req,res.clone())
return res}
const deckFile=async req=>{try{const res=await fetch(req)
if(res.ok){const c=await caches.open(DECKS)
if(await c.match(req,{ignoreSearch:true}))c.put(req.url.split("?")[0],res.clone())}return res}catch(err){const hit=await caches.match(req.url.split("?")[0],{ignoreSearch:true,cacheName:DECKS})
if(hit)return hit
throw err}}
self.addEventListener("fetch",e=>{const req=e.request
if(req.method!=="GET")return
const url=new URL(req.url)
if(url.origin===location.origin&&(url.pathname.includes("/resources/")||url.pathname.includes("/hiraa/presenter/"))&&!req.headers.has("range")&&!/\.(mp4|webm|mov|pdf|m4a)$/i.test(url.pathname)){e.respondWith(deckFile(req))
return}if(url.origin===location.origin&&(url.pathname.includes("/resources/")||url.pathname.includes("/art/madarij/audio/")||url.pathname.includes("/art/tasmee/")&&!/engine\.min\.js$/.test(url.pathname)))return
if(req.mode==="navigate"){const root=new URL(self.registration.scope).pathname
if(url.pathname===root||url.pathname===root+"index.html")appShell(e,req)
else e.respondWith(networkFirst(req))
return}if(url.origin===location.origin){e.respondWith(networkFirst(req))
return}if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)||url.hostname==="cdnjs.cloudflare.com"||url.hostname==="cdn.jsdelivr.net"){e.respondWith(cacheFirst(req))
return}if(url.hostname.endsWith(".supabase.co")&&CURRICULUM.test(url.pathname)){e.respondWith(networkFirst(req))
return}})
self.addEventListener("push",e=>{let d={}
try{d=e.data.json()}catch(err){}const ar=/[\u0600-\u06FF]/.test(d.title||"حراء")
e.waitUntil(self.registration.showNotification(d.title||"وصلك تنبيه جديد في حراء",{icon:"icon-192.png",badge:"icon-192.png",tag:d.id||"hiraa",dir:ar?"rtl":"ltr",lang:ar?"ar":"en",data:{link:d.link||"#/"}}))})
self.addEventListener("notificationclick",e=>{e.notification.close()
const l=String((e.notification.data||{}).link||"#/"),u=new URL("./"+(l[0]==="#"?l:"#/"),self.registration.scope).href
e.waitUntil(self.clients.matchAll({type:"window"}).then(async W=>{const w=W.find(x=>x.url.startsWith(self.registration.scope)&&!x.url.includes("/resources/"))
if(w){try{await w.focus()
w.postMessage({hiraaGo:l[0]==="#"?l:"#/"})
return}catch(err){}}return self.clients.openWindow(u)}))})