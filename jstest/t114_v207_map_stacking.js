/* v207 celine：「這畫面卡的很奇怪」——「附近」的地圖往下捲時蓋過頁首跟搜尋列。
   Leaflet 的圖層 z-index 400 起跳，地圖外層要自己開一個疊層（position + z-index）關住。
   以後多一張地圖也要守這條：每一個放 Leaflet 的外層都要有。 */
const { boot, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t114 v207 地圖不蓋過頁首');
  const { win } = await boot();
  const doc = win.document;
  const cs = (el) => win.getComputedStyle(el);
  const contained = (el) => {
    for (let e = el; e && e !== doc.body; e = e.parentElement) {
      const s = cs(e);
      if (s.position !== 'static' && s.zIndex !== 'auto' && Number(s.zIndex) < 40) return true;
    }
    return false;
  };
  const near = doc.querySelector('#nearMap');
  t.ok('「附近」的地圖關在自己的疊層裡（低於頁首 45、搜尋列 40）', contained(near),
    `#nearMapWrap z-index=${cs(doc.querySelector('#nearMapWrap')).zIndex}`);
  const all = [...doc.querySelectorAll('#venuesMap, .venue-map')];
  t.ok('商圈總覽那張也是', all.length > 0 && all.every(contained));
  t.eq('頁首照樣在 45', cs(doc.querySelector('header')).zIndex, '45');

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
