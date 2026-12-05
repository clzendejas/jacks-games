const CACHE='turtle-club-v4';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "art/baby-0.webp", "art/baby-1.webp", "art/baby-2.webp", "art/baby-3.webp", "art/butterfly.webp", "art/candy.webp", "art/card-bugs.webp", "art/card-cold.webp", "art/card-crow.webp", "art/card-dog.webp", "art/card-family.webp", "art/card-flip.webp", "art/card-flood.webp", "art/card-fox.webp", "art/card-gift.webp", "art/card-grown.webp", "art/card-heron.webp", "art/card-hot.webp", "art/card-kids.webp", "art/card-picky.webp", "art/card-raccoon.webp", "art/card-rainbow.webp", "art/card-ranger.webp", "art/card-storm.webp", "art/card-swim.webp", "art/card-trash.webp", "art/card-tummy.webp", "art/card-wander.webp", "art/daisy.webp", "art/egg.webp", "art/hammer.webp", "art/hatch.webp", "art/jack.webp", "art/lettuce.webp", "art/lolly.webp", "art/mama-happy.webp", "art/mama-hide.webp", "art/mama-ok.webp", "art/mama-sad.webp", "art/nest.webp", "art/papa-happy.webp", "art/papa-hide.webp", "art/papa-ok.webp", "art/papa-sad.webp", "art/scene-0.webp", "art/scene-1.webp", "art/scene-2.webp", "art/scene-3.webp", "art/scene-4.webp", "art/scene-5.webp", "art/shovel.webp", "art/sponge.webp"];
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
