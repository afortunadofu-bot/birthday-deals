/* v217 celine：「問卷回饋看能不能發通知給使用者，說其實我們已經有什麼功能在那裡了，謝謝他的回饋」

   - 後台「大家說了什麼」每一則都有回覆按鈕；會員的會發站內通知，訪客的講清楚收不到
   - 送出走 admin_reply_survey(p_id, p_reply)
   - 使用者的鈴鐺看得到「💌 謝謝你填問卷」＋他當時說的話＋回覆 */
const fs = require('fs');
const path = require('path');
const { boot, tick, makeSb, makeAsserts } = require('./harness');

const sql = fs.readFileSync(path.join(__dirname, '..', 'schema_v217_survey_reply.sql'), 'utf8');

(async () => {
  const t = makeAsserts('t123 v217 問卷回覆通知');
  const { win } = await boot();
  const doc = win.document;
  const $ = (s) => doc.querySelector(s);
  const $$ = (s) => [...doc.querySelectorAll(s)];

  /* ========== 後台：回覆按鈕 ========== */
  const sb = makeSb({ rpcs: { admin_reply_survey: { data: true, error: null } } });
  win.__sb = sb;
  win.__rows = [
    { id: 11, created_at: '2026-12-12T10:00:00Z', user_id: 'u1', profiles: { display_name: 'Sheng' },
      overall: 4, nps: 8, comment: '希望有深色模式' },
    { id: 12, created_at: '2026-12-11T10:00:00Z', user_id: null, overall: 5, nps: 9, comment: '可以只看附近的嗎' },
    { id: 13, created_at: '2026-12-10T10:00:00Z', user_id: 'u2', profiles: { display_name: '小美' },
      overall: 5, nps: 10, comment: '很好用', reply: '謝謝你！', replied_at: '2026-12-11T00:00:00Z' },
  ];
  win.eval(`sb=window.__sb; LIVE=true; myProfile={is_admin:true}; SV_RAW=window.__rows; SV_LABEL='全部時間';
    renderSurveyComments();`);

  const says = $$('#svComments .say');
  t.eq('三則留言都有回覆區', says.map((s) => !!s.querySelector('.sv-reply')), [true, true, true]);
  const btn = (i) => says[i].querySelector('.sv-reply-open').textContent.trim();
  t.ok('會員：回覆並通知他', /通知他/.test(btn(0)), btn(0));
  t.ok('訪客：講清楚收不到通知', /訪客收不到通知/.test(btn(1)), btn(1));
  t.ok('回過的顯示回覆內容，按鈕變「再回覆一次」',
    /已回覆/.test(says[2].textContent) && /謝謝你！/.test(says[2].textContent) && /再回覆一次/.test(btn(2)));
  t.ok('表單一開始是收起來的', says[0].querySelector('.sv-reply-form').hidden);

  says[0].querySelector('.sv-reply-open').click();
  const ta = says[0].querySelector('.sv-reply-text');
  t.ok('點了才打開，預設帶一句謝謝', !says[0].querySelector('.sv-reply-form').hidden && /謝謝/.test(ta.value), ta.value);
  ta.value = '深色模式已經有了！在網頁最下面可以切換，謝謝你的回饋～';
  says[0].querySelector('.sv-reply-send').click();
  await tick(win, 4);
  const call = sb.__calls.rpc.find((c) => c.name === 'admin_reply_survey');
  t.ok('送出呼叫 admin_reply_survey，帶 id 跟文字',
    !!call && call.params.p_id === 11 && /深色模式已經有了/.test(call.params.p_reply), JSON.stringify(call));
  const after = $$('#svComments .say')[0].textContent;
  t.ok('送出後馬上顯示已回覆', /已回覆/.test(after) && /深色模式已經有了/.test(after), after.replace(/\s+/g, ' ').slice(0, 160));

  /* 空白不送 */
  const before = sb.__calls.rpc.length;
  const s1 = $$('#svComments .say')[1];
  s1.querySelector('.sv-reply-open').click();
  s1.querySelector('.sv-reply-text').value = '   ';
  s1.querySelector('.sv-reply-send').click();
  await tick(win, 2);
  t.eq('空白回覆不送出', sb.__calls.rpc.length, before);

  /* ========== 使用者：鈴鐺 ========== */
  win.__sb2 = makeSb({
    tables: {
      notifications: [
        { id: 9, kind: 'survey_reply', title: '希望有深色模式',
          body_preview: '深色模式已經有了！在網頁最下面可以切換，謝謝你的回饋～',
          created_at: '2026-12-18T08:00:00Z', read_at: null },
      ],
    },
    rpcs: { mark_notifications_read: { data: null, error: null } },
  });
  win.eval('sb = window.__sb2; LIVE = true; me = {id:"u1"};');
  await win.openNotifDialog();
  await tick(win, 4);
  const n = $('#notifList .sub-item');
  const nt = n ? n.textContent.replace(/\s+/g, ' ') : '';
  t.ok('鈴鐺看得到「謝謝你填問卷」', /謝謝你填問卷/.test(nt), nt);
  t.ok('看得到他當時說的話', /你說：「希望有深色模式」/.test(nt), nt);
  t.ok('看得到回覆內容', /在網頁最下面可以切換/.test(nt), nt);
  t.ok('不會被當成優惠留言（點了不會開優惠）', n && !n.classList.contains('notif-row'));

  /* ========== SQL ========== */
  t.ok('survey_responses 加 reply／replied_at',
    /add column if not exists reply/.test(sql) && /add column if not exists replied_at/.test(sql));
  t.ok('notifications.kind 多 survey_reply，而且保留表裡已有的 kind',
    /'survey_reply'/.test(sql) && /select distinct kind from public\.notifications/.test(sql));
  t.ok('只有管理員能回覆', /admin_reply_survey[\s\S]*is_admin\(\)[\s\S]*raise exception/.test(sql));
  t.ok('會員才插通知，訪客回傳 false',
    /if v_user is null then\s+return false/.test(sql) && /'survey_reply'/.test(sql));
  t.ok('只開給登入的人呼叫（函式裡再擋管理員）',
    /grant execute on function public\.admin_reply_survey\(bigint, text\) to authenticated/.test(sql)
    && /revoke execute on function public\.admin_reply_survey\(bigint, text\) from public/.test(sql));

  process.exit(t.done() ? 0 : 1);
})();
