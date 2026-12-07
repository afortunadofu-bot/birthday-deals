/* v211 celine：「要有自動審核按鈕」
   待審投稿、修改建議各一顆「🤖 自動審核」：沒疑慮的直接核可，有疑慮的留下來並寫原因。 */
const { boot, tick, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t117 v211 自動審核');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];

  t.ok('待審投稿有「🤖 自動審核」', /自動審核/.test($('#pendAutoReview')?.textContent || ''));
  t.ok('修改建議也有', /自動審核/.test($('#editAutoReview')?.textContent || ''));

  /* ---- 投稿的規則 ---- */
  const liveBrand = win.eval('OFFERS[0].brand');
  const why = (o, batch) => win.eval(`autoReviewOfferWhy(${JSON.stringify(o)}, ${JSON.stringify(batch || [])})`);
  const ok = { id: 1, brand: '完全不會重複的新店名甲乙丙', offer: '生日當月送甜點一份', regions: ['台北市'] };
  t.eq('寫得完整、站上沒有：通過', why(ok), []);
  t.ok('站上已經有同一家：留下', why({ ...ok, brand: liveBrand }).some((w) => /已經有同一家/.test(w)));
  t.ok('沒填縣市：留下', why({ ...ok, regions: [] }).includes('沒填適用縣市'));
  t.ok('優惠內容太短：留下', why({ ...ok, offer: '送' }).includes('優惠內容沒寫清楚'));
  t.ok('像測試或廣告：留下', why({ ...ok, offer: '測試一下 https://x.com' }).includes('內容像測試或廣告'));
  t.ok('同一批裡有同一家：留下', why(ok, [ok, { ...ok, id: 2 }]).includes('這批待審裡有同一家'));

  /* ---- 修改建議的規則 ---- */
  const ewhy = (e) => win.eval(`autoReviewEditWhy(${JSON.stringify(e)})`);
  const base = { offers: { brand: '某店', offer: '生日當月送招牌甜點一份，限內用', conditions: '需出示證件', regions: ['台北市'] } };
  t.eq('補資料（填原本沒寫的）：通過', ewhy({ ...base, patch: { min_spend: 300 } }), []);
  t.eq('改條件內容：通過', ewhy({ ...base, patch: { conditions: '需出示證件或會員 APP' } }), []);
  t.ok('改店名：留下', ewhy({ ...base, patch: { brand: '別的店' } }).includes('改了店名'));
  t.ok('把原本有的清空：留下', ewhy({ ...base, patch: { conditions: '' } }).some((w) => /清空/.test(w)));
  t.ok('優惠內容被砍一半以上：留下', ewhy({ ...base, patch: { offer: '甜點' } }).includes('優惠內容被砍掉一半以上'));
  t.ok('沒改到任何欄位：留下', ewhy({ ...base, patch: {} }).includes('沒有改到任何欄位'));

  /* ---- 按下去：通過的核可、留下的寫原因 ---- */
  const calls = [];
  win.__calls = calls;
  win.eval(`(()=>{
    LIVE=true; myProfile={is_admin:true}; window.confirm=()=>true;
    PEND_LIST=[${JSON.stringify(ok)}, ${JSON.stringify({ ...ok, id: 3, brand: liveBrand })}];
    loadPending=async()=>{ document.querySelector('#pendingList').innerHTML=
      '<div class="pend-row" data-row="3">x</div>'; };
    loadOffers=async()=>{}; loadSiteStats=()=>{}; loadReviewInsights=()=>{}; logEvent=()=>{};
    sb={ rpc:(n,p)=>{ window.__calls.push([n,p]); return Promise.resolve({error:null}); } };
  })()`);
  await win.eval('autoReviewOffers()');
  await tick(win, 3);
  t.eq('只核可沒疑慮的那一筆', calls.map((c) => [c[0], c[1].p_offer_id, c[1].p_status]), [['review_offer', 1, 'approved']]);
  t.eq('備註寫「自動審核通過」', calls[0][1].p_note, '自動審核通過');
  t.ok('留下的那一筆上面寫原因', /已經有同一家/.test($('.pend-row[data-row="3"] .auto-why')?.textContent || ''));
  t.ok('結果講清楚核可幾筆、留下幾筆', /核可 1 筆/.test($('#pendMsg').textContent) && /留下 1 筆/.test($('#pendMsg').textContent),
    $('#pendMsg').textContent);

  calls.length = 0;
  win.eval(`window.confirm=()=>false;`);
  await win.eval('autoReviewOffers()');
  t.eq('跳出確認時按取消：什麼都不做', calls.length, 0);

  // 修改建議
  win.eval(`(()=>{ window.confirm=()=>true;
    EDIT_LIST=[{id:11, patch:{min_spend:300}, offers:${JSON.stringify(base.offers)}},
               {id:12, patch:{brand:'別的店'}, offers:${JSON.stringify(base.offers)}}];
    loadPendingEdits=async()=>{ document.querySelector('#editPendingList').innerHTML='<div class="pend-row" data-edit-row="12">x</div>'; };
    loadRejected=async()=>{}; loadPendingEditsPreview=async()=>{};
  })()`);
  await win.eval('autoReviewEdits()');
  await tick(win, 3);
  t.eq('修改建議：只套用沒疑慮的', calls.map((c) => [c[0], c[1].p_edit_id]), [['review_offer_edit', 11]]);
  t.ok('改店名的留下、寫原因', /改了店名/.test($('.pend-row[data-edit-row="12"] .auto-why')?.textContent || ''));

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
