/* v218 celine：「依據回饋也要可以通知 通知你幫我寄」

   - 「一句回饋」每一則都能回覆並通知（原本只有問題回報能在「標記已完成」時留話）
   - 已完成的問題回報也能「再回覆一次」（當初用預設訊息結案，之後想補說改了什麼）
   - 都走既有的 admin_resolve_feedback，不用新 SQL
   - 鈴鐺上不再寫「你的問題回報已回覆」（稱讚也會收到），改成「你送出的回饋有回覆了」 */
const fs = require('fs');
const path = require('path');
const { boot, tick, makeSb, makeAsserts } = require('./harness');

const sql219 = fs.readFileSync(path.join(__dirname, '..', 'schema_v219_feedback_reply_quote.sql'), 'utf8');

(async () => {
  const t = makeAsserts('t124 v218 回饋回覆通知');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];

  const sb = makeSb({ rpcs: { admin_resolve_feedback: { data: null, error: null } } });
  win.__sb = sb;
  win.__fb = [
    { id: 86, type: 'praise', status: 'open', message: '超棒的！', created_at: '2026-12-17T10:00:00Z',
      display_name: '米鼠', account_email: 'a@example.com', admin_reply: null },
    { id: 70, type: 'praise', status: 'open', message: '好用', created_at: '2026-12-10T10:00:00Z',
      display_name: null, account_email: null, email: null, admin_reply: null },
    { id: 61, type: 'bug', status: 'resolved', message: '地圖點不到', created_at: '2026-12-01T10:00:00Z',
      display_name: '小明', account_email: 'b@example.com', admin_reply: '你回報的內容我們已經處理完成，謝謝提供！' },
    { id: 60, type: 'suggestion', status: 'open', message: '希望有深色模式', created_at: '2026-11-30T10:00:00Z',
      display_name: '小華', account_email: 'c@example.com', admin_reply: null },
  ];
  win.eval(`sb=window.__sb; LIVE=true; myProfile={is_admin:true}; FB_ROWS=window.__fb;
    document.querySelector('#fbStatusFilter') && (document.querySelector('#fbStatusFilter').value='all');
    renderFbList();`);

  /* ===== 一句回饋 ===== */
  const praise = $$('#praiseList .praise-row');
  t.eq('兩則一句回饋都有回覆框', praise.map((r) => !!r.querySelector('.sv-reply')), [true, true]);
  t.ok('會員：回覆並通知他', /通知他/.test(praise[0].querySelector('.sv-reply-open').textContent));
  t.ok('訪客：講清楚收不到通知', /訪客收不到通知/.test(praise[1].querySelector('.sv-reply-open').textContent));

  praise[0].querySelector('.sv-reply-open').click();
  const ta = praise[0].querySelector('.sv-reply-text');
  t.ok('預設帶一句謝謝', /謝謝/.test(ta.value), ta.value);
  ta.value = '謝謝你的支持，生日快樂！';
  praise[0].querySelector('.sv-reply-send').click();
  await tick(win, 4);
  const call = sb.__calls.rpc.find((c) => c.name === 'admin_resolve_feedback');
  t.ok('送出走 admin_resolve_feedback，帶 id 跟文字',
    !!call && call.params.p_id === 86 && call.params.p_reply === '謝謝你的支持，生日快樂！', JSON.stringify(call));
  const p0 = $$('#praiseList .praise-row')[0].textContent;
  t.ok('送出後顯示已回覆，按鈕變再回覆一次', /已回覆/.test(p0) && /生日快樂/.test(p0) && /再回覆一次/.test(p0));

  /* ===== 已完成的問題回報可以再回一次 ===== */
  const rows = $$('#fbList .rep');
  const done = rows.find((r) => r.textContent.includes('地圖點不到'));
  t.ok('已完成的回報顯示當初的回覆', done && /已回覆/.test(done.textContent) && /已經處理完成/.test(done.textContent));
  t.ok('已完成的回報有「再回覆一次」', done && /再回覆一次/.test(done.querySelector('.sv-reply-open').textContent));
  done.querySelector('.sv-reply-open').click();
  t.ok('再回一次時帶出原本的回覆讓她改', /已經處理完成/.test(done.querySelector('.sv-reply-text').value));
  done.querySelector('.sv-reply-text').value = '地圖的點現在比較好按了，謝謝你！';
  done.querySelector('.sv-reply-send').click();
  await tick(win, 4);
  const call2 = sb.__calls.rpc.filter((c) => c.name === 'admin_resolve_feedback').pop();
  t.ok('再回一次也送 admin_resolve_feedback', call2 && call2.params.p_id === 61 && /比較好按/.test(call2.params.p_reply));

  const open = $$('#fbList .rep').find((r) => r.textContent.includes('希望有深色模式'));
  t.ok('未完成的照舊用「標記已完成」，不重複一個回覆框', open && !open.querySelector('.sv-reply')
    && /標記已完成/.test(open.textContent));

  /* ===== 問卷的回覆框沒被這次改壞 ===== */
  win.__rows = [{ id: 5, created_at: '2026-12-12T10:00:00Z', user_id: 'u1', profiles: { display_name: 'S' },
    overall: 4, nps: 8, comment: '想要深色' }];
  win.eval(`SV_RAW=window.__rows; SV_LABEL='全部'; renderSurveyComments();`);
  t.ok('問卷留言照樣有回覆並通知他', /通知他/.test($('#svComments .sv-reply-open').textContent));

  /* ===== 鈴鐺 ===== */
  win.__sb2 = makeSb({
    tables: { notifications: [{ id: 1, kind: 'feedback_reply', title: '超棒的！', body_preview: '謝謝你的支持，生日快樂！',
      created_at: '2026-12-18T08:00:00Z', read_at: null }] },
    rpcs: { mark_notifications_read: { data: null, error: null } },
  });
  win.eval('sb = window.__sb2; me = {id:"u1"};');
  await win.openNotifDialog();
  await tick(win, 4);
  const nt = $('#notifList').textContent;
  t.ok('鈴鐺寫「你送出的回饋有回覆了」（稱讚也通用）', /你送出的回饋有回覆了/.test(nt), nt.replace(/\s+/g, ' ').slice(0, 120));
  t.ok('不再寫「問題回報」', !/問題回報已回覆/.test(nt));
  // v219 celine：「回覆要讓使用者看到他之前留言了什麼」
  t.ok('v219：看得到他當時說的話', /你說：「超棒的！」/.test(nt), nt.replace(/\s+/g, ' ').slice(0, 160));

  /* ===== v219 SQL ===== */
  t.ok('v219：admin_resolve_feedback 插通知時帶 title（他的留言）',
    /returning user_id, message into v_user, v_msg/.test(sql219)
    && /insert into public\.notifications \(user_id, kind, brand, title, body_preview, actor_name\)/.test(sql219));
  t.ok('v219：簽名跟 v34 一樣（前端不用改）',
    /admin_resolve_feedback\(p_id bigint, p_reply text default ''\)\s*returns void/.test(sql219));
  t.ok('v219：舊通知只補空的 title，不刪東西',
    /n\.title = ''/.test(sql219) && !/\bdelete\b/i.test(sql219.replace(/--.*$/gm, '')));

  process.exit(t.done() ? 0 : 1);
})();
