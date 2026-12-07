/* v208 celine（12/7）：Supabase 11/30 起把經過 Worker 的流量算進 Egress，12/4 一天 244 MB，一個月會超過免費 5 GB。
   「壓縮＋拉長快取」：Worker 跟 Supabase 要資料都帶 accept-encoding: gzip；整包優惠、開場 60 筆、排行榜、預計花費存 2 小時；
   /detail 存 1 小時。瀏覽器那邊整包優惠維持 30 分鐘。 */
const fs = require('fs');
const path = require('path');
const { makeAsserts } = require('./harness');

function loadWorker() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'worker', 'offers-cache.js'), 'utf8');
  const file = path.join(require('os').tmpdir(), `offers-cache-v208-${Date.now()}.cjs`);
  fs.writeFileSync(file, src.replace(/export default handler;?/, 'module.exports = handler;'));
  const mod = require(file);
  fs.unlinkSync(file);
  return mod;
}

(async () => {
  const t = makeAsserts('t115 v208 Supabase 流量：壓縮＋拉長快取');
  const worker = loadWorker();
  const store = new Map();
  globalThis.caches = { default: {
    async match(req) { const h = store.get(req.url); return h ? h.clone() : undefined; },
    async put(req, res) { store.set(req.url, res.clone()); },
  } };
  const ctx = { waitUntil: (p) => p };
  const up = [];
  globalThis.fetch = async (url, init) => {
    const h = (init && init.headers) || {};
    up.push({ url: String(url), enc: h['accept-encoding'] });
    if (/offers_public/.test(String(url))) return new Response(JSON.stringify([{ id: 1, brand: 'x' }]), { headers: { 'content-range': '0-0/1' } });
    if (/offer_detail_bundle/.test(String(url))) return Response.json({ comments: [] });
    return Response.json([]);
  };
  const get = (p) => worker.fetch(new Request('https://api.test' + p), {}, ctx);

  const offers = await get('/offers');
  t.ok('/offers 拿得到', offers.status === 200, offers.status);
  const rest = up.filter((u) => /\/rest\/v1\//.test(u.url));
  t.ok('跟 Supabase 要資料都帶 accept-encoding: gzip', rest.length > 0 && rest.every((u) => u.enc === 'gzip'), up);
  t.eq('瀏覽器那邊整包優惠留 30 分鐘', offers.headers.get('cache-control'), 'public, max-age=1800');
  const saved = store.get('https://api.test/__cache/offers/fresh');
  t.eq('Worker 自己存 2 小時', saved && saved.headers.get('cache-control'), 'public, max-age=7200');

  await get('/board');
  const sb = store.get('https://api.test/__cache/board/fresh');
  t.eq('排行榜 Worker 存 2 小時', sb && sb.headers.get('cache-control'), 'public, max-age=7200');

  up.length = 0;
  await get('/detail?id=7');
  t.ok('/detail 也帶 gzip', up.length === 1 && up[0].enc === 'gzip', up);
  const sd = store.get('https://api.test/__cache/detail/7/fresh');
  t.eq('/detail Worker 存 1 小時', sd && sd.headers.get('cache-control'), 'public, max-age=3600');

  await get('/boot');
  const sboot = store.get('https://api.test/__cache/boot/fresh');
  t.eq('/boot 不變：Worker 10 分鐘', sboot && sboot.headers.get('cache-control'), 'public, max-age=600');
  delete globalThis.caches;
  t.done();
})();
