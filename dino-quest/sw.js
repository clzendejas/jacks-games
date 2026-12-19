const CACHE='dino-quest-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "lilita-one-400.woff2", "nunito-700.woff2", "nunito-900.woff2", "art/bush.webp", "art/dead.webp", "art/dippy-back.webp", "art/dippy-side.webp", "art/egg.webp", "art/gate.webp", "art/ice.webp", "art/lava.webp", "art/mud.webp", "art/palm.webp", "art/pine.webp", "art/rex-back.webp", "art/rex-side.webp", "art/rock.webp", "art/skull.webp", "art/sky-ice.webp", "art/sky-jungle.webp", "art/sky-volcano.webp", "art/snow.webp", "art/snowrock.webp", "art/spike-back.webp", "art/spike-side.webp", "art/spire.webp", "art/terra-back.webp", "art/terra-side.webp", "art/tree.webp", "art/trixie-back.webp", "art/trixie-side.webp", "art/zip-back.webp", "art/zip-side.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Saved copy first when the network is slow; never hand a page back in place of a sound or image.
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(req,{ignoreSearch:true});
    const fresh=fetch(req).then(res=>{ if(res.ok) cache.put(req,res.clone()).catch(()=>{}); return res; });
    if(!hit){
      try{ return await fresh; }
      catch(err){ if(req.mode==='navigate'){ const page=await cache.match('index.html'); if(page) return page; } throw err; }
    }
    const quick=await Promise.race([fresh.catch(()=>null), new Promise(r=>setTimeout(()=>r(null),2500))]);
    return (quick && quick.ok) ? quick : hit;
  })());
});
