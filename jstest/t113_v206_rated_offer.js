/* v206 celine：「用過的人最推薦」這裡要可以直接看到是甚麼優惠 */
const { boot, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t113 v206 推薦榜看得到優惠內容');
  const { win } = await boot();
  const doc = win.document;
  const $$ = (s) => [...doc.querySelectorAll(s)];

  win.eval(`OFFERS=[
    {id:1, brand:'31冰淇淋 Baskin-Robbins', timing:'當月', offer:'免費標準單球兌換券 1 張，口味任選', ratingAvg:5, ratingCount:57, reportCount:233},
    {id:2, brand:'昇恆昌 Everrich', timing:'當月', offer:'滿$200折$100\\n當月1號發券', ratingAvg:4.6, ratingCount:5, reportCount:9},
    {id:3, brand:'沒寫內容', timing:'當月', offer:'', ratingAvg:4.8, ratingCount:3, reportCount:4},
    {id:4, brand:'<b>壞</b>', timing:'當月', offer:'<img src=x onerror=alert(1)>', ratingAvg:4.5, ratingCount:2, reportCount:2},
  ]; renderRatedCta=()=>{}; renderTopRated();`);
  const row = (id) => $$('#ratedBody tr.lb-click').find((r) => r.dataset.oid === String(id));
  const line = (id) => row(id)?.querySelector('.lb-offer')?.textContent;
  t.eq('品牌底下看得到優惠內容', line(1), '免費標準單球兌換券 1 張，口味任選');
  t.eq('換行併成一行（用「；」隔開）', line(2), '滿$200折$100；當月1號發券');
  t.ok('沒寫內容的不多一行空白', !row(3).querySelector('.lb-offer'));
  t.ok('內容照字面顯示，不會變成 HTML', !row(4).querySelector('img') && /<img/.test(line(4)));
  t.ok('品牌名照樣在', /31冰淇淋/.test(row(1).textContent));

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
