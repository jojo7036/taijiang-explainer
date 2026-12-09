/* 台江內海觸屏：離線快取
   - 網頁本體：先連網拿最新版，4 秒內沒回應或斷線，就用上次存下的版本
   - 圖片：先用已存的；沒存過才連網，抓到後存起來
   - 觸屏（網址加 ?kiosk=1）：背景下載全部圖片（約 23 MB），斷網也能完整運作
   - 手機、平板（一般網址）：只存看過的圖片，不額外耗流量
   - 新增圖片不必改這裡：第一次顯示時會自動存起來
*/
const CACHE = "taijiang-v1";
const PAGE = ["./", "./index.html"];
const IMAGES = ["img/l/anlan.webp","img/l/arch.webp","img/l/battle2.webp","img/l/bridge1874.webp","img/l/c44bxw.webp","img/l/c44fort.webp","img/l/c44junk.webp","img/l/c44low.webp","img/l/c44mkt.webp","img/l/c44ship.webp","img/l/c44street.webp","img/l/c44utr.webp","img/l/coin1.webp","img/l/coin2.webp","img/l/coin3.webp","img/l/coin4.webp","img/l/coin5.webp","img/l/cv_dutch.webp","img/l/cv_geo.webp","img/l/cv_kx.webp","img/l/cv_maps.webp","img/l/cv_ports.webp","img/l/cv_street.webp","img/l/cv_tj.webp","img/l/dr_coast_a.webp","img/l/dr_coast_b.webp","img/l/dr_coast_c.webp","img/l/dr_fc.webp","img/l/dr_place.webp","img/l/dragon.webp","img/l/dship.webp","img/l/dutchart0.webp","img/l/dutchart1.webp","img/l/dutchart2.webp","img/l/dutchart3.webp","img/l/dutchart4.webp","img/l/dutchart5.webp","img/l/dutchart6.webp","img/l/e1.webp","img/l/e10.webp","img/l/e2.webp","img/l/e3.webp","img/l/e4.webp","img/l/e5.webp","img/l/e6.webp","img/l/e7.webp","img/l/e8.webp","img/l/e9.webp","img/l/hamb.webp","img/l/hamb2.webp","img/l/hirado.webp","img/l/hirado2.webp","img/l/hm_dutch.webp","img/l/hm_geo.webp","img/l/hm_kx.webp","img/l/hm_tj.webp","img/l/hm_wp.webp","img/l/hm_wp_en.webp","img/l/j1.webp","img/l/j10.webp","img/l/j11.webp","img/l/j12.webp","img/l/j13.webp","img/l/j2.webp","img/l/j3.webp","img/l/j4.webp","img/l/j6.webp","img/l/j7.webp","img/l/j8.webp","img/l/j9.webp","img/l/jg1.webp","img/l/jg2.webp","img/l/jo_battle.webp","img/l/jo_battle_en.webp","img/l/jo_bf1.webp","img/l/jo_bf2.webp","img/l/jo_here.webp","img/l/jo_here_en.webp","img/l/jo_tay.webp","img/l/jo_tay_en.webp","img/l/junkpc.webp","img/l/kx1.webp","img/l/kx1700a.webp","img/l/kx1700b.webp","img/l/kx4.webp","img/l/kx40a.webp","img/l/kx40b.webp","img/l/kx40c.webp","img/l/kx5.webp","img/l/kxcal.webp","img/l/m1625.webp","img/l/m1626.webp","img/l/m1629.webp","img/l/m1629d.webp","img/l/m1630.webp","img/l/m1635.webp","img/l/m1636.webp","img/l/m1644.webp","img/l/m1644c.webp","img/l/m1672.webp","img/l/m1680.webp","img/l/m1700.webp","img/l/m1700b.webp","img/l/m1727.webp","img/l/m1727d.webp","img/l/mazu.webp","img/l/meet.webp","img/l/meet2.webp","img/l/n0200.webp","img/l/n0230.webp","img/l/n0240.webp","img/l/n0250.webp","img/l/n0300.webp","img/l/n0310.webp","img/l/n0320.webp","img/l/n0330.webp","img/l/n0340.webp","img/l/n0400.webp","img/l/n0410.webp","img/l/n0420.webp","img/l/n0430.webp","img/l/nar1.webp","img/l/nar2.webp","img/l/nar3.webp","img/l/nar4.webp","img/l/open1926.webp","img/l/qi1.webp","img/l/qi2.webp","img/l/qi3.webp","img/l/qi4.webp","img/l/qi5.webp","img/l/rub1.webp","img/l/rub2.webp","img/l/sc0.webp","img/l/sc1.webp","img/l/sc10.webp","img/l/sc11.webp","img/l/sc12.webp","img/l/sc13.webp","img/l/sc14.webp","img/l/sc15.webp","img/l/sc16.webp","img/l/sc17.webp","img/l/sc18.webp","img/l/sc19.webp","img/l/sc2.webp","img/l/sc20.webp","img/l/sc3.webp","img/l/sc4.webp","img/l/sc5.webp","img/l/sc6.webp","img/l/sc7.webp","img/l/sc8.webp","img/l/sc9.webp","img/l/sea.webp","img/l/ship1.webp","img/l/ship2.webp","img/l/ship3.webp","img/l/shuishou.webp","img/l/shuixian.webp","img/l/stele1.webp","img/l/stele2.webp","img/l/stele3.webp","img/l/stele4.webp","img/l/tainanbird.webp","img/l/tm00.webp","img/l/tm01.webp","img/l/tm02.webp","img/l/tm03.webp","img/l/tm04.webp","img/l/tm05.webp","img/l/tm06.webp","img/l/tm07.webp","img/l/tm08.webp","img/l/tm09.webp","img/l/tm10.webp","img/l/w1.webp","img/l/w2.webp","img/l/w3.webp","img/l/w4.webp","img/l/w5.webp","img/l/w6.webp","img/l/wangchuan.webp","img/l/well1.webp","img/l/well2.webp","img/l/westgate.webp","img/l/wpming.webp","img/l/wpplate.webp","img/l/wpplate_en.webp","img/m/anlan.webp","img/m/arch.webp","img/m/battle2.webp","img/m/bridge1874.webp","img/m/c44bxw.webp","img/m/c44fort.webp","img/m/c44junk.webp","img/m/c44low.webp","img/m/c44mkt.webp","img/m/c44ship.webp","img/m/c44street.webp","img/m/c44utr.webp","img/m/coin1.webp","img/m/coin2.webp","img/m/coin3.webp","img/m/coin4.webp","img/m/coin5.webp","img/m/cv_dutch.webp","img/m/cv_geo.webp","img/m/cv_kx.webp","img/m/cv_maps.webp","img/m/cv_ports.webp","img/m/cv_street.webp","img/m/cv_tj.webp","img/m/dr_coast_a.webp","img/m/dr_coast_b.webp","img/m/dr_coast_c.webp","img/m/dr_fc.webp","img/m/dr_place.webp","img/m/dragon.webp","img/m/dship.webp","img/m/dutchart0.webp","img/m/dutchart1.webp","img/m/dutchart2.webp","img/m/dutchart3.webp","img/m/dutchart4.webp","img/m/dutchart5.webp","img/m/dutchart6.webp","img/m/e1.webp","img/m/e10.webp","img/m/e2.webp","img/m/e3.webp","img/m/e4.webp","img/m/e5.webp","img/m/e6.webp","img/m/e7.webp","img/m/e8.webp","img/m/e9.webp","img/m/hamb.webp","img/m/hamb2.webp","img/m/hirado.webp","img/m/hirado2.webp","img/m/hm_dutch.webp","img/m/hm_geo.webp","img/m/hm_kx.webp","img/m/hm_tj.webp","img/m/hm_wp.webp","img/m/hm_wp_en.webp","img/m/j1.webp","img/m/j10.webp","img/m/j11.webp","img/m/j12.webp","img/m/j13.webp","img/m/j2.webp","img/m/j3.webp","img/m/j4.webp","img/m/j6.webp","img/m/j7.webp","img/m/j8.webp","img/m/j9.webp","img/m/jg1.webp","img/m/jg2.webp","img/m/jo_battle.webp","img/m/jo_battle_en.webp","img/m/jo_bf1.webp","img/m/jo_bf2.webp","img/m/jo_here.webp","img/m/jo_here_en.webp","img/m/jo_tay.webp","img/m/jo_tay_en.webp","img/m/junkpc.webp","img/m/kx1.webp","img/m/kx1700a.webp","img/m/kx1700b.webp","img/m/kx4.webp","img/m/kx40a.webp","img/m/kx40b.webp","img/m/kx40c.webp","img/m/kx5.webp","img/m/kxcal.webp","img/m/m1625.webp","img/m/m1626.webp","img/m/m1629.webp","img/m/m1629d.webp","img/m/m1630.webp","img/m/m1635.webp","img/m/m1636.webp","img/m/m1644.webp","img/m/m1644c.webp","img/m/m1672.webp","img/m/m1680.webp","img/m/m1700.webp","img/m/m1700b.webp","img/m/m1727.webp","img/m/m1727d.webp","img/m/mazu.webp","img/m/meet.webp","img/m/meet2.webp","img/m/n0200.webp","img/m/n0230.webp","img/m/n0240.webp","img/m/n0250.webp","img/m/n0300.webp","img/m/n0310.webp","img/m/n0320.webp","img/m/n0330.webp","img/m/n0340.webp","img/m/n0400.webp","img/m/n0410.webp","img/m/n0420.webp","img/m/n0430.webp","img/m/nar1.webp","img/m/nar2.webp","img/m/nar3.webp","img/m/nar4.webp","img/m/open1926.webp","img/m/qi1.webp","img/m/qi2.webp","img/m/qi3.webp","img/m/qi4.webp","img/m/qi5.webp","img/m/rub1.webp","img/m/rub2.webp","img/m/sc0.webp","img/m/sc1.webp","img/m/sc10.webp","img/m/sc11.webp","img/m/sc12.webp","img/m/sc13.webp","img/m/sc14.webp","img/m/sc15.webp","img/m/sc16.webp","img/m/sc17.webp","img/m/sc18.webp","img/m/sc19.webp","img/m/sc2.webp","img/m/sc20.webp","img/m/sc3.webp","img/m/sc4.webp","img/m/sc5.webp","img/m/sc6.webp","img/m/sc7.webp","img/m/sc8.webp","img/m/sc9.webp","img/m/sea.webp","img/m/ship1.webp","img/m/ship2.webp","img/m/ship3.webp","img/m/shuishou.webp","img/m/shuixian.webp","img/m/stele1.webp","img/m/stele2.webp","img/m/stele3.webp","img/m/stele4.webp","img/m/tainanbird.webp","img/m/tm00.webp","img/m/tm01.webp","img/m/tm02.webp","img/m/tm03.webp","img/m/tm04.webp","img/m/tm05.webp","img/m/tm06.webp","img/m/tm07.webp","img/m/tm08.webp","img/m/tm09.webp","img/m/tm10.webp","img/m/w1.webp","img/m/w2.webp","img/m/w3.webp","img/m/w4.webp","img/m/w5.webp","img/m/w6.webp","img/m/wangchuan.webp","img/m/well1.webp","img/m/well2.webp","img/m/westgate.webp","img/m/wpming.webp","img/m/wpplate.webp","img/m/wpplate_en.webp","img/t/anlan.webp","img/t/arch.webp","img/t/battle2.webp","img/t/bridge1874.webp","img/t/c44bxw.webp","img/t/c44fort.webp","img/t/c44junk.webp","img/t/c44low.webp","img/t/c44mkt.webp","img/t/c44ship.webp","img/t/c44street.webp","img/t/c44utr.webp","img/t/coin1.webp","img/t/coin2.webp","img/t/coin3.webp","img/t/coin4.webp","img/t/coin5.webp","img/t/cv_dutch.webp","img/t/cv_geo.webp","img/t/cv_kx.webp","img/t/cv_maps.webp","img/t/cv_ports.webp","img/t/cv_street.webp","img/t/cv_tj.webp","img/t/dr_coast_a.webp","img/t/dr_coast_b.webp","img/t/dr_coast_c.webp","img/t/dr_fc.webp","img/t/dr_place.webp","img/t/dragon.webp","img/t/dship.webp","img/t/dutchart0.webp","img/t/dutchart1.webp","img/t/dutchart2.webp","img/t/dutchart3.webp","img/t/dutchart4.webp","img/t/dutchart5.webp","img/t/dutchart6.webp","img/t/e1.webp","img/t/e10.webp","img/t/e2.webp","img/t/e3.webp","img/t/e4.webp","img/t/e5.webp","img/t/e6.webp","img/t/e7.webp","img/t/e8.webp","img/t/e9.webp","img/t/hamb.webp","img/t/hamb2.webp","img/t/hirado.webp","img/t/hirado2.webp","img/t/hm_dutch.webp","img/t/hm_geo.webp","img/t/hm_kx.webp","img/t/hm_tj.webp","img/t/hm_wp.webp","img/t/hm_wp_en.webp","img/t/j1.webp","img/t/j10.webp","img/t/j11.webp","img/t/j12.webp","img/t/j13.webp","img/t/j2.webp","img/t/j3.webp","img/t/j4.webp","img/t/j6.webp","img/t/j7.webp","img/t/j8.webp","img/t/j9.webp","img/t/jg1.webp","img/t/jg2.webp","img/t/jo_battle.webp","img/t/jo_battle_en.webp","img/t/jo_bf1.webp","img/t/jo_bf2.webp","img/t/jo_here.webp","img/t/jo_here_en.webp","img/t/jo_tay.webp","img/t/jo_tay_en.webp","img/t/junkpc.webp","img/t/kx1.webp","img/t/kx1700a.webp","img/t/kx1700b.webp","img/t/kx4.webp","img/t/kx40a.webp","img/t/kx40b.webp","img/t/kx40c.webp","img/t/kx5.webp","img/t/kxcal.webp","img/t/m1625.webp","img/t/m1626.webp","img/t/m1629.webp","img/t/m1629d.webp","img/t/m1630.webp","img/t/m1635.webp","img/t/m1636.webp","img/t/m1644.webp","img/t/m1644c.webp","img/t/m1672.webp","img/t/m1680.webp","img/t/m1700.webp","img/t/m1700b.webp","img/t/m1727.webp","img/t/m1727d.webp","img/t/mazu.webp","img/t/meet.webp","img/t/meet2.webp","img/t/n0200.webp","img/t/n0230.webp","img/t/n0240.webp","img/t/n0250.webp","img/t/n0300.webp","img/t/n0310.webp","img/t/n0320.webp","img/t/n0330.webp","img/t/n0340.webp","img/t/n0400.webp","img/t/n0410.webp","img/t/n0420.webp","img/t/n0430.webp","img/t/nar1.webp","img/t/nar2.webp","img/t/nar3.webp","img/t/nar4.webp","img/t/open1926.webp","img/t/qi1.webp","img/t/qi2.webp","img/t/qi3.webp","img/t/qi4.webp","img/t/qi5.webp","img/t/rub1.webp","img/t/rub2.webp","img/t/sc0.webp","img/t/sc1.webp","img/t/sc10.webp","img/t/sc11.webp","img/t/sc12.webp","img/t/sc13.webp","img/t/sc14.webp","img/t/sc15.webp","img/t/sc16.webp","img/t/sc17.webp","img/t/sc18.webp","img/t/sc19.webp","img/t/sc2.webp","img/t/sc20.webp","img/t/sc3.webp","img/t/sc4.webp","img/t/sc5.webp","img/t/sc6.webp","img/t/sc7.webp","img/t/sc8.webp","img/t/sc9.webp","img/t/sea.webp","img/t/ship1.webp","img/t/ship2.webp","img/t/ship3.webp","img/t/shuishou.webp","img/t/shuixian.webp","img/t/stele1.webp","img/t/stele2.webp","img/t/stele3.webp","img/t/stele4.webp","img/t/tainanbird.webp","img/t/tm00.webp","img/t/tm01.webp","img/t/tm02.webp","img/t/tm03.webp","img/t/tm04.webp","img/t/tm05.webp","img/t/tm06.webp","img/t/tm07.webp","img/t/tm08.webp","img/t/tm09.webp","img/t/tm10.webp","img/t/w1.webp","img/t/w2.webp","img/t/w3.webp","img/t/w4.webp","img/t/w5.webp","img/t/w6.webp","img/t/wangchuan.webp","img/t/well1.webp","img/t/well2.webp","img/t/westgate.webp","img/t/wpming.webp","img/t/wpplate.webp","img/t/wpplate_en.webp"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(PAGE);
    self.skipWaiting();
  })());
});

// 觸屏頁面送來 "precache" 才下載全部圖片；已存過的會略過，中斷了下次開啟會接著下載
self.addEventListener("message", e => {
  if (e.data !== "precache") return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of IMAGES) {
      if (!(await c.match(u))) { try { await c.add(u); } catch (_) {} }
    }
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const timeout = ms => new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.mode === "navigate" || req.destination === "document") {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req, { cache: "no-cache" }), timeout(4000)]);
        if (res && res.ok) { c.put("./index.html", res.clone()); return res; }
        throw new Error("bad");
      } catch (_) {
        return (await c.match("./index.html")) || (await c.match("./")) ||
               new Response("離線中，請稍後重試", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        c.put(req, res.clone());
        const u = new URL(req.url); u.search = "";
        c.put(u.href, res.clone());   // 另存一份不帶版本號的，離線時當備用
      }
      return res;
    } catch (_) {
      return (await c.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
