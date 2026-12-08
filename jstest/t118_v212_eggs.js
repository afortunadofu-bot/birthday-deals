/* v212 小彩蛋（celine 選了 2、5、6、8、9）：深夜一句話、搜尋飄氣球、連續報到徽章、生日月換裝、Konami 祕技。
   全部只用 localStorage，不打 Supabase；測試環境預設關著（__SXR_NO_EGGS），這一支自己打開。 */
const { boot, tick, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t118 v212 小彩蛋');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];
  win.eval(`window.__SXR_NO_EGGS=false; window.__toast=[]; showToast=(m)=>window.__toast.push(m);
    window.__net=0; const _f=window.fetch; window.fetch=(...a)=>{ window.__net++; return _f?_f(...a):Promise.reject(); };`);
  const toasts = () => win.eval('window.__toast');
  const reset = () => win.eval(`localStorage.removeItem(EGG_KEY); window.__toast.length=0;`);

  /* 2. 深夜 */
  reset();
  t.ok('凌晨 2 點：跳一句', win.eval('eggLateNight(new Date(2026,11,8,2,0))') === true && /這麼晚/.test(toasts()[0] || ''));
  t.ok('同一晚再打開：不再跳', win.eval('eggLateNight(new Date(2026,11,8,3,30))') === false);
  t.ok('跨過半夜也算同一晚（23:50 之後的 00:10）', (() => { reset();
    win.eval('eggLateNight(new Date(2026,11,9,0,10))'); return win.eval('eggLateNight(new Date(2026,11,9,1,10))') === false; })());
  t.ok('隔天晚上可以再跳', win.eval('eggLateNight(new Date(2026,11,10,1,0))') === true);
  t.ok('白天不跳', win.eval('eggLateNight(new Date(2026,11,10,14,0))') === false);

  /* 6. 連續報到 */
  reset();
  const day = (d) => `new Date(2026,11,${d},12,0)`;
  [1, 2].forEach((d) => win.eval(`eggStreak(${day(d)})`));
  t.ok('連續 2 天：還沒有徽章', toasts().length === 0);
  t.eq('第 3 天：拿到 3 天徽章', win.eval(`eggStreak(${day(3)})`), 3);
  t.ok('…有跳出來', /連續 3 天/.test(toasts().join()));
  t.eq('同一天再開：不重算', win.eval(`eggStreak(${day(3)})`), null);
  [4, 5, 6].forEach((d) => win.eval(`eggStreak(${day(d)})`));
  t.eq('第 7 天：7 天徽章', win.eval(`eggStreak(${day(7)})`), 7);
  win.eval(`eggStreak(${day(9)})`);   // 斷掉
  t.eq('斷掉一天就從 1 重算', win.eval('eggState().streak'), 1);

  /* 5. 搜尋氣球 */
  t.ok('搜「生日快樂」會飄', win.eval(`eggSearch('生日快樂')`) === true && $$('.egg-balloon').length > 0);
  t.ok('同一次造訪同一個字只飄一次', win.eval(`eggSearch('生日快樂')`) === false);
  t.ok('「蛋糕」也算', win.eval(`eggSearch('想吃蛋糕')`) === true);
  t.ok('一般搜尋不飄', win.eval(`eggSearch('麥當勞')`) === false);

  /* 8. 生日月換裝 */
  win.eval(`$('#bmonth').value='12'`);
  t.ok('生日在這個月：頁首換裝', win.eval('eggBdayMonth(new Date(2026,11,8))') === true && doc.body.classList.contains('bday-month'));
  t.ok('不是這個月：拿掉', win.eval('eggBdayMonth(new Date(2027,0,8))') === false && !doc.body.classList.contains('bday-month'));
  win.eval(`$('#bmonth').value=''; eggBdayMonth();`);
  t.ok('沒填生日：不換裝', !doc.body.classList.contains('bday-month'));

  /* 9. Konami */
  const press = (k) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { key: k, bubbles: true }));
  ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'].forEach(press);
  t.ok('↑↑↓↓←→←→BA：掉蛋糕', !!$('.egg-rain') && $$('.egg-rain i').length >= 20);
  doc.querySelector('.egg-rain')?.remove();
  const input = $('#q');
  ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    .forEach((k) => input.dispatchEvent(new win.KeyboardEvent('keydown', { key: k, bubbles: true })));
  t.ok('在輸入框裡打字不會觸發', !$('.egg-rain'));
  ['ArrowUp', 'ArrowDown', 'b', 'a'].forEach(press);
  t.ok('按錯順序不會觸發', !$('.egg-rain'));

  t.eq('全部都沒有連網', win.eval('window.__net'), 0);

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
