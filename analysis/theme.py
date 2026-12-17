#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""作品集站的共用外殼：CSS、頁首頁尾、導覽、幾個反覆用到的小元件。

所有頁面（首頁、三個案例、SQL 報告）都從這裡拿版型，所以改一次全站一起變。
顏色全部走 CSS 變數，深色模式只是換一組變數，沒有第二套樣式表。
"""

from scrub import SCRUB_HTML  # noqa: E402
import html

# Google Analytics 4（跟個人網頁同一個資源，作品集在 celine.fu/work/ 底下）
GA_SNIPPET = r"""<script async src="https://www.googletagmanager.com/gtag/js?id=G-SM2LCBCC5P"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// 本機預覽不算進流量
if (!/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
  gtag('js', new Date()); gtag('config', 'G-SM2LCBCC5P');
}
</script>
<script>
// 瀏覽人數（數字只在 vault 看得到）：每開一頁算一次瀏覽，同一個瀏覽器第一次來算一位訪客。
// 本機預覽、開過 vault 的瀏覽器（她自己）不算。只送出一個 +1 請求，不帶來源網址。
(function () { try {
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname) || localStorage.getItem("cf-me")) return;
  var u = "https://abacus.jasoncameron.dev/hit/celine-fu-site/", o = { referrerPolicy: "no-referrer", cache: "no-store" };
  fetch(u + "views", o).catch(function () {});
  if (!localStorage.getItem("cf-v")) { localStorage.setItem("cf-v", "1"); fetch(u + "visitors", o).catch(function () {}); }
} catch (e) {} })();
</script>"""

# 「回上一頁」類的連結：如果剛好是從那一頁來的，就用瀏覽器的上一頁，
# 回去會停在原本捲到的地方，不會跳回最上面或固定錨點。
BACK_JS = r"""<script>
(function () {
  var SEL = "a[data-back], a.back, a.brand, .ctx a, .jump a, a.nbh-b, .nbh-x a, .nbh-nav a";
  function norm(u) { return u.origin + u.pathname.replace(/index\.html$/, ""); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(SEL);
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.referrer || history.length < 2) return;
    try {
      if (norm(new URL(document.referrer)) !== norm(new URL(a.href, location.href))) return;
    } catch (err) { return; }
    e.preventDefault();
    history.back();
  });
  // 有些瀏覽器回上一頁時會重新載入，自己記住位置再捲回去
  var key = "sy:" + location.pathname;
  addEventListener("pagehide", function () {
    try { sessionStorage.setItem(key, String(scrollY)); } catch (err) {}
  });
  try {
    var nav = performance.getEntriesByType("navigation")[0];
    var y = +sessionStorage.getItem(key);
    if (nav && nav.type === "back_forward" && y && scrollY < 10) {
      var s = document.documentElement.style, b = s.scrollBehavior;
      s.scrollBehavior = "auto"; scrollTo(0, y); s.scrollBehavior = b;
    }
  } catch (err) {}
})();
</script>"""


SITE = "傅聖嵐｜分析筆記"
NAV = [
    ("index.html", "目錄"),
    ("birthday-deals.html", "壽星日"),
    ("bandary.html", "Bandary"),
    ("relatestats.html", "RelateStats"),
    ("ml-autofill.html", "ML 預填"),
    ("venue-clusters.html", "商圈聚類"),
    ("billing-forecast.html", "請款預估"),
    ("sql-report.html", "SQL 報告"),
]

# 同一個案子在個人網頁那邊看背景與結果。筆記頁最上面放這條，兩邊互相連得到。
BACK = {
    "birthday-deals.html": "../case/s-birthday.html",
    "sql-report.html": "../case/s-birthday.html",
    "venue-clusters.html": "../case/s-venues.html",
    "bi-dashboards.html": "../case/s-birthday.html",
    "ml-autofill.html": "../index.html#r-s-ml",
    "bandary.html": "../index.html#r-s-apps",
    "relatestats.html": "../index.html#r-s-apps",
}


def esc(s):
    return html.escape(str(s if s is not None else ""))


def stat(label, value, sub=None, tone=""):
    t = f' data-tone="{tone}"' if tone else ""
    s = f'<div class="stat-sub">{esc(sub)}</div>' if sub else ""
    return (f'<div class="stat"{t}><div class="stat-label">{esc(label)}</div>'
            f'<div class="stat-value">{value}</div>{s}</div>')


def stats(items):
    return f'<div class="stats">{"".join(items)}</div>'


def pending(text):
    """還沒算出數字的指標，就寫它的資料來源。不要塞一個編出來的數字，
    也不要在對外的頁面上列自己還缺什麼——那是工作清單，不是作品。"""
    return f'<span class="pending">來源：{esc(text)}</span>'


def card(title, body, no=None, anchor=None):
    a = f' id="{esc(anchor)}"' if anchor else ""
    n = f'<div class="qno">{esc(no)}</div>' if no else ""
    h = f"<h2>{esc(title)}</h2>" if title else ""
    return f'<section class="card"{a}>{n}{h}{body}</section>'


def case_card(href, name, one_line, bullets, status):
    lis = "".join(f"<li>{b}</li>" for b in bullets)
    return (f'<a class="case" href="{esc(href)}">'
            f'<div class="case-head"><span class="case-name">{esc(name)}</span>'
            f'<span class="case-status">{esc(status)}</span></div>'
            f'<p class="case-line">{esc(one_line)}</p>'
            f'<ul class="case-points">{lis}</ul>'
            f'<span class="case-go">打開筆記 →</span></a>')


def metric_table(rows):
    """指標表：指標／怎麼定義／現在多少。還沒有數字的就寫它的來源。"""
    body = "".join(
        f'<tr><th scope="row">{esc(n)}</th><td>{esc(d)}</td><td>{v}</td></tr>'
        for n, d, v in rows)
    return ('<table class="metrics"><thead><tr><th>指標</th><th>怎麼算</th>'
            f'<th>現況／來源</th></tr></thead><tbody>{body}</tbody></table>')


def timeline(rows):
    """決策紀錄：版本／做了什麼／為什麼／看什麼數字判斷。"""
    body = "".join(
        f'<li><div class="tl-head"><span class="tl-ver">{esc(v)}</span>'
        f'<span class="tl-what">{w}</span></div>'
        f'<p class="tl-why">{why}</p></li>' for v, w, why in rows)
    return f'<ol class="timeline">{body}</ol>'


def page(*, filename, title, lead, meta, body, desc=""):
    # 表格一律包一層可以左右捲的框：欄多的表（混淆矩陣、模型比較）不會撐出卡片
    import re as _re
    body = _re.sub(r"<table\b", '<div class="tsc"><table', body)
    body = body.replace("</table>", "</table></div>")
    def nav_item(href, text):
        on = ' class="on"' if href == filename else ""
        return f'<a href="{esc(href)}"{on}>{esc(text)}</a>'

    nav = "".join(nav_item(h, t) for h, t in NAV)
    big = ('<p class="nh-w" aria-hidden="true"><span><i>ANALYSIS</i></span>'
           '<span><i>NOTES<b class="nh-dot">.</b></i></span></p>') if filename == "index.html" else ""
    if filename == "index.html":
        ctx = '<p class="ctx">背景和成果寫在<a href="../">個人網頁</a>，這裡放計算過程。</p>'
    elif filename in BACK:
        ctx = (f'<p class="ctx">這頁是計算過程。<a href="{BACK[filename]}">'
               '這個案子的背景與結果 →</a></p>')
    else:
        ctx = ""
    return f"""<!doctype html>
<html lang="zh-Hant"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{"分析筆記｜傅聖嵐" if filename == "index.html" else "分析筆記｜" + esc(title)}</title>
<meta name="description" content="{esc(desc or lead)}">
<meta name="robots" content="index, follow, noimageindex, max-image-preview:none">
<link rel="alternate" hreflang="zh-Hant" href="https://afortunadofu-bot.github.io/celine.fu/work/{"" if filename == "index.html" else filename}">
<link rel="alternate" hreflang="en" href="https://afortunadofu-bot.github.io/celine.fu/work/en/{"" if filename == "index.html" else filename}">
<link rel="alternate" hreflang="x-default" href="https://afortunadofu-bot.github.io/celine.fu/work/en/{"" if filename == "index.html" else filename}">
<link rel="icon" href="../img/icon-work.svg" type="image/svg+xml">
<link rel="alternate icon" href="../img/icon-work-32.png" sizes="32x32">
<meta name="theme-color" content="#15140f">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700;900&family=Noto+Sans+TC:wght@400;500;700&family=Archivo+Black&family=IBM+Plex+Mono:wght@500&display=swap">
<style>{CSS}{DG_CSS}</style>
{GA_SNIPPET}
</head>
<body class="{"is-home" if filename == "index.html" else "is-note"}">
<div class="prog" id="prog"></div>
{NBAR}
<header class="top">
  <div class="wrap">
    <a class="brand" href="../">← 傅聖嵐 Fu Sheng-Lan</a>
    <p class="eyebrow">ANALYSIS NOTES<span class="eyebrow-dot">·</span>分析筆記</p>
    {big}
    <h1>{esc(title)}</h1>
    <p class="sub">{lead}</p>
    <p class="byline">{meta}</p>
    {ctx}
    <nav class="jump">{nav}</nav>
    <button class="theme" type="button" aria-label="切換深淺色">◐</button>
  </div>
</header>
<div class="nmq" aria-hidden="true"><div class="nmq-t">{MARQUEE}</div></div>
<main class="wrap">
{body}
</main>
<footer class="wrap foot-note">
  <p class="site-links">
    <a href="../">個人網頁</a>　·　
    <a href="https://afortunadofu-bot.github.io/celinefubrandpage/">小數據所</a>　·　
    <a href="index.html">分析筆記（你在這）</a>
  </p>
  <p>{esc(SITE)}　·　內容與圖表由 <code>analysis/</code> 的 Python 產生，
     資料換一版重跑就會更新；三個站共用一份
     <a href="stats.json">stats.json</a>。</p>
</footer>
<script>
(function () {{
  var prog = document.getElementById('prog');
  function onScroll() {{
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }}
  addEventListener('scroll', onScroll, {{ passive: true }});
  addEventListener('resize', onScroll); onScroll();

  var btn = document.querySelector('.theme'), root = document.documentElement;
  try {{ var s = localStorage.getItem('sdl-theme'); if (s) root.dataset.theme = s; }} catch (e) {{}}
  btn.addEventListener('click', function () {{
    var dark = root.dataset.theme === 'dark' ||
      (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.theme = dark ? 'light' : 'dark';
    try {{ localStorage.setItem('sdl-theme', root.dataset.theme); }} catch (e) {{}}
  }});
}})();
</script>
{SCRUB_HTML}
{BACK_JS}
{NOTES_EGG}
{MASCOT}
</body></html>"""


_TOOLS = ["SQL", "PYTHON", "POWER BI", "TABLEAU", "DAX", "SCIKIT-LEARN", "BALLTREE", "BM25",
          "WINDOW FUNCTIONS", "CASH FLOW", "METRICS"]
MARQUEE = "".join(f"<span>{t}</span>" for t in _TOOLS) * 2

# 分析筆記專用的彩蛋。英文頁（work/en/）是把中文頁翻過去的，script 不會被翻，所以這裡自己判斷語言。
from diagrams import DG_CSS  # noqa: E402
from nbar import NBAR  # noqa: E402
from mascot import mascot as _m
MASCOT = _m("../img/mascot/")

NOTES_EGG = r"""<div class="egg-t" id="eggT" role="status" aria-live="polite"></div>
<script>
(function () {
  var EN = /\/en\//.test(location.pathname) || document.documentElement.lang === "en";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = document.getElementById("eggT"), tm;
  function say(zh, en) {
    T.textContent = EN ? en : zh; T.classList.add("on");
    clearTimeout(tm); tm = setTimeout(function () { T.classList.remove("on"); }, 3400);
  }
  // 1. console
  try {
    console.log("%cSELECT * FROM visitors WHERE opened_devtools = 1;", "font:600 14px monospace;color:#e0ad3a");
    console.log(EN ? "→ 1 row. Hi. Every chart here is plain SVG written by Python. Try notebook()."
                   : "→ 1 row。嗨。這裡每張圖都是 Python 直接寫出來的 SVG，沒有圖表套件。打 notebook() 試試。");
    var n = 0;
    window.notebook = function () {
      var m = [["In [1]: 執行完畢。結果跟上次一樣，因為資料沒變。", "In [1]: done. Same result as last time, because the data didn't change."],
               ["In [2]: 還是一樣。這叫可重現。", "In [2]: still the same. That's called reproducible."],
               ["In [3]: Kernel 想休息了。", "In [3]: the kernel would like a break."]][Math.min(n++, 2)];
      say(m[0], m[1]); return EN ? m[1] : m[0];
    };
  } catch (e) {}
  // 2. 在頁面上打字
  var buf = "", words = {
    "null": ["NULL 不等於 NULL。這是 SQL 裡最誠實的一句話。", "NULL does not equal NULL. The most honest line in SQL."],
    "regress": ["相關不等於因果。（經濟系畢業的人每天要講一次）", "Correlation is not causation. (Economics grads say this daily.)"],
    "pvalue": ["p = 0.049。我們都知道你在想什麼。", "p = 0.049. We all know what you're thinking."],
    "vlookup": ["這裡用 JOIN。VLOOKUP 已經退休了，祝它幸福。", "We use JOIN here. VLOOKUP has retired. Wish it well."],
    "dax": ["CALCULATE() 又改了一次篩選條件。", "CALCULATE() just changed the filter context again."],
    "excel": ["Ctrl+Z 救不了人生，但救得了試算表。", "Ctrl+Z can't fix life, but it fixes spreadsheets."]
  };
  addEventListener("keydown", function (e) {
    var tg = e.target, tag = tg && tg.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (tg && tg.isContentEditable)) return;
    if (e.key === "Enter" && e.shiftKey) { say("Cell 已執行（其實這是網頁）。", "Cell executed. (It's a web page, really.)"); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-10);
    for (var w in words) if (buf.slice(-w.length) === w) { buf = ""; say(words[w][0], words[w][1]); }
  });
  // 3. 標題的句號連點
  var dot = document.querySelector(".nh-dot"), dc = 0;
  if (dot) { dot.parentNode.parentNode.parentNode.removeAttribute("aria-hidden");
    dot.setAttribute("role", "button"); dot.setAttribute("tabindex", "0"); dot.setAttribute("aria-label", EN ? "a full stop" : "句號");
    function hit() {
      dot.classList.remove("hop"); void dot.offsetWidth; dot.classList.add("hop");
      if (++dc === 5) { dc = 0; say("這是句號，不是小數點。四捨五入也不會變成 1。", "It's a full stop, not a decimal point. Rounding won't make it 1."); }
    }
    dot.addEventListener("click", hit);
    dot.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } });
  }
  // 4. 讀到最底（一次就好）
  var done = false;
  addEventListener("scroll", function () {
    if (done) return;
    var h = document.documentElement;
    if (h.scrollHeight > h.clientHeight * 2 && h.scrollTop + h.clientHeight >= h.scrollHeight - 6) {
      done = true; say("你讀完一整份分析筆記了。比大部分面試官認真。", "You read a whole analysis note. More than most interviewers do.");
    }
  }, { passive: true });
  // 5. 要列印
  addEventListener("beforeprint", function () { say("要印出來？印履歷就好，比較省紙。", "Printing? The résumé is shorter."); });
  // 6. 跑馬燈點一下就停，再點一下繼續
  var mq = document.querySelector(".nmq");
  if (mq) mq.addEventListener("click", function () {
    mq.classList.toggle("stop");
    if (mq.classList.contains("stop")) say("暫停了。資料不會跑掉。", "Paused. The data isn't going anywhere.");
  });
  // 7. 快速連按深淺色
  var tb = document.querySelector(".theme"), tc = [];
  if (tb) tb.addEventListener("click", function () {
    var t = Date.now(); tc = tc.filter(function (x) { return t - x < 3000; }); tc.push(t);
    if (tc.length === 6) { tc = []; say("深色模式不會讓 p 值變小。", "Dark mode won't shrink your p-value."); }
  });
  // 8. 上上下下左右左右 B A：所有長條圖往上長一次
  var K = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"], ki = 0;
  addEventListener("keydown", function (e) {
    var k = e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;
    ki = (k === K[ki]) ? ki + 1 : (k === K[0] ? 1 : 0);
    if (ki === K.length) {
      ki = 0;
      if (!still) { document.documentElement.classList.remove("egg-grow"); void document.body.offsetWidth; document.documentElement.classList.add("egg-grow"); }
      say("全部長條圖重新長一次。數字沒變，只是比較有精神。", "Every bar grows again. Same numbers, more energy.");
    }
  });
})();
</script>"""


CSS = """
:root{
  color-scheme: light;
  --page:#faf9f6; --surface:#fcfcfb; --card:#ffffff;
  --ink:#15140f; --ink-2:#4a4740; --muted:#8a867c;
  --grid:#e6e3da; --axis:#d8d4c8; --border:#e6e3da; --accent:#8a5a2b;
  --serif:"Noto Serif TC",Georgia,"Times New Roman",serif;
  --series-1:#2a78d6; --series-dim:#9ec5f4;
  --good:#0ca30c; --warning:#fab219; --critical:#d03b3b;
}
@media (prefers-color-scheme: dark){
  :root:where(:not([data-theme=light])){
    color-scheme: dark;
    --page:#141311; --surface:#1b1a17; --card:#1b1a17;
    --ink:#f0ede5; --ink-2:#c5c0b4; --muted:#8e8a7f;
    --grid:#2b2924; --axis:#3a372f; --border:#2b2924; --accent:#d4a35e;
    --series-1:#3987e5; --series-dim:#1c5cab;
  }
}
:root[data-theme=dark]{
  color-scheme: dark;
  --page:#141311; --surface:#1b1a17; --card:#1b1a17;
  --ink:#f0ede5; --ink-2:#c5c0b4; --muted:#8e8a7f;
  --grid:#2b2924; --axis:#3a372f; --border:#2b2924; --accent:#d4a35e;
  --series-1:#3987e5; --series-dim:#1c5cab;
}
*{box-sizing:border-box}
body{
  margin:0; background:var(--page); color:var(--ink);
  font:15px/1.7 system-ui,-apple-system,"Segoe UI","Noto Sans TC","Microsoft JhengHei",sans-serif;
  -webkit-font-smoothing:antialiased;
}
html{-webkit-text-size-adjust:100%; text-size-adjust:100%}
.wrap{max-width:880px; margin:0 auto; padding:0 16px}
.top{padding:34px 0 8px; position:relative}
.brand{
  display:inline-block; font-size:13px; letter-spacing:.06em; color:var(--muted);
  text-decoration:none; margin-bottom:10px;
}
.brand:hover{color:var(--ink-2)}
.top h1{font-size:30px; line-height:1.25; margin:0 0 8px; letter-spacing:-.01em}
.sub{margin:0 0 12px; color:var(--ink-2); font-size:17px}
.byline{margin:0; color:var(--muted); font-size:13px}
.jump{display:flex; flex-wrap:wrap; gap:0 26px; margin:22px 0 0;
  padding-top:14px; border-top:1px solid var(--border)}
.jump a{
  font-size:13px; letter-spacing:.02em; color:var(--muted); text-decoration:none;
  padding:3px 0; border-bottom:1.5px solid transparent;
}
.jump a:hover{color:var(--ink)}
.jump a.on{color:var(--ink); border-bottom-color:var(--accent); font-weight:600}
.theme{
  position:absolute; top:34px; right:16px; width:34px; height:34px;
  border-radius:999px; border:1px solid var(--border); background:var(--card);
  color:var(--ink-2); font-size:15px; cursor:pointer;
}
main{padding:20px 0 40px}
.card{
  background:var(--card); border:1px solid var(--border); border-radius:3px;
  padding:28px 28px 22px; margin:18px 0;
}
.card.intro{color:var(--ink-2)}
.card p{margin:0 0 12px}
.card p:last-child{margin-bottom:8px}
.qno{font-size:11.5px; font-weight:600; letter-spacing:.1em; text-transform:uppercase;
  color:var(--accent); margin-bottom:8px}
.card h2{font-family:var(--serif); font-weight:700; font-size:22px; line-height:1.4;
  margin:0 0 12px; letter-spacing:-.01em}
.card h3{font-family:var(--serif); font-weight:700; font-size:17px; margin:24px 0 8px}
.answer{margin:0 0 18px; color:var(--ink-2)}
.answer b{color:var(--ink)}
.caption{margin:22px 0 6px; font-size:13px; color:var(--muted)}
.note{margin:12px 0 0; font-size:13px; color:var(--muted)}
.lede{font-size:17px; color:var(--ink-2)}
.hero{display:flex; gap:18px; align-items:baseline; flex-wrap:wrap; margin:4px 0 22px}
.hero-num{font-family:var(--serif); font-size:52px; font-weight:700; line-height:1;
  letter-spacing:-.02em}
.hero-lbl{flex:1 1 280px; color:var(--ink-2); font-size:14px}
.stats{display:grid; grid-template-columns:repeat(auto-fit,minmax(168px,1fr)); gap:12px; margin:14px 0}
.stat{border:1px solid var(--border); border-radius:2px; padding:13px 15px}
.stat-label{font-size:12px; color:var(--muted)}
.stat-value{font-family:var(--serif); font-size:25px; font-weight:700; line-height:1.3;
  margin:2px 0}
.stat-sub{font-size:12px; color:var(--ink-2)}
.stat[data-tone=warn] .stat-value{color:var(--critical)}
.stat[data-tone=good] .stat-value{color:var(--good)}
.pending{
  display:inline-block; font-size:12px; padding:1px 9px; border-radius:999px;
  border:1px dashed var(--axis); color:var(--muted); white-space:nowrap;
}
.case{
  display:block; text-decoration:none; color:inherit;
  background:var(--card); border:1px solid var(--border); border-radius:3px;
  padding:22px 24px 18px; margin:14px 0;
}
.case:hover{border-color:var(--axis)}
.case-head{display:flex; align-items:baseline; gap:10px; flex-wrap:wrap}
.case-name{font-family:var(--serif); font-size:20px; font-weight:700}
.case-status{font-size:12px; color:var(--muted)}
.case-line{margin:6px 0 10px; color:var(--ink-2)}
.case-points{margin:0 0 12px; padding-left:20px; color:var(--ink-2); font-size:14px}
.case-points li{margin-bottom:4px}
.case-go{font-size:13px; color:var(--accent)}
table{border-collapse:collapse; width:100%; font-size:13px; margin:6px 0 2px}
th,td{text-align:left; padding:6px 9px; border-bottom:1px solid var(--border); vertical-align:top}
thead th{color:var(--muted); font-weight:600; font-size:12px; white-space:nowrap}
td{color:var(--ink-2)}
tbody th{font-weight:500; color:var(--ink)}
table.metrics tbody th{white-space:nowrap}
table.tools tbody th{white-space:nowrap;vertical-align:top;width:1%;padding-right:18px;
  font-weight:600;color:var(--ink)}
table.tools td{color:var(--ink-2);line-height:1.75}
table.tools tr:first-child th,table.tools tr:first-child td{border-top:1px solid var(--border)}
table.metrics td:last-child{font-variant-numeric:tabular-nums; white-space:nowrap}
table.matrix{border-collapse:separate; border-spacing:2px}
table.matrix td{text-align:center; color:var(--ink); border-radius:3px; border:0}
table.matrix th{border:0; border-bottom:1px solid var(--border)}
table.matrix td.on-fill{color:#fff}
table.data td.num{font-variant-numeric:tabular-nums}
.timeline{margin:8px 0 0; padding-left:0; list-style:none; counter-reset:none}
.timeline li{border-left:2px solid var(--grid); padding:0 0 16px 16px; margin:0}
.timeline li:last-child{padding-bottom:0}
.tl-head{display:flex; gap:10px; align-items:baseline; flex-wrap:wrap}
.tl-ver{
  font-size:12px; font-variant-numeric:tabular-nums; color:var(--series-1);
  font-weight:600; white-space:nowrap;
}
.tl-what{font-weight:560}
.tl-why{margin:4px 0 0; color:var(--ink-2); font-size:14px}
.pill{
  display:inline-block; font-size:12px; padding:1px 9px; border-radius:999px;
  border:1px solid var(--border); white-space:nowrap;
}
.pill[data-tone=critical]{color:var(--critical); border-color:var(--critical)}
.pill[data-tone=warning]{color:#8a5a00; border-color:var(--warning)}
:root[data-theme=dark] .pill[data-tone=warning]{color:var(--warning)}
@media (prefers-color-scheme: dark){
  :root:where(:not([data-theme=light])) .pill[data-tone=warning]{color:var(--warning)}
}
.pill[data-tone=good]{color:var(--good); border-color:var(--good)}
.chart{width:100%; height:auto; display:block; margin:2px 0 4px; overflow:visible}
.chart .grid{stroke:var(--grid); stroke-width:1}
.chart .axis{stroke:var(--axis); stroke-width:1}
.chart .bar{fill:var(--series-1)}
.chart .bar-dim{fill:var(--series-dim)}
.chart .bar-neg{fill:#e34948}
:root[data-theme=dark] .chart .bar-neg{fill:#e66767}
@media (prefers-color-scheme: dark){
  :root:where(:not([data-theme=light])) .chart .bar-neg{fill:#e66767}
}
.chart .dot{fill:var(--series-1); stroke:var(--card); stroke-width:2}
.chart .row:hover .bar,.chart .row:hover .dot{filter:brightness(1.12)}
.chart .row:hover .dot{r:6}
.chart text{font:12px/1 system-ui,-apple-system,"Segoe UI","Noto Sans TC",sans-serif}
.chart .lbl{fill:var(--ink-2)}
.chart .sublbl,.chart .tick,.chart .axlbl{fill:var(--muted); font-size:11px}
.chart .tick{font-variant-numeric:tabular-nums}
.chart .val{fill:var(--ink-2); font-variant-numeric:tabular-nums}
.chart .anno{fill:var(--ink-2); font-size:11px}
.chart .refline{stroke:var(--axis); stroke-width:1}
.chart .reflbl{fill:var(--muted); font-size:11px}
.foot{margin-top:18px; border-top:1px solid var(--border); padding-top:12px}
details{margin:6px 0}
summary{
  cursor:pointer; font-size:13px; color:var(--ink-2); list-style:none;
  display:flex; gap:8px; align-items:center;
}
summary::-webkit-details-marker{display:none}
summary::before{content:"▸"; color:var(--muted); font-size:11px}
details[open] summary::before{content:"▾"}
summary code{font-size:12px; color:var(--muted)}
pre{
  background:var(--page); border:1px solid var(--border); border-radius:8px;
  padding:14px; overflow-x:auto; margin:8px 0 0;
}
figure.shot{margin:14px 0 18px}
figure.shot img{display:block; width:100%; height:auto; border:1px solid var(--border); border-radius:6px}
figure.shot figcaption{margin-top:6px; font-size:13px; color:var(--muted)}
pre code,code{font:12.5px/1.65 ui-monospace,SFMono-Regular,Consolas,"Noto Sans Mono",monospace}
code{color:var(--ink-2)}
ul.links{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px}
ul.links a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--border);
  font-size:14px}
ul.links a:hover{border-color:var(--accent);color:var(--accent)}
ul.links a::after{content:" \2197";color:var(--muted);font-size:11px}
ul.plain{margin:0; padding-left:20px; color:var(--ink-2)}
ul.plain li{margin-bottom:9px}
ul.plain b{color:var(--ink)}
.foot-note{color:var(--muted); font-size:12px; padding-bottom:40px}
.foot-note a{color:var(--ink-2)}
.site-links{margin:0 0 6px; font-size:13px}
@media (max-width:760px){
  /* 圖表縮到 0.41 倍時裡面的字只剩 4.5px，改成維持原寬、讓卡片自己左右捲 */
  .card{overflow-x:auto;-webkit-overflow-scrolling:touch}
  .chart{min-width:720px}
  .chart-hint{display:block}
  /* 12px 的中文在手機上太小 */
  table{font-size:13px}
  code,.pending,.case-status,.stat-label,.stat-sub,.note,.answer,
  thead th,.qno,.pill,.tl-ver,.foot,.foot-note,summary code{font-size:12.5px}
  /* 內文與清單裡的連結在手機上只有 17px 高，點不準 */
  ul.links a,.card p a,.foot a,.foot-note a,.brand{display:inline-block;padding:7px 0}
  ul.links li{margin:0}
  /* 點得到 */
  .jump a{display:inline-block;padding:10px 0}
  .card a{text-underline-offset:3px}
  /* 手機上不要再 nowrap，撐爆版面比換行難看 */
  thead th, table.metrics tbody th, table.metrics td:last-child,
  table.tools tbody th{white-space:normal}
  table.tools tbody th{width:auto; padding-right:12px}
  table{table-layout:fixed}
  /* 欄寬先定死，格子裡的長字串就只要在撐不下時斷行，不會斷在半個英文字中間 */
  table th, table td{overflow-wrap:break-word}
  /* 三欄的表才把欄寬定死；欄多的表在手機上改左右捲動，不然中間幾欄會被擠成 0 寬 */
  table.metrics:not(:has(th:nth-child(4))) th:first-child, table.metrics:not(:has(th:nth-child(4))) td:first-child{width:30%}
  table.metrics:not(:has(th:nth-child(4))) th:nth-child(2), table.metrics:not(:has(th:nth-child(4))) td:nth-child(2){width:44%}
  table.metrics:not(:has(th:nth-child(4))) th:last-child, table.metrics:not(:has(th:nth-child(4))) td:last-child{width:26%}
  table:has(thead th:nth-child(4)){table-layout:auto}
  table:has(thead th:nth-child(4)) th, table:has(thead th:nth-child(4)) td{white-space:nowrap}
  /* 窄螢幕上那顆圓角膠囊會被擠成五行，乾脆只留文字 */
  .pending{white-space:normal; display:inline; border:0; padding:0;
    border-radius:0}
  /* 數字密集的寬表格橫向捲動，不要去推整頁 */
  table.data, table.matrix{display:block; overflow-x:auto; -webkit-overflow-scrolling:touch}
  code{overflow-wrap:anywhere}
}
@media (max-width:620px){
  .card{padding:20px 16px 16px}
  .top h1{font-size:25px}
  .hero-num{font-size:40px}
}
/* ── 筆記本樣式：跟個人網頁同一套金色，但一眼看得出是不同的地方 ── */
:root{
  --mono:ui-monospace,SFMono-Regular,Consolas,"Noto Sans Mono","Noto Sans TC",monospace;
  --page:#f4f1e8; --card:#fffdf8; --accent:#a87b22; --gridline:rgba(168,123,34,.09);
}
@media (prefers-color-scheme: dark){
  :root:where(:not([data-theme=light])){--page:#12110e; --card:#1a1915; --accent:#e0ad3a;
    --gridline:rgba(224,173,58,.055)}
}
:root[data-theme=dark]{--page:#12110e; --card:#1a1915; --accent:#e0ad3a; --gridline:rgba(224,173,58,.055)}
body{background-image:linear-gradient(var(--gridline) 1px,transparent 1px),
  linear-gradient(90deg,var(--gridline) 1px,transparent 1px);background-size:22px 22px}
.prog{position:fixed;top:0;left:0;height:2px;width:0;background:var(--accent);z-index:9}
.eyebrow{margin:0 0 6px;font:600 12px/1.4 var(--mono);letter-spacing:.12em;color:var(--accent)}
.eyebrow-dot{margin:0 8px;color:var(--muted)}
.top h1,.card h2,.card h3,.case-name,.stat-value,.hero-num{font-family:var(--mono);letter-spacing:-.01em}
.top h1{font-weight:700}
.ctx{margin:16px 0 0;padding:10px 14px;border:1px dashed var(--axis);border-radius:2px;
  font-size:14px;color:var(--ink-2);background:var(--card)}
.ctx a{color:var(--accent);font-weight:600;text-underline-offset:3px}
main{counter-reset:cell}
.card{counter-increment:cell;position:relative;border-radius:0;border-left:3px solid var(--accent)}
.card::before{content:"[" counter(cell) "]";position:absolute;left:-46px;top:30px;
  font:12px/1 var(--mono);color:var(--muted);width:38px;text-align:right}
.case{border-radius:0;border-left:3px solid var(--axis)}
.case:hover{border-left-color:var(--accent)}
.case-go,.qno,.tl-ver{font-family:var(--mono)}
.stat{background:var(--card);border-radius:0}
pre{border-radius:0;border-left:3px solid var(--axis)}
@media (max-width:980px){.card::before{display:none}}

/* ── 頁首改成跟個人網頁同一個夜色：從首頁點過來不會像換了一個網站 ── */
:root{--gold:#e0ad3a;--night:#15140f;--cream:#f3efe6;--dim:#b3ad9f}
html,body{overflow-x:clip}
.top{background:var(--night);color:var(--cream);padding:40px 0 30px;
  background-image:linear-gradient(rgba(224,173,58,.07) 1px,transparent 1px),
  linear-gradient(90deg,rgba(224,173,58,.07) 1px,transparent 1px);background-size:22px 22px}
.top .wrap{position:relative}
.brand{color:var(--dim)}
.brand:hover{color:var(--gold)}
.eyebrow{font:500 12px/1.6 "IBM Plex Mono",var(--mono);letter-spacing:.26em;color:var(--gold)}
.eyebrow-dot{color:#57524a}
.nh-w{font-family:"Archivo Black",sans-serif;font-size:clamp(54px,11vw,118px);line-height:.88;
  letter-spacing:-.015em;margin:18px 0 22px;color:var(--cream)}
.nh-w span{display:block;overflow:hidden;padding-bottom:.04em}
.nh-w i{display:block;font-style:normal;animation:nhUp 1s cubic-bezier(.2,.8,.2,1) both}
.nh-w span+span i{animation-delay:.12s}
.nh-dot{color:var(--gold);display:inline-block;cursor:pointer;outline:none}
.nh-dot.hop{animation:nhHop .5s cubic-bezier(.3,1.8,.5,1)}
@keyframes nhUp{from{transform:translateY(105%)}}
@keyframes nhHop{40%{transform:translateY(-.35em) scale(1.25)}}
.top h1{font-family:"Noto Serif TC",var(--serif);font-weight:900;font-size:clamp(26px,3.6vw,40px);line-height:1.3;
  margin:0 0 12px;color:var(--cream)}
.is-home .top h1{display:inline;font-size:clamp(22px,2.6vw,30px);
  background:linear-gradient(var(--gold),var(--gold)) no-repeat 0 88%/100% .36em;padding:0 .08em;
  animation:nhSweep .8s .8s cubic-bezier(.6,0,.2,1) both}
.is-home .top h1+.sub{margin-top:14px}
@keyframes nhSweep{from{background-size:0 .36em}}
.top .sub{color:var(--dim);font-size:16px;line-height:1.85;max-width:40em}
.top .byline{color:#7d776b;font:12px/1.6 "IBM Plex Mono",var(--mono);letter-spacing:.04em}
.top .ctx{background:rgba(255,255,255,.03);border:1px dashed #4d4840;color:var(--dim)}
.top .ctx a{color:var(--gold)}
.jump{border-top:1px solid #2f2c25;gap:8px;padding-top:18px}
.jump a{color:var(--dim);border:1px solid #3a372f;border-radius:3px;padding:5px 13px;
  transition:border-color .2s,color .2s,background .2s}
.jump a:hover{color:var(--gold);border-color:var(--gold)}
.jump a.on{background:var(--gold);color:var(--night);border-color:var(--gold);font-weight:700}
.theme{top:0;right:16px;background:transparent;border-color:#4d4840;color:var(--cream)}
.nmq{background:var(--night);color:#a39c8c;margin:0 0 26px;position:relative;
  z-index:2;padding:10px 0;overflow:hidden;border-block:1px solid #2f2c25;cursor:pointer}
.nmq-t{display:flex;width:max-content;animation:nmq 40s linear infinite}
.nmq.stop .nmq-t{animation-play-state:paused}
.nmq-t span{font:12px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;white-space:nowrap;
  display:flex;align-items:center;gap:22px;padding-right:22px}
.nmq-t span::after{content:"";width:4px;height:4px;background:var(--gold);border-radius:50%}
@keyframes nmq{to{transform:translateX(-50%)}}
/* 目錄頁的筆記卡：兩欄、大編號、滑過去會浮起來 */
.is-home .card .case{margin:0}
.is-home .card:has(.case){counter-reset:nt}
.is-home .card:has(.case)>.case,.is-home .card .case+.case{margin-top:0}
.is-home .card:has(> .case){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.is-home .card:has(> .case)>h2,.is-home .card:has(> .case)>.qno{grid-column:1/-1;margin-bottom:0}
.case{counter-increment:nt;position:relative;overflow:hidden;border:1px solid var(--border);border-left:3px solid var(--axis);
  transition:transform .25s cubic-bezier(.3,1.4,.5,1),border-color .2s,box-shadow .25s}
.case::after{content:counter(nt,decimal-leading-zero);position:absolute;right:14px;bottom:4px;
  font:44px/1 "Archivo Black",sans-serif;color:var(--gold);opacity:.16;transition:opacity .2s}
.case:hover{transform:translateY(-3px);border-left-color:var(--gold);box-shadow:0 12px 26px -16px rgba(40,30,10,.45)}
.case:hover::after{opacity:.5}
.case-go{display:inline-block;transition:transform .2s}
.case:hover .case-go{transform:translateX(5px)}
@media (max-width:760px){.is-home .card:has(> .case){grid-template-columns:1fr}}
/* 彩蛋 */
.egg-t{position:fixed;left:50%;bottom:calc(36px + env(safe-area-inset-bottom));transform:translate(-50%,12px);z-index:9999;
  max-width:min(88vw,440px);padding:11px 18px;border-radius:12px;background:var(--night);color:var(--cream);
  border:1px solid rgba(224,173,58,.55);font:13.5px/1.55 var(--mono);text-align:center;
  box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}
.egg-t.on{opacity:1;transform:translate(-50%,0)}
html.egg-grow .chart .bar,html.egg-grow .chart .bar-dim,html.egg-grow .chart .bar-neg{transform-box:fill-box;
  transform-origin:0 50%;animation:eggGrow .9s cubic-bezier(.2,.8,.2,1) both}
@keyframes eggGrow{from{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.nh-w i,.is-home .top h1,.nmq-t{animation:none}}
@media (max-width:620px){.top{padding:30px 0 26px}.nmq{margin-bottom:18px}.nmq-t span{font-size:13px}}
"""
