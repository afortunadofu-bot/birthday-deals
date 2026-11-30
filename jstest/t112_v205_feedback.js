/* v205 楊晴兩則：
   1.（11/24）「可以也篩選出需要提前加入的嗎！」
   2.（11/22）「次數排行榜的分享頁面（黑底那個）那個標題會被換行卡到下面的字」 */
const { boot, makeAsserts } = require('./harness');

function fakeCtx() {
  const ops = [];
  const ctx = {
    ops, font: '', fillStyle: '', textAlign: '', globalAlpha: 1,
    scale() {}, fillRect() {}, beginPath() {}, arc() {}, fill() {},
    createLinearGradient() { return { addColorStop() {} }; },
    measureText(s) {
      const px = Number((/(\d+)px/.exec(ctx.font) || [0, 20])[1]);
      return { width: String(s).length * px * 0.95 };
    },
    fillText(s, x, y) { ops.push({ text: String(s), x, y, font: ctx.font }); },
  };
  return ctx;
}

(async () => {
  const t = makeAsserts('t112 v205 需要提前加入、分享圖標題不壓字');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];

  /* ---- 1. 需要提前加入 ---- */
  const need = (o) => win.eval(`needAdvanceOk(${JSON.stringify(o)})`);
  t.ok('說明寫「需提前加入」算', need({ advanceNote: '需提前加入 APP 會員', advanceDays: 0 }));
  t.ok('提前天數 > 0 算', need({ advanceNote: '', advanceDays: 30 }));
  t.ok('寫明 0 天、說明沒提到：不算', !need({ advanceNote: '', advanceDays: 0 }));
  t.ok('什麼都沒寫：不算（要勾「資料沒寫的也列出來」才留）', !need({ advanceNote: '', advanceDays: null }));

  const ids = win.eval(`(()=>{ const a=OFFERS[0], b=OFFERS[1];
    a.advanceDays=14; a.advanceNote=''; b.advanceDays=0; b.advanceNote=''; b.membershipType='none';
    return [a.id, b.id]; })()`);
  $('#btnClearFilters').click();
  $('#fNeedAdvance').click();
  const shown = win.eval('OFFERS.filter(filterPredicate()).map(o=>o.id)');
  t.ok('勾起來：要提前的留著、不用的拿掉', shown.includes(ids[0]) && !shown.includes(ids[1]));
  t.ok('全部都是要提前的', win.eval('OFFERS.filter(filterPredicate()).every(needAdvanceOk)'));
  t.ok('篩選中看得到「需要提前加入」', $$('#activeFilters .af-chip').some((b) => /需要提前加入/.test(b.textContent)));
  t.eq('篩選按鈕數字 1', $('#filterBadge').textContent, '1');
  t.ok('「資料沒寫的也列出來」那顆跟著出現', !$('#fKeepUnknownWrap').classList.contains('hidden'));

  $('#fNoAdvance').click();
  t.ok('跟「不用提前加入」二選一：勾那顆，這顆自己取消', $('#fNoAdvance').checked && !$('#fNeedAdvance').checked);
  $('#fNeedAdvance').click();
  t.ok('反過來也一樣', $('#fNeedAdvance').checked && !$('#fNoAdvance').checked);

  win.eval('saveFilters(); $("#fNeedAdvance").checked=false; loadFilters();');
  t.ok('篩選會記住', $('#fNeedAdvance').checked);
  $('#btnClearFilters').click();
  t.ok('全部清除也清掉', !$('#fNeedAdvance').checked);

  /* ---- 2. 分享圖：標題折兩行，下面那行小字不能壓上去 ---- */
  let painted = null;
  win.HTMLCanvasElement.prototype.getContext = function () {
    if (!this.__ctx) this.__ctx = fakeCtx();
    return this.__ctx;
  };
  win.HTMLCanvasElement.prototype.toBlob = function (cb) { painted = this; cb(new win.Blob(['x'], { type: 'image/png' })); };
  const SUB = '2026 年 11 月　2026-11-22 製作';
  const rows = Array.from({ length: 5 }, (_, i) => ({ label: `第 ${i + 1} 名　某某`, value: `${30 - i} 次` }));
  await win.drawStatsCard({ emoji: '🏆', title: '2026 年 11 月使用次數排行榜 第 3 名', sub: SUB, lines: rows });
  const ops = painted.__ctx.ops;
  const titleOps = ops.filter((o) => /^700 42px/.test(o.font));
  const subOp = ops.find((o) => o.text === SUB);
  const firstRow = ops.find((o) => o.text === '第 1 名　某某');
  t.ok('這個標題真的折成兩行（重現回報的情況）', titleOps.length === 2, titleOps.map((o) => o.text).join(' / '));
  // 42px 的字基準線往下還有約 10px、小字 22px 往上約 18px：兩條基準線至少要差 40
  t.ok('小字跟標題第二行之間留得夠，不會疊上去', subOp.y - titleOps[1].y >= 40, `標題 ${titleOps[1].y}、小字 ${subOp.y}`);
  t.ok('第一名也跟著往下讓', firstRow.y - subOp.y >= 50, `小字 ${subOp.y}、第一名 ${firstRow.y}`);
  t.ok('沒有東西掉出畫布', ops.every((o) => o.y <= painted.height / 2));
  // 切在哪一個空格看字寬（假的量字跟瀏覽器不一樣）；要守的是「切在空格上」，不會把「第 3 名」拆成「第／3 名」
  t.eq('折行切在空格上（兩行接回去＝原標題）', titleOps[0].text + ' ' + titleOps[1].text, '2026 年 11 月使用次數排行榜 第 3 名');
  t.ok('第二行不是從「3 名」開始', !/^3 名/.test(titleOps[1].text), titleOps[1].text);

  await win.drawStatsCard({ emoji: '🎉', title: '我的省錢成果', sub: '總累積　2026-11-22 製作', lines: [{ label: '總共省下', value: '$1,200' }] });
  const one = painted.__ctx.ops.find((o) => /總累積/.test(o.text));
  t.eq('標題一行的舊圖卡：小字位置不變（326）', one.y, 326);
  t.eq('…高度也不變（980）', painted.height / 2, 980);

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
