/* v209
   1. 問卷（Jummmp 12/05）：「希望可以有篩選將不顯示的店家不出現在地圖上（比如星巴克 屈臣氏 這些）」
   2. 回饋（12/02）：「待辦清單中已收到優惠券的部分，可以增加自己打優惠的到期時間，如果還能自動排序更好」 */
const { boot, tick, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t115 v209 藏起來的店家、券到期日');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];

  /* ---- 1. 藏起來的店家 ---- */
  win.localStorage.removeItem('sxr_hidden_brands');
  win.eval(`HIDDEN_BRANDS=new Set(); window.__toast=[]; showToast=(m)=>window.__toast.push(m); render();`);
  t.ok('一家都沒藏：那一列不出現', $('#hiddenBrandsRow').classList.contains('hidden'));
  const target = win.eval(`(()=>{ const o=OFFERS[0]; return {id:o.id, brand:o.brand, n:OFFERS.filter(x=>x.brand===o.brand).length}; })()`);
  win.eval(`dtlId=null; LIVE=true; openDetail(${JSON.stringify(target.id)}).catch(()=>{});`);
  await tick(win, 3);
  t.ok('詳情裡有「不想看到這家」', /不想看到這家/.test($('#btnDtlHide').textContent));
  $('#btnDtlHide').click();
  const shown = win.eval(`OFFERS.filter(filterPredicate()).map(o=>o.brand)`);
  t.ok('按下去：清單跟地圖共用的篩選裡，這個品牌全部不見', !shown.includes(target.brand));
  t.ok('…別家照常', shown.length > 0);
  t.ok('記在這台裝置', JSON.parse(win.localStorage.getItem('sxr_hidden_brands') || '[]').includes(target.brand));
  t.ok('篩選面板出現「藏起來的」那一列', !$('#hiddenBrandsRow').classList.contains('hidden')
    && $$('#hiddenBrandChips [data-hb]').some((c) => c.dataset.hb === target.brand));
  t.ok('筆數那行寫藏起來幾家', /藏起來 1 家/.test($('#count').textContent), $('#count').textContent);
  t.ok('跟使用者講要去哪裡放回來', win.eval('window.__toast').some((m) => /藏起來的/.test(m)));
  t.ok('藏起來不算進篩選數字（是長期偏好，不是這次的條件）', $('#filterBadge').classList.contains('hidden'));

  win.eval(`openDetail(${JSON.stringify(target.id)}).catch(()=>{});`);
  await tick(win, 3);
  t.ok('再打開詳情：按鈕變成「放回清單」', /放回清單/.test($('#btnDtlHide').textContent));
  $$('#hiddenBrandChips [data-hb]').find((c) => c.dataset.hb === target.brand).click();
  t.ok('按 ✕ 放回來', win.eval(`OFFERS.filter(filterPredicate()).some(o=>o.brand===${JSON.stringify(target.brand)})`));
  t.ok('…那一列又收起來', $('#hiddenBrandsRow').classList.contains('hidden'));

  /* ---- 2. 券到期日 ---- */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const plus = (n) => iso(new Date(today.getTime() + n * 864e5));
  const ids = win.eval('OFFERS.slice(0,4).map(o=>o.id)');
  const rows = [
    { offer_id: ids[0], got_coupon: true, coupon_expires: plus(30), created_at: '2026-11-01T00:00:00Z' },
    { offer_id: ids[1], got_coupon: true, coupon_expires: plus(3), created_at: '2026-11-02T00:00:00Z' },
    { offer_id: ids[2], got_coupon: false, coupon_expires: null, created_at: '2026-11-04T00:00:00Z' },
    { offer_id: ids[3], got_coupon: true, coupon_expires: plus(-2), created_at: '2026-11-03T00:00:00Z' },
  ].map((r) => ({ ...r, done: false, note: '', sort_order: null, year: null, person: null, tag: null, registered: false,
    offers: { brand: 'B' + r.offer_id, offer: 'x' } }));
  const upd = [];
  win.__upd = upd;
  win.eval(`me={id:'u1'}; WL_FLAGS=true; WL_EXP=true; WL_ROWS=${JSON.stringify(rows)};
    sb={ from:()=>({ update:(p)=>({ eq:()=>({ eq:(k,v)=>{ window.__upd.push([p,v]); return Promise.resolve({error:null}); } }) }) }) };
    $('#wlSort').value='coupon_exp'; renderWishlistBody();`);
  const order = $$('#myWishlist .wl-item .wl-name').map((b) => b.textContent.trim());
  t.eq('券快到期的在前（過期的最前、沒填的排最後）', order, ['B' + ids[3], 'B' + ids[1], 'B' + ids[0], 'B' + ids[2]]);
  const txt = $('#myWishlist').textContent;
  t.ok('過期的標「券已過期」', /券已過期/.test(txt));
  t.ok('7 天內標剩幾天', /剩 3 天/.test(txt));
  t.ok('有勾「已收到優惠券」才有日期格', $$('#myWishlist .wl-exp-in').length === 3);
  const inp = $$('#myWishlist .wl-exp-in').find((i) => String(i.dataset.id) === String(ids[0]));
  inp.value = '2027-01-15';
  inp.dispatchEvent(new win.Event('change'));
  await tick(win, 3);
  t.ok('改日期會存起來', upd.some(([p, v]) => p.coupon_expires === '2027-01-15' && String(v) === String(ids[0])), JSON.stringify(upd));
  t.ok('排序選單有「券快到期的在前」', [...$('#wlSort').options].some((o) => o.value === 'coupon_exp'));

  win.eval('WL_EXP=false; renderWishlistBody();');
  t.ok('SQL 還沒跑：日期格不出現', !$('#myWishlist .wl-exp-in'));

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
