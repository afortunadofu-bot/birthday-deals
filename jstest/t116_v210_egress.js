/* v210 celine：「怎麼這個月又爆了」「流量記得大幅降低到短時間內不會再爆掉那種」
   1. 地圖分店改讀靜態檔 stores.json（不問 Worker、不問 Supabase；範圍再大都一樣）
   2. 送回報／給星等／留言之後，只重抓那一筆，不再整包優惠重抓 */
const fs = require('fs');
const path = require('path');
const { boot, tick, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t116 v210 地圖讀靜態檔、只重抓那一筆');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);

  /* ---- 1. 靜態分店檔 ---- */
  const calls = [];
  const realFetch = win.fetch;
  win.fetch = (u, o) => {
    calls.push(String(u));
    if (String(u) === 'stores.json') {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({ v: 'x', rows: [
        [1, 101, 25.0330, 121.5654, '店A 信義店'],
        [2, 101, 25.0400, 121.5700, '店A 松山店'],
        [3, 202, 25.0335, 121.5660, '店B 信義店'],
        [4, 303, 24.1477, 120.6736, '店C 台中店'],
      ] }) });
    }
    return realFetch ? realFetch(u, o) : Promise.reject(new Error('no'));
  };
  const rpc = [];
  win.eval(`STATIC_STORES=null; sb={ rpc:(n,p)=>{ window.__rpc.push(n); return Promise.resolve({data:[],error:null}); } }; LIVE=true;`);
  win.__rpc = rpc;

  const box = await win.eval('storesFromTiles(25.0, 121.5, 25.1, 121.6)');
  t.eq('台北那一塊：從靜態檔篩出 3 家', box.rows.map((r) => r.store_id).sort(), [1, 2, 3]);
  t.ok('沒有打 Worker 的格子', !calls.some((u) => /\/tile\?/.test(u)), calls.join(' '));
  const big = await win.eval('storesFromTiles(23.5, 120.0, 25.5, 122.0)');
  t.ok('範圍再大也一樣用靜態檔（原本超過 16 格就直接問 Supabase）', big && big.rows.length === 4);
  const near = await win.eval('nearestFromTiles(25.0332, 121.5656, 10)');
  t.ok('10 公里也算得出來（原本只有 3 公里內才不問資料庫）', Array.isArray(near) && near.length === 2);
  const a = near.find((r) => r.offer_id === 101);
  t.ok('每筆優惠留最近的那一家、算出半徑內幾家', a && a.store_id === 1 && a.stores_within === 2);
  t.eq('整個過程沒有直接問資料庫', rpc, []);
  t.eq('stores.json 只抓一次（之後用記住的）', calls.filter((u) => u === 'stores.json').length, 1);

  t.ok('沒有 place_id 時，Google 地圖用分店名稱找',
    /query=%E5%BA%97A/.test(win.eval(`mapsLink({name:'店A 信義店', lat:25.03, lng:121.56})`)));
  t.ok('有 place_id 照舊', /query_place_id=abc/.test(win.eval(`mapsLink({name:'x', lat:1, lng:2, place_id:'abc'})`)));

  // 靜態檔讀不到：退回原本的路（不能整個壞掉）
  win.fetch = (u) => { calls.push(String(u)); return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }); };
  win.eval('STATIC_STORES=null; TILE_OK=false;');
  t.ok('靜態檔讀不到：storesFromTiles 回 null，交給原本直接查的路', (await win.eval('storesFromTiles(25,121.5,25.1,121.6)')) === null);

  /* ---- 2. 只重抓那一筆 ---- */
  // 種子資料的編號是「seed1」這種字串，線上是數字：先換成數字
  const ids = win.eval('OFFERS.slice(0,3).map((o,i)=>{ o.id=9001+i; return o.id; })');
  const sel = [];
  win.__sel = sel;
  win.eval(`(()=>{
    const raw=OFFERS.slice(0,3).map(o=>({id:o.id, brand:o.brand, offer:o.offer, regions:[], sources:[], report_count:1}));
    localStorage.setItem(OFFERS_CACHE_KEY, JSON.stringify({at:Date.now(), rows:raw}));
    sb={ from:(tb)=>({ select:()=>({ in:(k,v)=>{ window.__sel.push([tb,k,v]);
      return Promise.resolve({data:[{id:${ids[1]}, brand:'新名字', offer:'新內容', regions:[], sources:[], report_count:99}], error:null}); } }) }) };
  })()`);
  const n0 = win.eval('OFFERS.length');
  const ok = await win.eval(`refreshOffers([${ids[1]}])`);
  t.ok('只問那一筆', ok && sel.length === 1 && sel[0][0] === 'offers_public' && sel[0][2].length === 1, JSON.stringify(sel));
  t.eq('那一筆換成新的', win.eval(`OFFERS.find(o=>o.id===${ids[1]}).reportCount`), 99);
  t.eq('其他筆不動、總數不變', win.eval('OFFERS.length'), n0);
  const cache = JSON.parse(win.localStorage.getItem('sxr_offers_cache'));
  t.eq('本機快取裡那一列也換掉', cache.rows.find((r) => r.id === ids[1]).report_count, 99);

  // 程式裡送回報、星等、留言之後不再整包重抓（問 runtime 不方便的就看那幾支函式本身）
  const src = fs.readFileSync(path.join(__dirname, '..', 'template.html'), 'utf8');
  const after = (marker) => { const i = src.indexOf(marker); return i < 0 ? '' : src.slice(i, i + 260); };
  t.ok('送回報之後：只重抓那一筆', /refreshOffers\(\[justReportedId\]\)/.test(after('const justReportedId=repId;')));
  t.ok('留言之後：只重抓那一筆', /refreshOffers\(\[id\]\)\.then\(render\);\s*\/\/ 背景同步卡片上的留言數徽章/.test(src));

  /* ---- 3. build_stores.py / publish.py ---- */
  const pub = fs.readFileSync(path.join(__dirname, '..', 'publish.py'), 'utf8');
  t.ok('publish.py 會把 stores.json 放進上傳資料夾', /'stores\.json':\s*'stores\.json'/.test(pub));
  t.ok('stores.json 太舊（7 天）會自動重產', /build_stores/.test(pub) && /7/.test(pub));
  const bs = fs.readFileSync(path.join(__dirname, '..', 'build_stores.py'), 'utf8');
  t.ok('產生時只用公開的 anon key', /anonKey/.test(bs) && !/service_role/.test(bs));
  t.ok('只收沒隱藏、已上架的', /hidden=eq\.false/.test(bs) && /offers\.status=eq\.approved/.test(bs));

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
