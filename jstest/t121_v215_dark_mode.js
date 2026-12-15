/* v215 問卷（Sheng 12/12）：「剛開始用，希望預設使用介面是暗色系的，白底的刺眼」
   → 跟系統（手機深色就深色）＋頁尾可以切「跟系統／淺色／深色」，記在這台裝置；選了深色開站就是深色、不閃白。 */
const { boot, makeAsserts, readRawIndex } = require('./harness');

(async () => {
  const t = makeAsserts('t121 v215 深色模式');
  const html = readRawIndex();
  t.ok('有深色的變數（手動選深色）', /:root\[data-theme="dark"\]\{[^}]*--surface:#1d1d26/.test(html));
  t.ok('跟系統：系統深色時也套（除非自己選了淺色）', /@media \(prefers-color-scheme: dark\)\{\s*:root:not\(\[data-theme="light"\]\)\{/.test(html));
  const tb = html.indexOf('<script id="themeBoot">');
  t.ok('畫面畫出來之前就套上（head 裡的小程式，不閃白）', tb > 0 && tb < html.indexOf('</head>')
    && /sxr_theme/.test(html.slice(tb, tb + 300)));

  const { win } = await boot();
  const doc = win.document;
  const $$ = (s) => [...doc.querySelectorAll(s)];
  const btn = (v) => $$('#themePick [data-theme-v]').find((b) => b.dataset.themeV === v);
  t.eq('頁尾有三顆：跟系統／淺色／深色', $$('#themePick [data-theme-v]').map((b) => b.textContent.trim()), ['跟系統', '淺色', '🌙 深色']);
  t.ok('預設是跟系統', btn('').getAttribute('aria-pressed') === 'true' && !doc.documentElement.hasAttribute('data-theme'));

  btn('dark').click();
  t.eq('按深色：整頁換成深色', doc.documentElement.getAttribute('data-theme'), 'dark');
  t.eq('記在這台裝置', win.localStorage.getItem('sxr_theme'), 'dark');
  t.ok('按鈕亮起來', btn('dark').getAttribute('aria-pressed') === 'true' && btn('').getAttribute('aria-pressed') === 'false');

  btn('light').click();
  t.eq('按淺色：就算系統是深色也用淺色', doc.documentElement.getAttribute('data-theme'), 'light');

  btn('').click();
  t.ok('按跟系統：拿掉設定', !doc.documentElement.hasAttribute('data-theme') && win.localStorage.getItem('sxr_theme') === null);

  process.exit(t.done() ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
