/* v214 回饋（12/7～12/9）：
   - Sandy：「希望篩選可以增加分類，如：只看餐廳」→ 分類那一列搬到地區下面
   - Jummmp：「加入會員的連結（例如 line 官網之類的）」→ 會員取得方式裡的網址變成「加入會員 ↗」
   - 12/9 一天 12 則「這筆重複了」都沒寫跟哪一筆 → 要寫才送得出去，並指向「🙈 不想看到這家」 */
const { boot, tick, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t120 v214 分類往上、會員連結、重複回報要寫哪一筆');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);

  /* 分類往上 */
  const rows = [...doc.querySelectorAll('#filterSheet .filt-row')];
  const idx = (sel) => rows.findIndex((r) => r.querySelector(sel));
  t.ok('分類在地區之後、會員之前', idx('#regionChips') < idx('#cats') && idx('#cats') < idx('#memChips'),
    `地區 ${idx('#regionChips')}、分類 ${idx('#cats')}、會員 ${idx('#memChips')}`);
  t.ok('「不看」跟著分類一起', idx('#catsEx') === idx('#cats') + 1);
  t.ok('分類只有一列（沒有搬成兩份）', doc.querySelectorAll('#cats').length === 1);

  /* 會員連結 */
  const mk = (txt) => { const d = doc.createElement('div'); d.innerHTML = win.eval(`memberKv(${JSON.stringify(txt)})`); return d; };
  const a = mk('LINE 官方帳號加好友 https://lin.ee/abc123 加入就有');
  const link = a.querySelector('a');
  t.ok('網址變成「加入會員 ↗」', !!link && link.textContent === '加入會員 ↗' && link.getAttribute('href') === 'https://lin.ee/abc123');
  t.ok('開新分頁', link && link.getAttribute('target') === '_blank' && /noopener/.test(link.getAttribute('rel')));
  t.ok('前後的字照樣在', /LINE 官方帳號加好友/.test(a.textContent) && /加入就有/.test(a.textContent));
  t.ok('javascript: 不會變連結', !mk('javascript:alert(1)').querySelector('a'));
  t.ok('沒寫：顯示「—」', /—/.test(mk('').textContent));
  t.ok('沒網址：照字面', !mk('Ocard APP 會員').querySelector('a'));

  /* 重複回報要寫哪一筆 */
  const sent = [];
  win.__sent = sent;
  win.eval(`LIVE=true; me={id:'u1'}; sb={ from:()=>({ insert:(r)=>{ window.__sent.push(r); return Promise.resolve({error:null}); } }) };`);
  win.eval(`openFeedback('duplicate', '#69 這味泰泰 這筆跟別筆重複：')`);
  t.ok('打開時就提示：只是不想看到可以按「不想看到這家」', /不想看到這家/.test($('#fbMsgBox').textContent));
  $('#btnFbSubmit').click();
  await tick(win, 3);
  t.eq('沒補跟哪一筆：不送', sent.length, 0);
  t.ok('…講為什麼', /還沒寫跟哪一筆重複/.test($('#fbMsgBox').textContent));
  $('#fbMsg').value = '#69 這味泰泰 這筆跟別筆重複：#88 這味泰泰（信義店）';
  $('#btnFbSubmit').click();
  await tick(win, 4);
  t.ok('補了就送得出去', sent.length === 1 && /#88/.test(sent[0].message || ''), JSON.stringify(sent));

  // 一般的問題回報不受影響
  sent.length = 0;
  win.eval(`openFeedback('bug')`);
  $('#fbMsg').value = '地圖打不開';
  $('#btnFbSubmit').click();
  await tick(win, 4);
  t.eq('一般回報照常送', sent.length, 1);

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
