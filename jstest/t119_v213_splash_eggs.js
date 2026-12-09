/* v213 celine：「要有 loading 頁」「其他的開始做」（彩蛋規劃裡的 1、3、4、7、10） */
const { boot, tick, makeAsserts, readRawIndex } = require('./harness');

(async () => {
  const t = makeAsserts('t119 v213 loading 頁＋其他彩蛋');
  const html = readRawIndex();
  t.ok('index.html 一開始就有 loading 頁（不等主程式）', /id="splash"/.test(html) && /id="splashBoot"/.test(html));
  t.ok('主程式沒載到也會自己拿掉（4.5 秒保險）', /setTimeout\(function\(\)\{var s=document\.getElementById\('splash'\)/.test(html));
  t.ok('同一個分頁重新整理不再顯示', /sxr_splashed/.test(html));

  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  await tick(win, 3);
  await new Promise((r) => setTimeout(r, 500));
  t.ok('資料畫上去之後 loading 頁就淡出／拿掉', !$('#splash') || $('#splash').classList.contains('out'));

  win.eval(`window.__SXR_NO_EGGS=false; window.__toast=[]; showToast=(m)=>window.__toast.push(m);
    localStorage.removeItem(EGG_KEY);`);
  const toasts = () => win.eval('window.__toast');

  /* 7. 生日倒數 */
  win.eval(`$('#bmonth').value='12'; $('#bday').value='12';`);
  t.eq('12/9 → 生日 12/12：還有 3 天', win.eval('eggCountdown(new Date(2026,11,9))'), 3);
  t.ok('…logo 旁邊看得到', !$('#bdayCountdown').classList.contains('hidden') && /還有 3 天/.test($('#bdayCountdown').textContent));
  t.eq('生日當天：今天生日', win.eval('eggCountdown(new Date(2026,11,12))'), 0);
  t.ok('…寫「今天生日」', /今天生日/.test($('#bdayCountdown').textContent));
  t.eq('20 天前也看得到（數字調小：30 天內都顯示）', win.eval('eggCountdown(new Date(2026,10,22))'), 20);
  t.eq('還有 31 天以上：不顯示', win.eval('eggCountdown(new Date(2026,10,10))'), null);
  t.ok('…藏起來', $('#bdayCountdown').classList.contains('hidden'));
  t.eq('跨年：12/28 → 生日 1/2 還有 5 天', (() => { win.eval(`$('#bmonth').value='1'; $('#bday').value='2';`);
    return win.eval('eggCountdown(new Date(2026,11,28))'); })(), 5);
  win.eval(`$('#bmonth').value=''; $('#bday').value='';`);
  t.eq('沒填生日：不顯示', win.eval('eggCountdown(new Date(2026,11,9))'), null);

  /* 3. 收藏里程碑 */
  t.ok('收藏第 3 家就跳（數字調小）', win.eval('eggWishMilestone(3)') === true && /收藏第 3 家/.test(toasts().join()));
  t.ok('同一個數字不會再跳', win.eval('eggWishMilestone(3)') === false);
  t.ok('第 4 家不跳', win.eval('eggWishMilestone(4)') === false);
  t.ok('第 10、30 家跳', win.eval('eggWishMilestone(10)') === true && win.eval('eggWishMilestone(30)') === true);

  /* 4. 清單到底 */
  t.ok('清單不到 10 筆：不算', win.eval('GRID_LIST=new Array(5).fill({}); GRID_SHOWN=5; eggListEnd()') === false);
  t.ok('還沒全部畫完：不算', win.eval('GRID_LIST=new Array(40).fill({}); GRID_SHOWN=30; eggListEnd()') === false);
  t.ok('12 筆的清單滑到底就算（數字調小）', win.eval('GRID_LIST=new Array(12).fill({}); GRID_SHOWN=12; eggListEnd()') === true
    && !$('#eggEnd').classList.contains('hidden') && /這 12 家你都看完了/.test($('#eggEnd').textContent));
  t.ok('一次造訪只一次', win.eval('eggListEnd()') === false);

  /* 滑過第 30 家 */
  win.eval(`(()=>{ const g=$('#grid'); g.innerHTML=''; for(let i=0;i<35;i++){ const d=document.createElement('div'); g.appendChild(d); } window.__toast.length=0; })()`);
  t.ok('滑過第 30 家：跳一句', win.eval('eggSeenMany()') === true && /已經看了 30 家/.test(toasts().join()));
  t.ok('一次造訪只一次', win.eval('eggSeenMany()') === false);

  /* 1. 逛 5 分鐘 */
  win.eval(`WISH=new Set(['1','2','3']); window.__toast.length=0;`);
  t.eq('5 分鐘就提醒（數字調小）', win.eval('EGG_LONG_MS'), 5 * 60 * 1000);
  t.ok('時間到：提醒喝水，順便說收藏了幾家', win.eval('eggLongVisit()') === true && /5 分鐘/.test(toasts()[0]) && /3 家/.test(toasts()[0]));
  t.ok('一次造訪只一次', win.eval('eggLongVisit()') === false);

  /* 10. 分頁標題 */
  const setVis = (v) => Object.defineProperty(doc, 'visibilityState', { configurable: true, get: () => v });
  const orig = doc.title;
  setVis('hidden'); doc.dispatchEvent(new win.Event('visibilitychange'));
  t.eq('切走：標題變了', doc.title, '🎂 優惠還在等你～');
  setVis('visible'); doc.dispatchEvent(new win.Event('visibilitychange'));
  t.eq('切回來：恢復', doc.title, orig);

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
