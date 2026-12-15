/* v216 celine：「自動審核是開了之後從此自動打勾」
   審核頁「網站顯示設定」多一個 auto_review 開關；打開之後由資料庫（schema_v216）在投稿送進來時自己審。 */
const fs = require('fs');
const path = require('path');
const { boot, makeAsserts } = require('./harness');

(async () => {
  const t = makeAsserts('t122 v216 自動審核開關');
  const { win } = await boot();

  t.ok('開關清單裡有 auto_review', win.eval('FLAG_KEYS').includes('auto_review'));
  t.ok('有中文名稱', /自動審核/.test(win.eval('FLAG_LABEL.auto_review') || ''));
  t.ok('說明講清楚打開之後會怎樣、有疑慮的照舊進待審、可以退回',
    /送進來/.test(win.eval('FLAG_NOTE.auto_review')) && /照舊進待審/.test(win.eval('FLAG_NOTE.auto_review'))
    && /退回/.test(win.eval('FLAG_NOTE.auto_review')));
  t.ok('排在「老手自動通過」下面', (() => { const g = win.eval('FLAG_GROUPS.map(x=>x.key)');
    return g.indexOf('auto_review') === g.indexOf('auto_approve') + 1; })());

  const sql = fs.readFileSync(path.join(__dirname, '..', 'schema_v216_auto_review.sql'), 'utf8');
  t.ok('預設關著', /values \('auto_review', false\)/.test(sql));
  t.ok('白名單照現有的 key 重建（不會漏掉舊的）', /select key as k from public\.site_settings union select 'auto_review'/.test(sql));
  t.ok('投稿、修改建議都掛觸發器', /create trigger offers_auto_review\s+after insert on public\.offers/.test(sql)
    && /create trigger offer_edits_auto_review\s+after insert on public\.offer_edits/.test(sql));
  t.ok('開關沒開就什麼都不做', (sql.match(/where key = 'auto_review'/g) || []).length === 2
    && (sql.match(/if not coalesce\(v_on, false\) then return null;/g) || []).length === 2);
  t.ok('被停權的照舊進待審', (sql.match(/is_banned/g) || []).length >= 2);
  t.ok('規則跟按鈕一樣：縣市、內容長度、像廣告、同一家',
    /array_length\(new\.regions, 1\)/.test(sql) && /char_length\(btrim\(coalesce\(new\.offer/.test(sql)
    && /auto_review_spam/.test(sql) && /auto_review_dup\(new\.id, new\.brand\)/.test(sql));
  t.ok('修改建議：改店名、清空欄位、砍半都留下', /k = 'brand'/.test(sql) && /'""'::jsonb/.test(sql) && /\* 0\.5/.test(sql));
  t.ok('自動通過的標 auto_approved／auto_applied（「自動上架的」那一塊看得到、退得回去）',
    /auto_approved = true/.test(sql) && /auto_applied = true, auto_prev = v_prev/.test(sql));
  t.ok('v144 已經放行的不重寫', /where id = new\.id and status = 'pending'/.test(sql));

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
