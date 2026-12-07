#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""個人網頁：首頁＋每個精選案例一頁。內容在 celine.fu/data/profile.json。

    python build_profile.py            # 產到 celine.fu/draft/
    python build_profile.py --live     # 產到 celine.fu/（換掉正式版）

第一版的草稿被打回來，理由是「很 AI、沒有質感」。問題出在：18 列長得一模一樣、
沒有主次、沒有畫面、點進去也沒有東西。這一版的作法：

  * **主次分明**：六件精選案例各自一頁，其餘收成一份緊湊的索引
  * **有畫面**：真實截圖；沒有截圖的案子自己畫一張說明圖
  * **邏輯跑得完**：背景 → 業主要求 → 問題 → 怎麼分析 → 解法 → 結果，
    一頁讀完知道這個人怎麼想事情，而不是只知道他做過什麼
  * **版面不對稱**：圖左文右交錯，標題用襯線體，數字大而安靜
"""

import sys as _sys, pathlib as _pl
_sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))
from theme import BACK_JS  # noqa: E402
import argparse
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent.parent / "celine.fu"
DATA = SITE / "data" / "profile.json"
TPE = timezone(timedelta(hours=8))
FONTS = ("https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700&"
         "family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@900&"
         "family=Archivo+Black&family=IBM+Plex+Mono:wght@500&display=swap")

# 草稿在 draft/ 底下，圖片要多退一層；main() 會依 --live 設定
IMG_UP = ""

# 個人網頁看結果、分析筆記看怎麼算。同一個案子兩邊各一頁，用這張表互相連過去。
# (筆記頁, 中文說明, 英文說明)
NOTES = {
    "s-birthday": [("work/birthday-deals.html", "壽星日：指標表、成本拆解", "Birthday Deals: metrics, cost breakdown"),
                   ("work/sql-report.html", "SQL 十一題，每題附查詢", "11 SQL questions with queries")],
    "s-venues": [("work/venue-clusters.html", "DBSCAN 參數掃描、跟人工商圈對照", "DBSCAN grid search vs hand-made zones")],
    "s-ml": [("work/ml-autofill.html", "交叉驗證、混淆矩陣、消融實驗", "Cross-validation, confusion matrix, ablations")],
    "s-billing": [("work/billing-forecast.html", "現金流模型、23 家下包毛利", "Cash-flow model, margins of 23 subcontractors")],
    "j-staffing": [("work/staffing-model.html", "工時試算，數字可以自己改", "Hours model you can edit")],
    "s-apps": [("work/bandary.html", "Bandary：指標怎麼定", "Bandary: choosing metrics"),
               ("work/relatestats.html", "RelateStats：沒有遙測怎麼衡量", "RelateStats: measuring without telemetry")],
}


def notes_html(wid, up):
    """案例頁與「其他做過的事」底下那塊「看計算過程」。"""
    items = NOTES.get(wid)
    if not items:
        return ""
    lis = "".join(
        f'<a class="nbk-a" href="{up}{h}"><span class="zh">{zh}</span><span class="en">{en}</span>'
        f'<span class="nbk-go">→</span></a>' for h, zh, en in items)
    return ('<div class="nbk"><p class="nbk-k"><span class="zh">分析筆記 · 看怎麼算出來的</span>'
            '<span class="en">Analysis notes · how it was worked out</span></p>'
            f'<div class="nbk-l">{lis}</div></div>')


def drop_work_links(w):
    """有筆記連結的就不要在連結列再放一次「完整分析」。"""
    return [k for k in w.get("links", []) if "work/" not in k["href"]]
LIVE = False   # 只有正式版掛 GA，草稿不算進流量
# Google Analytics 4：資源「celine.fu 個人網站」，串流 https://afortunadofu-bot.github.io/celine.fu
GA_SNIPPET = r"""<script async src="https://www.googletagmanager.com/gtag/js?id=G-SM2LCBCC5P"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// 本機預覽不算進流量
if (!/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
  gtag('js', new Date()); gtag('config', 'G-SM2LCBCC5P');
}
</script>"""


def esc(s):
    import html
    return html.escape(str(s if s is not None else ""))


def t(node, lang):
    if isinstance(node, dict):
        return node.get(lang) or node.get("zh") or ""
    return node or ""


def bi(node, tag="span", cls=""):
    c = f" {cls}" if cls else ""
    return (f'<{tag} class="zh{c}">{esc(t(node, "zh"))}</{tag}>'
            f'<{tag} class="en{c}">{esc(t(node, "en"))}</{tag}>')


# ── 自己畫的說明圖（沒有截圖的案子用）────────────────────────────
#
# 畫法上的幾條規矩，不然很容易畫成「簡報上的那種圖」：
#   * 長度要有意義。四個月跟一個月就畫成 4:1，不要兩個一樣大的方塊配箭頭
#   * 一張圖只用一次重點色，其餘是灰階
#   * 寧可少畫。能用一行字講完的不要畫成流程圖
#   * 對齊到 8 的倍數，字級只有兩種：13px 標籤、11.5px 附註

def figure_flow():
    """20 幾份長短不一的報價，收斂成一份。長度直接代表報價範圍。"""
    bids = [196, 150, 232, 118, 174, 204, 136]
    rows = []
    y = 56
    for i, w in enumerate(bids):
        x = 24 + (i % 3) * 18          # 錯開，表示範圍互相重疊、對不齊
        rows.append(f'<rect x="{x}" y="{y}" width="{w}" height="7" rx="1.5" class="f-bar"/>')
        y += 14
    return f"""<svg viewBox="0 0 720 230" class="fig" role="img"
  aria-label="二十多份長短不一、互相重疊的報價，收斂成一份範圍清楚的契約">
  <text x="24" y="32" class="f-h">20+ 份報價</text>
  <text x="24" y="48" class="f-n">長度＝各自認定的範圍。彼此重疊，也彼此漏接</text>
  {''.join(rows)}
  <line x1="340" y1="40" x2="340" y2="170" class="f-rule"/>
  <text x="364" y="96" class="f-h">成本 × 範圍</text>
  <text x="364" y="114" class="f-n">每個工項逐一對照：誰有報、含不含</text>
  <text x="364" y="130" class="f-n">輔料與測試、介面由誰負責</text>
  <text x="24" y="196" class="f-h f-on">1 份執行契約</text>
  <rect x="24" y="204" width="356" height="10" rx="2" class="f-bar-on"/>
  <text x="396" y="213" class="f-n">範圍不重疊、責任有歸屬</text>
  <text x="24" y="{230 - 2}" class="f-n"></text>
</svg>"""


def figure_timeline():
    """四個月對一個月，寬度就照 4:1 畫。"""
    return """<svg viewBox="0 0 720 180" class="fig" role="img"
  aria-label="送審卡了四個月，接手後一個月核准">
  <text x="24" y="34" class="f-h">修改四個月，沒有通過</text>
  <rect x="24" y="48" width="432" height="18" rx="2" class="f-bar"/>
  <text x="24" y="86" class="f-n">退件 → 改 → 再送 → 再退。沒有人去問到底是哪一條不過</text>
  <line x1="472" y1="40" x2="472" y2="140" class="f-rule"/>
  <text x="472" y="34" class="f-h" text-anchor="middle">接手</text>
  <text x="496" y="116" class="f-h f-on">一個月內核准</text>
  <rect x="496" y="126" width="108" height="18" rx="2" class="f-bar-on"/>
  <text x="24" y="166" class="f-n">同一份文件、同一批規格。改的是比較表的排法，
    讓審查委員一眼對得上規範與型錄</text>
</svg>"""


def figure_tiers():
    """一份文件，三層讀者。用縮排表示深度，不是三個並排的框。"""
    rows = [("C-level", "三分鐘看完結論", 0, True),
            ("投資經理", "標準化財務指標", 1, False),
            ("技術盡職調查", "模型細節與附錄", 2, False)]
    out = ['<text x="24" y="32" class="f-h">一份白皮書，三層深度</text>']
    for name, note, i, on in rows:
        y = 52 + i * 38
        x = 24 + i * 20
        cls = "f-bar-on" if on else "f-bar"
        out.append(f'<rect x="{x}" y="{y}" width="8" height="24" rx="1.5" class="{cls}"/>')
        out.append(f'<text x="{x + 20}" y="{y + 11}" class="f-h{" f-on" if on else ""}">{name}</text>')
        out.append(f'<text x="{x + 20}" y="{y + 28}" class="f-n">{note}</text>')
    out.append('<line x1="400" y1="52" x2="400" y2="152" class="f-rule"/>')
    out.append('<text x="424" y="96" class="f-n">改一次，三種讀者同時更新；</text>')
    out.append('<text x="424" y="113" class="f-n">不用維護三個版本，也不會互相矛盾</text>')
    return ('<svg viewBox="0 0 720 176" class="fig" role="img" '
            'aria-label="一份白皮書分三層，服務三種讀者">' + "".join(out) + "</svg>")


def figure_cash():
    """一條錢的路徑切成三段，卡在哪一段決定要找誰。"""
    seg = [("已發包", "採購", 0), ("已計價", "我們自己", 1), ("已收款", "業主", 2)]
    out = ['<text x="24" y="32" class="f-h">同一筆錢，三個狀態</text>']
    w = 212
    for name, who, i in seg:
        x = 24 + i * (w + 12)
        on = i == 2
        out.append(f'<rect x="{x}" y="50" width="{w}" height="28" rx="2" '
                   f'class="{"f-bar-on" if on else "f-bar"}"/>')
        out.append(f'<text x="{x}" y="100" class="f-h{" f-on" if on else ""}">{name}</text>')
        out.append(f'<text x="{x}" y="118" class="f-n">卡住 → 找{who}</text>')
    out.append('<text x="24" y="156" class="f-n">分開記之後，每一筆延遲都有歸屬；'
               '20+ 個專案共用一組專案編號，</text>')
    out.append('<text x="24" y="173" class="f-n">內部期限固定壓在契約里程碑前一週</text>')
    return ('<svg viewBox="0 0 720 186" class="fig" role="img" '
            'aria-label="金流拆成已發包、已計價、已收款三段">' + "".join(out) + "</svg>")


def figure_risk():
    """20 件案子的節點分兩類：自己排得動的，跟等別人決定的。"""
    out = ['<text x="24" y="30" class="f-h">20+ 件案子</text>',
           '<text x="24" y="47" class="f-n">每件 5–20 家下包，加上公家審查單位</text>']
    for i in range(21):
        x = 24 + (i % 7) * 26
        y = 62 + (i // 7) * 26
        out.append(f'<rect x="{x}" y="{y}" width="18" height="18" rx="2" class="f-bar"/>')
    out.append('<line x1="236" y1="56" x2="236" y2="196" class="f-rule"/>')
    out.append('<text x="262" y="78" class="f-h">我方可控</text>')
    out.append('<text x="262" y="95" class="f-n">自己排進度：設計、採購、施工、驗收</text>')
    out.append('<text x="262" y="126" class="f-h f-on">他方決定</text>')
    out.append('<text x="262" y="143" class="f-n">送審核准、業主決標、廠商交期</text>')
    out.append('<text x="262" y="160" class="f-n">排不動，只能盯</text>')
    out.append('<line x1="520" y1="56" x2="520" y2="196" class="f-rule"/>')
    out.append('<text x="546" y="78" class="f-h f-on">十幾個風險點</text>')
    for i in range(12):
        y = 92 + i * 9
        out.append(f'<rect x="546" y="{y}" width="{104 - (i % 4) * 14}" height="4" rx="1" '
                   f'class="f-bar-on"/>')
    out.append('<text x="546" y="212" class="f-n">二十件案子的「他方決定」加起來就這些，</text>')
    out.append('<text x="546" y="229" class="f-n">要盯的就是這幾個</text>')
    return ('<svg viewBox="0 0 720 244" class="fig" role="img" '
            'aria-label="二十多件案子的節點分成我方可控與他方決定，他方決定的收斂成十幾個風險點">'
            + "".join(out) + "</svg>")


def figure_score():
    """同一套工項、不同廠商有沒有報。空格比數字更會說話。"""
    items = ["配電盤", "管線與配線", "弱電整合", "測試與試車", "輔料", "介面施工",
             "保固與教育訓練"]
    have = [[1, 1, 1], [1, 1, 1], [1, 0, 1], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]]
    out = ['<text x="24" y="30" class="f-h">同一套工項，逐欄對照誰有報</text>',
           '<text x="24" y="47" class="f-n">拆完才看得出來，價差大部分來自範圍認定，不是單價</text>']
    for j, name in enumerate(["廠商 A", "廠商 B", "廠商 C"]):
        out.append(f'<text x="{272 + j * 96}" y="78" class="f-n">{name}</text>')
    for i, label in enumerate(items):
        y = 98 + i * 22
        out.append(f'<text x="24" y="{y}" class="f-n">{label}</text>')
        for j in range(3):
            x = 272 + j * 96
            if have[i][j]:
                out.append(f'<rect x="{x}" y="{y - 10}" width="56" height="12" rx="2" '
                           f'class="f-bar"/>')
            else:
                out.append(f'<line x1="{x}" y1="{y - 4}" x2="{x + 56}" y2="{y - 4}" '
                           f'class="f-rule"/>')
    out.append('<text x="24" y="276" class="f-n f-on">橫線＝這家沒報。</text>')
    out.append('<text x="128" y="276" class="f-n">最低價那家常常是漏得最多那家，'
               '所以評分要先把範圍補齊再比</text>')
    return ('<svg viewBox="0 0 720 290" class="fig" role="img" '
            'aria-label="同一套工項對照三家廠商有沒有報價，空缺用橫線表示">'
            + "".join(out) + "</svg>")


def figure_funnel():
    """三個階段，每一段都會掉人。寬度照剩下多少畫。"""
    rows = [("接觸", "名單來自產業活動與引薦", 560),
            ("第一次會議", "白皮書先寄，會議只談假設", 320),
            ("盡職調查", "模型細節與附錄這時候才用得到", 150)]
    out = ['<text x="24" y="30" class="f-h">三個階段，每一段都會掉人</text>',
           '<text x="24" y="47" class="f-n">寬度＝還留著多少，不是等寬的漏斗圖</text>']
    y = 72
    for i, (name, note, w) in enumerate(rows):
        on = i == len(rows) - 1
        out.append(f'<rect x="24" y="{y}" width="{w}" height="26" rx="2" '
                   f'class="{"f-bar-on" if on else "f-bar"}"/>')
        out.append(f'<text x="24" y="{y + 46}" class="f-h{" f-on" if on else ""}">{name}</text>')
        out.append(f'<text x="{24 + 96}" y="{y + 46}" class="f-n">{note}</text>')
        y += 66
    out.append('<text x="24" y="272" class="f-n">每一次拒絕都記下理由與階段，'
               '下一輪才知道要先補哪一塊；</text>')
    out.append('<text x="24" y="289" class="f-n">轉換機率分數就是這樣長出來的</text>')
    return ('<svg viewBox="0 0 720 302" class="fig" role="img" '
            'aria-label="募資三個階段的漏斗，寬度代表還留著多少投資人">'
            + "".join(out) + "</svg>")


FIGURES = {"flow": figure_flow, "timeline": figure_timeline,
           "tiers": figure_tiers, "cash": figure_cash,
           "risk": figure_risk, "score": figure_score, "funnel": figure_funnel}


# ── 版面 ──────────────────────────────────────────────────────

def shell(*, title, desc, body, depth=0, now=None, cases=(), cur=None):
    up = "../" * depth
    case_links = "".join(
        f'<li><a href="{up}case/{c["id"]}.html"'
        + (' aria-current="page"' if c["id"] == cur else "") + '>'
        f'<span class="zh">{esc(t(c["title"], "zh"))}</span>'
        f'<span class="en">{esc(t(c["title"], "en"))}</span></a></li>' for c in cases)
    return f"""<!doctype html>
<html lang="zh-Hant" data-lang="zh">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="icon" href="{up}img/icon.svg" type="image/svg+xml">
<link rel="alternate icon" href="{up}img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="{up}img/icon-180.png">
<meta name="theme-color" content="#15140f">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
<style>{CSS}</style>
{GA_SNIPPET if LIVE else ""}
</head>
<body>
<a class="skip" href="#main"><span class="zh">跳到主要內容</span><span class="en">Skip to content</span></a>
<div class="prog" id="prog"></div>
<header class="bar">
  <div class="wrap bar-in">
    <a class="bname" href="{up}index.html"><span class="zh">傅聖嵐</span><span class="en">Fu Sheng-Lan</span></a>
    <span class="bar-r">
      <button class="lang" data-set="zh">中文</button><span class="sep">·</span>
      <button class="lang" data-set="en">EN</button>
      <button class="tog" type="button" aria-label="切換深淺色">◐</button>
      <button class="burger" id="burger" aria-label="選單" aria-expanded="false">
        <span></span><span></span>
      </button>
    </span>
  </div>
</header>
<div class="menu" id="menu" hidden>
  <div class="wrap menu-in">
    <div class="menu-col">
      <p class="menu-h"><span class="zh">精選案例</span><span class="en">Selected cases</span></p>
      <ol class="menu-cases">{case_links}</ol>
    </div>
    <div class="menu-col menu-col-2">
      <p class="menu-h"><span class="zh">頁面</span><span class="en">Pages</span></p>
      <ul class="menu-list">
        <li><a href="{up}index.html"><span class="zh">首頁</span><span class="en">Home</span></a></li>
        <li><a href="{up}index.html#featured"><span class="zh">精選案例</span><span class="en">Selected cases</span></a></li>
        <li><a href="{up}index.html#rest"><span class="zh">其他做過的事</span><span class="en">Everything else</span></a></li>
        <li><a href="{up}index.html#where"><span class="zh">待過的地方</span><span class="en">Where</span></a></li>
        <li><a href="{up}index.html#skills"><span class="zh">技能</span><span class="en">Skills</span></a></li>
        <li><a href="{up}index.html#think"><span class="zh">怎麼想事情</span><span class="en">How I think</span></a></li>
        <li><a href="{up}work/"><span class="zh">分析筆記</span><span class="en">Analysis notes</span></a></li>
        <li><a href="https://afortunadofu-bot.github.io/celinefubrandpage/">小數據所</a></li>
        <li><a href="{up}index.html#contact"><span class="zh">聯絡</span><span class="en">Contact</span></a></li>
      </ul>
    </div>
  </div>
</div>
{body}
<div class="fab" aria-label="捲動">
  <button type="button" id="toTop" title="回到最上面" aria-label="回到最上面"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg></button>
  <button type="button" id="toEnd" title="到最下面" aria-label="到最下面"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg></button>
</div>
<div class="lb" id="lb" hidden><img alt=""><p class="lb-c"></p>
  <button type="button" class="lb-x" aria-label="關閉">×</button>
  <button type="button" class="lb-n lb-p" aria-label="上一張"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg></button>
  <button type="button" class="lb-n lb-f" aria-label="下一張"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg></button></div>
<footer class="wrap foot" id="end">
  <p class="foot-links">
    <a href="{up}index.html"><span class="zh">首頁</span><span class="en">Home</span></a>　·
    <a href="{up}work/"><span class="zh">分析筆記</span><span class="en">Analysis notes</span></a>　·
    <a href="https://afortunadofu-bot.github.io/celinefubrandpage/">小數據所</a>
  </p>
  <p class="foot-note"><span class="zh">內容由 <code>data/profile.json</code> 產生</span>
     <span class="en">Generated from <code>data/profile.json</code></span>　·　{now:%Y-%m-%d}</p>
</footer>
<script>
(function () {{
  var root = document.documentElement;
  function setLang(l) {{
    root.dataset.lang = l; root.lang = (l === "en") ? "en" : "zh-Hant";
    try {{ localStorage.setItem("fsl-lang", l); }} catch (e) {{}}
    document.querySelectorAll(".lang").forEach(function (b) {{
      b.classList.toggle("on", b.dataset.set === l);
    }});
  }}
  try {{ setLang(localStorage.getItem("fsl-lang") || "zh"); }} catch (e) {{ setLang("zh"); }}
  document.querySelectorAll(".lang").forEach(function (b) {{
    b.addEventListener("click", function () {{ setLang(b.dataset.set); }});
  }});
  var tg = document.querySelector(".tog");
  try {{ var s = localStorage.getItem("sdl-theme"); if (s) root.dataset.theme = s; }} catch (e) {{}}
  tg.addEventListener("click", function () {{
    var dark = root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = dark ? "light" : "dark";
    try {{ localStorage.setItem("sdl-theme", root.dataset.theme); }} catch (e) {{}}
  }});
  // 數字只在作品集算一次，這裡 fetch 蓋上去；抓不到就留 JSON 裡的值
  var cells = document.querySelectorAll("[data-live]");
  function putLive(s) {{
    cells.forEach(function (el) {{
      var k = el.getAttribute("data-live"), v = s[k];
      if (v == null) return;
      el.textContent = (k === "success_rate") ? v + "%" : Number(v).toLocaleString("en-US");
    }});
  }}
  if (cells.length && typeof fetch === "function") {{
    fetch("{up}work/stats.json", {{ cache: "no-cache" }})
      .then(function (r) {{ return r.ok ? r.json() : Promise.reject(0); }})
      .then(putLive).catch(function () {{}});
    // 壽星日的瀏覽人次直接問它的邊緣快取（Cloudflare 存 30 分鐘、允許跨站），不打資料庫
    if (document.querySelector('[data-live="pageviews"],[data-live="visitors"]')) {{
      fetch("https://birthdaydeals-api.celine-fu-work.workers.dev/stats")
        .then(function (r) {{ return r.ok ? r.json() : Promise.reject(0); }})
        .then(function (j) {{
          var d = j && j.data;
          if (d) putLive({{ pageviews: d.pageview_count, visitors: d.visitor_count }});
        }}).catch(function () {{}});
    }}
  }}
  var prog = document.getElementById("prog");
  function onScroll() {{
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }}
  // 回到最上面／到最下面：頁面夠長才出現，靠近頂端就藏「上」、靠近底部就藏「下」
  var toTop = document.getElementById("toTop"), toEnd = document.getElementById("toEnd");
  var smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  toTop.addEventListener("click", function () {{
    scrollTo({{ top: 0, behavior: smooth }});
    var bar = document.querySelector(".bname"); if (bar) bar.focus({{ preventScroll: true }});
  }});
  toEnd.addEventListener("click", function () {{
    scrollTo({{ top: document.documentElement.scrollHeight, behavior: smooth }});
  }});
  function fab() {{
    var h = document.documentElement, y = h.scrollTop, max = h.scrollHeight - h.clientHeight;
    var long = max > h.clientHeight * 0.8;
    toTop.classList.toggle("show", long && y > 480);
    toEnd.classList.toggle("show", long && max - y > 480);
  }}
  addEventListener("scroll", function () {{ onScroll(); fab(); }}, {{ passive: true }});
  addEventListener("resize", function () {{ onScroll(); fab(); }});
  onScroll(); fab();

  // 截圖、簡報頁點了放大；同一組可以左右切換。Esc、點背景、按 × 都能關
  var lb = document.getElementById("lb"), lbImg = lb.querySelector("img"),
      lbCap = lb.querySelector(".lb-c"), lbX = lb.querySelector(".lb-x"),
      lbP = lb.querySelector(".lb-p"), lbF = lb.querySelector(".lb-f"), lbFrom = null, grp = [], at = 0;
  function show(i) {{
    at = (i + grp.length) % grp.length; var im = grp[at];
    lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
    var cap = im.closest("figure") && im.closest("figure").querySelector("figcaption");
    lbCap.innerHTML = (cap ? cap.innerHTML : "") + (grp.length > 1 ? "　" + (at + 1) + " / " + grp.length : "");
    var box = im.closest(".dkx-s"); if (box) im.scrollIntoView({{ block: "nearest", inline: "center" }});
  }}
  function lbClose() {{
    if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = "";
    if (grp[at]) grp[at].focus({{ preventScroll: true }});
  }}
  // 簡報與白皮書的頁面：不給右鍵另存、不給拖出去（圖本身也壓了浮水印，擋不住截圖但轉出去看得出來源）
  function noSave(e) {{
    if (e.target.closest && e.target.closest(".dkx-s, .lb.lb-aq")) e.preventDefault();
  }}
  document.addEventListener("contextmenu", noSave);
  document.addEventListener("dragstart", noSave);
  document.querySelectorAll(".shots img, .dkx-s img").forEach(function (im) {{
    im.tabIndex = 0; im.setAttribute("role", "button");
    im.addEventListener("click", function () {{ lb.classList.toggle("lb-aq", !!im.closest(".dkx-s")); }});
    im.setAttribute("aria-label", "放大：" + (im.alt || "圖片"));
    function open() {{
      grp = [].slice.call(im.closest(".shots, .dkx-s").querySelectorAll("img"));
      lbP.hidden = lbF.hidden = grp.length < 2;
      show(grp.indexOf(im));
      lb.hidden = false; document.body.style.overflow = "hidden"; lbX.focus();
    }}
    im.addEventListener("click", open);
    im.addEventListener("keydown", function (e) {{
      if (e.key === "Enter" || e.key === " ") {{ e.preventDefault(); open(); }}
    }});
  }});
  lbP.addEventListener("click", function (e) {{ e.stopPropagation(); show(at - 1); }});
  lbF.addEventListener("click", function (e) {{ e.stopPropagation(); show(at + 1); }});
  lb.addEventListener("click", function (e) {{ if (e.target === lb || e.target === lbX || e.target === lbCap) lbClose(); }});
  addEventListener("keydown", function (e) {{
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowLeft" && grp.length > 1) show(at - 1);
    else if (e.key === "ArrowRight" && grp.length > 1) show(at + 1);
  }});
  // 手機：放大後左右滑換頁
  var tx = null;
  lb.addEventListener("touchstart", function (e) {{ tx = e.touches[0].clientX; }}, {{ passive: true }});
  lb.addEventListener("touchend", function (e) {{
    if (tx === null || grp.length < 2) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  }});
  // 頁面列的左右按鈕；滑到頭尾就變淡
  document.querySelectorAll(".dkx-w").forEach(function (wr) {{
    var sc = wr.querySelector(".dkx-s"), pv = wr.querySelector(".dkx-prev"), nx = wr.querySelector(".dkx-next");
    function upd() {{
      pv.disabled = sc.scrollLeft < 4;
      nx.disabled = sc.scrollLeft + sc.clientWidth > sc.scrollWidth - 4;
    }}
    pv.addEventListener("click", function () {{ sc.scrollBy({{ left: -sc.clientWidth * 0.8, behavior: smooth }}); }});
    nx.addEventListener("click", function () {{ sc.scrollBy({{ left: sc.clientWidth * 0.8, behavior: smooth }}); }});
    sc.addEventListener("scroll", upd, {{ passive: true }}); addEventListener("resize", upd); upd();
  }});

  var burger = document.getElementById("burger"), menu = document.getElementById("menu");
  function setMenu(open) {{
    menu.hidden = !open;
    burger.classList.toggle("on", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {{ var a = menu.querySelector("a"); if (a) a.focus(); }}
  }}
  burger.addEventListener("click", function () {{ setMenu(menu.hidden); }});
  menu.addEventListener("click", function (e) {{ if (e.target.closest("a")) setMenu(false); }});
  addEventListener("keydown", function (e) {{
    if (e.key === "Escape" && !menu.hidden) {{ setMenu(false); burger.focus(); }}
  }});

  var chips = document.querySelectorAll(".chip"), rows = document.querySelectorAll(".row");
  chips.forEach(function (c) {{
    c.addEventListener("click", function () {{
      chips.forEach(function (x) {{ x.classList.toggle("on", x === c); }});
      rows.forEach(function (r) {{
        r.hidden = !(c.dataset.cap === "all" ||
                     r.dataset.caps.split(" ").indexOf(c.dataset.cap) >= 0);
      }});
      syncAll();
    }});
  }});
  if (location.hash.indexOf("#r-") === 0) {{
    var hit = document.getElementById(location.hash.slice(1));
    if (hit && hit.tagName === "DETAILS") hit.open = true;
  }}
  var allBtn = document.querySelector(".rows-all");
  function shown() {{ return [].filter.call(rows, function (r) {{ return !r.hidden; }}); }}
  function syncAll() {{
    if (!allBtn) return;
    var open = shown().length && shown().every(function (r) {{ return r.open; }});
    allBtn.setAttribute("aria-expanded", open ? "true" : "false");
    allBtn.querySelector(".zh").textContent = open ? "全部收合" : "全部展開";
    allBtn.querySelector(".en").textContent = open ? "Collapse all" : "Expand all";
  }}
  if (allBtn) {{
    allBtn.addEventListener("click", function () {{
      var open = allBtn.getAttribute("aria-expanded") !== "true";
      shown().forEach(function (r) {{ r.open = open; }});
      syncAll();
    }});
    rows.forEach(function (r) {{ r.addEventListener("toggle", syncAll); }});
  }}
}})();
</script>
{BACK_JS}
</body></html>"""


def when(w, orgs):
    """專案時間：profile.json 的 work 有寫 period 就用它（自己做的專案從 git 紀錄查得到起訖），
    沒寫就退回那個單位的任職期間——專案一定落在那段時間裡，不會寫錯，只是比較粗。"""
    return w.get("period") or orgs[w["org"]]["period"]


def case_page(w, d, orgs, caps, prev_next, now, featured_all=()):
    org = orgs[w["org"]]
    imgs = ""
    if w.get("images"):
        figs = "".join(
            f'<figure><img src="{IMG_UP}{esc(im["src"])}" alt="{esc(t(im, "zh"))}" loading="lazy">'
            f'<figcaption>{bi(im)}</figcaption></figure>' for im in w["images"])
        imgs = f'<div class="shots shots-{min(len(w["images"]), 3)}">{figs}</div>'
    # 示意圖可以跟截圖並存：截圖給畫面，示意圖給方法
    kinds = [f["kind"] for f in w.get("figures", [])] or (
        [w["figure"]["kind"]] if w.get("figure") else [])
    caps_f = [f.get("cap") for f in w.get("figures", [])] or [None] * len(kinds)
    for kind, cap in zip(kinds, caps_f):
        hint = ('<p class="swipe"><span class="zh">圖可以左右滑動</span>'
                '<span class="en">Swipe the diagram sideways</span></p>')
        imgs += (f'<div class="figwrap">{hint}{FIGURES[kind]()}'
                 + (f'<p class="figcap">{esc(cap)}</p>' if cap else "") + "</div>")

    # 簡報、白皮書：每份一條可以左右滑的頁面列，點任一頁放大後可以上一頁／下一頁
    decks = ""
    for k, dk in enumerate(w.get("decks", [])):
        figs = "".join(
            f'<figure><img src="{IMG_UP}{esc(pg)}" alt="{esc(t(dk, "zh"))} 第 {sp} 頁" loading="lazy">'
            f'<figcaption>p.{sp}</figcaption></figure>'
            for pg, sp in zip(dk["pages"], dk["src_pages"]))
        decks += f"""
  <section class="dkx rv">
    <div class="dkx-h">
      <div><h3>{bi(dk)}</h3><p class="dkx-n">{bi(dk["note"])}<span class="dkx-c"><span class="zh">節錄 {len(dk["pages"])} 頁</span><span class="en">{len(dk["pages"])} pages excerpted</span></span></p></div>
    </div>
    <div class="dkx-w">
      <button type="button" class="dkx-b dkx-prev" aria-label="往前"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg></button>
      <div class="dkx-s{' dkx-tall' if dk["pages"] and 'whitepaper' in dk["pages"][0] else ''}" tabindex="0" aria-label="{esc(t(dk, "zh"))}，可以左右捲動">{figs}</div>
      <button type="button" class="dkx-b dkx-next" aria-label="往後"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg></button>
    </div>
  </section>"""
    if decks:
        decks = ('<div class="dkxs"><p class="dkxs-h"><span class="zh">實際做出來的文件（節錄）</span>'
                 '<span class="en">The actual documents (excerpts)</span></p>' + decks +
                 '<p class="dkxs-f"><span class="zh">績效數字、估值、募資條件與團隊頁已拿掉；這些是作品節錄，不是投資邀約，不提供下載。</span>'
                 '<span class="en">Performance figures, valuation, deal terms and team pages removed. Portfolio excerpts, not an offer.</span></p></div>')

    live_big = f' data-live="{w["big"]["live"]}"' if w.get("big", {}).get("live") else ""
    table = ""
    if w.get("table"):
        tb = w["table"]
        head = "".join(f"<th>{esc(h)}</th>" for h in tb["head"])
        body = "".join("<tr>" + "".join(f"<td>{esc(c)}</td>" for c in row) + "</tr>"
                       for row in tb["rows"])
        table = (f'<figure class="doc"><table class="doc-t"><thead><tr>{head}</tr></thead>'
                 f'<tbody>{body}</tbody></table>'
                 f'<figcaption>{bi(tb["caption"])}</figcaption></figure>')

    stats = "".join(
        f'<div class="nb-c"><span class="nb-v"'
        + (f' data-live="{s["live"]}"' if s.get("live") else "")
        + f'>{count_num(s["v"])}</span>{bi(s, cls="nb-l")}</div>'
        for s in w.get("stats", []))

    chain = "".join(
        f'<li class="tl-i step{" todo" if c.get("todo") else ""}">'
        f'<span class="cs-n">{i:02d}</span>'
        f'<h2>{bi(c["k"])}</h2><p>{bi(c["v"])}</p></li>'
        for i, c in enumerate(w.get("chain", []), 1))

    skills = ""
    if w.get("skills"):
        chips = "".join(f'<span class="sk">{esc(s)}</span>' for s in w["skills"])
        skills = ('<div class="skills"><span class="skills-h">'
                  '<span class="zh">用到的技能</span><span class="en">Skills</span></span>'
                  f'{chips}</div>')

    links = ""
    wl = drop_work_links(w)
    if wl:
        items = "".join(
            f'<li><a href="{esc(k["href"])}">{bi(k)}</a></li>' for k in wl)
        links = ('<div class="links"><p class="links-h">'
                 '<span class="zh">連結</span><span class="en">Links</span></p>'
                 f'<ul>{items}</ul></div>')

    tools = ""
    if w.get("tools"):
        rows_t = "".join(f'<tr><th scope="row">{esc(r["k"])}</th>'
                         f'<td>{esc(r["v"])}</td></tr>' for r in w["tools"])
        tools = ('<div class="tools-b"><p class="tools-h">'
                 '<span class="zh">實際做了什麼</span><span class="en">What I actually did</span>'
                 '</p><table class="tools-t"><tbody>' + rows_t + "</tbody></table></div>")

    cta = ""
    if w.get("cta"):
        cta = (f'<a class="cta" href="{esc(w["cta"]["href"])}">{bi(w["cta"])}</a>')

    tags = "".join(f'<span class="tag">{bi(caps[c])}</span>' for c in w["caps"] if c in caps)
    prev, nxt = prev_next
    nav = []
    if prev:
        nav.append(f'<a class="pn" href="{prev["id"]}.html"><span class="pn-k">← PREV</span>'
                   f'{bi(prev["title"])}</a>')
    if nxt:
        nav.append(f'<a class="pn pn-r" href="{nxt["id"]}.html"><span class="pn-k">NEXT →</span>'
                   f'{bi(nxt["title"])}</a>')

    body = f"""
<style>{HOME_CSS}{CASE_CSS}</style>
<section class="cx">
  <div class="cx-in">
    <a class="back" href="../index.html#featured"><span class="zh">← 回所有案例</span><span class="en">← All cases</span></a>
    <p class="cx-k">{bi(w["kicker"])}<span class="kdot">·</span>{esc(when(w, orgs))}</p>
    <h1 class="cx-h">{bi(w["title"])}</h1>
    <p class="cx-l">{bi(w["result"])}</p>
    <div class="cx-big"><span class="cx-v"{live_big}>{count_num(w["big"]["v"])}</span>{bi(w["big"], cls="cx-bl")}</div>
    {skills}
  </div>
</section>
<main class="wrap case" id="main">
  <div class="rv">{imgs}{table}</div>
  {decks}
  <section class="nb cs-nb rv">{stats}</section>
  <div class="tlw cs-tl"><span class="tl-rail"></span><span class="tl-fill"></span>
    <ol class="chain">{chain}</ol></div>
  <div class="rv">{notes_html(w["id"], "../")}{tools}{cta}{links}<div class="tags">{tags}</div></div>
</main>
<nav class="cx-pn"><div class="cx-pn-in">{''.join(nav)}</div></nav>
<script>{HOME_JS}</script>"""
    return shell(title=f'案例｜{t(w["title"], "zh")}',
                 desc=t(w["result"], "zh"), body=body, depth=1, now=now, cases=featured_all,
                 cur=w["id"])


def hl_title(d, lang):
    """標語裡要刷金色的那一段（profile.json 的 tagline_hl）包成 <mark>。"""
    full, part = t(d["tagline"], lang), t(d.get("tagline_hl", {}), lang)
    if part and part in full:
        a, b = full.split(part, 1)
        return f'{esc(a)}<mark class="hx-hl">{esc(part)}</mark>{esc(b)}'
    return esc(full)


def split_num(v):
    """「4,000 萬」「20+」→ (前綴, 數字, 後綴)，給數字跳動用；拆不開就回 None。"""
    import re
    m = re.match(r"^(\D*?)([\d,]+(?:\.\d+)?)(.*)$", v)
    if not m:
        return None
    return m.group(1), m.group(2), m.group(3)


def count_num(v):
    """數字包成會跳動的 span。「萬」「本」這種中文單位縮小放旁邊，數字才不會撐爆欄寬；
    後綴裡還有數字的（「20+ → 1」「5–20」）整串照原樣，不跳。"""
    import re
    sp = split_num(v)
    if not sp or re.search(r"\d", sp[2]):
        return esc(v)
    pre, n, suf = sp
    u = suf.strip()
    tail = (f'<small class="nb-u">{esc(u)}</small>' if re.search(r"[\u4e00-\u9fff]", u)
            else esc(suf))
    return f'{esc(pre)}<span data-n="{esc(n.replace(",", ""))}">{esc(n)}</span>{tail}'


def home(d, orgs, caps, featured, rest, now):
    def num_cell(h):
        v = f'<span class="nb-v">{count_num(h["value"])}</span>'
        return f'<div class="nb-c">{v}{bi(h, cls="nb-l")}{bi(h["note"], cls="nb-n")}</div>'
    nums = "".join(num_cell(h) for h in d["headline"])
    marquee = "".join(f'<span>{esc(t(c, "en").upper())}</span>' for c in d["caps"]) * 2

    cards = []
    for i, w in enumerate(featured):
        org = orgs[w["org"]]
        thumb = ""
        if w.get("images"):
            thumb = (f'<div class="fc-img"><img src="{IMG_UP}{esc(w["images"][0]["src"][3:])}" '
                     f'alt="{esc(t(w["title"], "zh"))}" loading="lazy"></div>')
        elif w.get("decks"):
            thumb = (f'<div class="fc-img"><img src="{IMG_UP}{esc(w["decks"][0]["pages"][0][3:])}" '
                     f'alt="{esc(t(w["title"], "zh"))}" loading="lazy"></div>')
        elif w.get("figure"):
            thumb = f'<div class="fc-img fc-fig">{FIGURES[w["figure"]["kind"]]()}</div>'
        cards.append(f"""
      <a class="fc rv{' fc-flip' if i % 2 else ''}" href="case/{esc(w["id"])}.html">
        {thumb}
        <div class="fc-t">
          <p class="kicker">{bi(w["kicker"])}<span class="kdot">·</span>{esc(when(w, orgs))}</p>
          <h3>{bi(w["title"])}</h3>
          <p class="fc-big"><b>{esc(w["big"]["v"])}</b>{bi(w["big"], cls="fc-big-l")}</p>
          <p class="fc-r">{bi(w["result"])}</p>
          <p class="fc-sk">{" · ".join(esc(s) for s in w.get("skills", [])[:4])}</p>
          <span class="fc-go"><span class="zh">看這個案例 →</span><span class="en">Read the case →</span></span>
        </div>
      </a>""")

    chips = ['<button class="chip on" data-cap="all"><span class="zh">全部</span>'
             f'<span class="en">All</span><i>{len(rest)}</i></button>']
    for c in d["caps"]:
        n = sum(1 for w in rest if c["id"] in w["caps"])
        if n:
            chips.append(f'<button class="chip" data-cap="{c["id"]}">{bi(c)}<i>{n}</i></button>')

    # 沒有獨立成頁的作品：摺起來只看標題與結果，點開才看狀況／做法／結果
    sar = (("s", "當時的狀況", "Situation"), ("a", "我做了什麼", "What I did"), ("r", "結果", "Result"))
    rows = "".join(
        f'<details class="row" id="r-{w["id"]}" data-caps="{" ".join(w["caps"])}"><summary>'
        f'<div class="row-m">{bi(w["title"], cls="row-t")}'
        f'<span class="row-o">{bi(orgs[w["org"]])}<span class="row-p">{esc(when(w, orgs))}</span></span></div>'
        f'<p class="row-r">{bi(w["result"])}</p><span class="row-x" aria-hidden="true"></span></summary>'
        '<div class="row-d"><dl>'
        + "".join(f'<dt><span class="zh">{zh}</span><span class="en">{en}</span></dt><dd>{bi(w[k])}</dd>'
                  for k, zh, en in sar if w.get(k))
        + "</dl>" + notes_html(w["id"], "")
        + (('<p class="row-sk">' + " · ".join(esc(s) for s in w["skills"]) + "</p>")
           if w.get("skills") else "")
        + (('<p class="row-l">' + " · ".join(
            f'<a href="{esc(k["href"].replace("../", ""))}">{t(k, "zh")}</a>'
            for k in drop_work_links(w)) + "</p>") if drop_work_links(w) else "")
        + "</div></details>" for w in rest)

    def org_link(o):
        inner = bi(o)
        return f'<a href="{esc(o["url"])}" class="tl-a">{inner}</a>' if o.get("url") else inner

    tl = "".join(
        f'<li class="tl-i{" now" if o.get("current") else ""}">'
        f'<span class="tl-p">{esc(o["period"])}</span>'
        f'<span class="tl-o">{org_link(o)}</span>{bi(o["role"], cls="tl-r")}'
        f'{bi(o["note"], cls="tl-n")}</li>' for o in d["orgs"])

    ap = "".join(f'<div class="ap"><h3>{bi(a)}</h3><p>{bi(a["body"])}</p></div>'
                 for a in d["approach"])

    # 技能總覽：把每件作品的 skills 收攏去重，照出現次數排。
    # 不另外維護一份清單，才不會跟案例頁對不起來。
    tally = {}
    for x in d["work"]:
        for s in x.get("skills", []):
            tally[s] = tally.get(s, 0) + 1
    rows_sk = []
    for zh, en, items in SKILL_GROUPS:
        have = sorted((s for s in items if s in tally), key=lambda s: (-tally[s], s))
        if not have:
            continue
        chips_sk = "".join(
            f'<span class="sk2">{esc(s)}'
            + (f'<i>{tally[s]}</i>' if tally[s] > 1 else "") + "</span>" for s in have)
        rows_sk.append(f'<div class="skg"><h3><span class="zh">{zh}</span>'
                       f'<span class="en">{en}</span></h3>'
                       f'<div class="sks">{chips_sk}</div></div>')
    skill_all = "".join(rows_sk)
    missing = sorted(set(tally) - {s for _, _, xs in SKILL_GROUPS for s in xs})
    assert not missing, f"技能沒分組：{missing}"
    c = d["contact"]

    body = f"""
<style>{HOME_CSS}</style>
<section class="hx">
  <div class="hx-in">
    <div class="hx-t">
      <p class="hx-k"><span class="zh">傅聖嵐</span><span class="en">FU SHENG-LAN</span>
        <span class="hx-bar">｜</span>PROJECT MANAGER · PRODUCT ANALYST</p>
      <p class="hx-w" aria-hidden="true"><span><i>CELINE</i></span><span><i>FU<b>.</b></i></span></p>
      <h1 class="hx-c"><span class="zh">{hl_title(d, "zh")}</span><span class="en">{hl_title(d, "en")}</span></h1>
      <p class="hx-s">{bi(d["sub"])}</p>
      <div class="btns hx-btns">
        <a class="btn" href="work/"><span class="zh">分析筆記 →</span><span class="en">Analysis notes →</span></a>
        <a class="btn ghost" href="https://afortunadofu-bot.github.io/celinefubrandpage/">小數據所 →</a>
      </div>
    </div>
    <div class="hx-p"><img src="{IMG_UP}img/me-hero.jpg" alt="傅聖嵐" width="880" height="1100"></div>
  </div>
</section>
<div class="mq" aria-hidden="true"><div class="mq-t">{marquee}</div></div>

<main class="wrap" id="main">
  <section class="nb rv">{nums}</section>

  <section class="blk" id="featured">
    <div class="bh"><h2><span class="zh">精選案例</span><span class="en">Selected cases</span></h2>
      <p class="bn"><span class="zh">這 {len(featured)} 件各有一頁，寫當時的狀況、我怎麼做和結果。</span>
        <span class="en">{len(featured)} written in full: the problem, how I broke it down, what I did, what came out.</span></p></div>
    <div class="fcs">{''.join(cards)}</div>
  </section>

  <section class="blk duo" aria-label="兩個地方各看什麼">
    <div class="duo-c duo-here">
      <p class="duo-k"><span class="zh">這個網站</span><span class="en">This site</span></p>
      <h2><span class="zh">做過的案子</span><span class="en">Cases</span></h2>
      <p><span class="zh">每件寫當時卡在哪、我怎麼處理、最後的數字。</span>
        <span class="en">Where each one was stuck, what I did, and the numbers at the end.</span></p>
    </div>
    <a class="duo-c duo-nb" href="work/">
      <p class="duo-k"><span class="zh">分析筆記</span><span class="en">Analysis notes</span></p>
      <h2><span class="zh">SQL、模型和圖表</span><span class="en">SQL, models, charts</span></h2>
      <p><span class="zh">八份分析的查詢和程式都附上，沒做起來的部分也寫了。</span>
        <span class="en">Queries and code for eight analyses, including the parts that didn't work.</span></p>
      <span class="duo-go"><span class="zh">打開筆記 →</span><span class="en">Open the notes →</span></span>
    </a>
  </section>

  <section class="blk" id="rest">
    <div class="bh"><h2><span class="zh">其他做過的事</span><span class="en">Everything else</span></h2>
      <p class="bn"><span class="zh">沒有獨立成頁的 {len(rest)} 件。點標題展開細節，上面的標籤可以篩。</span>
        <span class="en">{len(rest)} more without their own page. Open one for the details, or filter by tag.</span></p></div>
    <div class="chips">{''.join(chips)}</div>
    <button type="button" class="rows-all" aria-expanded="false"><span class="zh">全部展開</span><span class="en">Expand all</span></button>
    <div class="rows">{rows}</div>
  </section>

</main>
<section class="dk" id="where">
  <div class="wrap">
    <div class="bh rv"><h2><span class="zh">待過的地方</span><span class="en">Where</span></h2>
      <p class="dk-en">EXPERIENCE</p></div>
    <div class="tlw"><span class="tl-rail"></span><span class="tl-fill" id="tlFill"></span>
      <ol class="tl">{tl}</ol></div>
  </div>
</section>
<div class="wrap">

  <section class="blk" id="skills">
    <div class="bh"><h2><span class="zh">技能</span><span class="en">Skills</span></h2>
      <p class="bn"><span class="zh">後面的數字是用在幾件作品裡。</span>
        <span class="en">The number is how many pieces each one appears in.</span></p></div>
    {skill_all}
  </section>

  <section class="blk" id="think">
    <div class="bh"><h2><span class="zh">怎麼想事情</span><span class="en">How I think</span></h2></div>
    <div class="aps">{ap}</div>
  </section>

  <section class="blk" id="contact">
    <div class="bh"><h2><span class="zh">聯絡</span><span class="en">Contact</span></h2></div>
    <dl class="cl">
      <dt>Email</dt><dd><a href="mailto:{esc(c["email"])}">{esc(c["email"])}</a></dd>
      <dt><span class="zh">電話 / LINE</span><span class="en">Phone</span></dt>
      <dd><a href="tel:{esc(c["phone"].replace("-", ""))}">{esc(c["phone"])}</a></dd>
      <dt><span class="zh">地點</span><span class="en">Location</span></dt><dd>{bi(c["location"])}</dd>
    </dl>
  </section>
</div>
<script>{HOME_JS}</script>"""
    return shell(title="傅聖嵐｜專案交付與資料分析", desc=t(d["tagline"], "zh"),
                 body=body, depth=0, now=now, cases=featured)


# ---- 首頁專用（2026-12 改版，參考 exchangediary.com 的五個重點）----------------
# 人先出場（照片＋大字）、一個招牌色整塊用（墨黑＋金）、斜跑馬燈放能力、
# 每一區換場景（黑 → 金 → 暖灰 → 黑）、動畫跟著捲動走而且只跑一次。
# 系統設了「減少動態」就全部靜止。
HOME_CSS = """
:root{--gold:#e0ad3a;--gold-d:#a87b22;--night:#15140f;--night-2:#24221c;--cream:#f3efe6;--dim:#b3ad9f}
html:has(.hx,.cx),body:has(.hx,.cx){overflow-x:clip}
body:has(.hx,.cx) .bar{background:var(--night);border-bottom-color:#2a2822}
body:has(.hx,.cx) .bname,body:has(.hx,.cx) .lang.on{color:var(--cream)}
body:has(.hx,.cx) .bar-in{max-width:1180px}
body:has(.hx,.cx) .burger span{background:var(--cream)}
body:has(.hx,.cx) .prog{background:var(--gold)}
.hx{background:var(--night);color:var(--cream);overflow:hidden}
.hx-in{max-width:1180px;margin:0 auto;padding:64px 24px 110px;display:grid;
  grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:56px;align-items:center}
.hx-k{font:500 12.5px/1.6 "IBM Plex Mono",monospace;letter-spacing:.26em;color:var(--gold);margin:0}
.hx-bar{margin:0 .5em;color:#57524a}
.hx-w{font-family:"Archivo Black",sans-serif;font-size:clamp(68px,10.5vw,158px);line-height:.86;
  letter-spacing:-.015em;margin:22px 0 30px}
.hx-w span{display:block;overflow:hidden;padding-bottom:.04em}
.hx-w i{display:block;font-style:normal;animation:hxUp 1s cubic-bezier(.2,.8,.2,1) both}
.hx-w span+span i{animation-delay:.12s}
.hx-w b{color:var(--gold);font-weight:inherit}
@keyframes hxUp{from{transform:translateY(105%)}}
.hx-c{font-family:var(--serif);font-weight:900;font-size:clamp(25px,2.9vw,38px);line-height:1.5;
  margin:0 0 22px;max-width:17em;letter-spacing:0}
.hx-hl{background:linear-gradient(var(--gold),var(--gold)) no-repeat 0 88%/100% .38em;color:inherit;
  -webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .08em;
  animation:hxSweep .8s .85s cubic-bezier(.6,0,.2,1) both}
@keyframes hxSweep{from{background-size:0 .38em}}
.hx-s{color:var(--dim);font-size:15.5px;line-height:1.9;max-width:36em;margin:0;animation:hxFade .9s 1.1s both}
@keyframes hxFade{from{opacity:0;transform:translateY(10px)}}
.hx-btns{margin:30px 0 0;animation:hxFade .9s 1.25s both}
.hx .btn{background:var(--gold);color:var(--night);border:1px solid var(--gold);font-weight:700}
.hx .btn:hover{background:var(--cream);border-color:var(--cream)}
.hx .btn.ghost{background:none;color:var(--cream);border-color:#4d4840}
.hx .btn.ghost:hover{border-color:var(--gold);color:var(--gold)}
.hx-p{position:relative;justify-self:center;width:100%;max-width:400px}
.hx-p::before{content:"";position:absolute;inset:9% -7% -7% 9%;background:var(--gold);
  animation:hxWipeA .9s .25s cubic-bezier(.6,0,.2,1) both}
.hx-p img{position:relative;display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;
  animation:hxWipeB 1.05s .5s cubic-bezier(.6,0,.2,1) both}
@keyframes hxWipeA{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
@keyframes hxWipeB{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
@media (max-width:860px){
  .hx-in{grid-template-columns:1fr;gap:44px;padding:44px 22px 96px}
  .hx-p{max-width:300px;justify-self:start;margin-left:4px}
}
.mq{background:var(--gold);color:var(--night);transform:rotate(-2deg);margin:-38px -24px 0;position:relative;
  z-index:2;padding:15px 0;overflow:hidden;border-block:2px solid var(--night)}
.mq-t{display:flex;width:max-content;animation:mq 36s linear infinite}
.mq-t span{font:19px/1 "Archivo Black",sans-serif;letter-spacing:.05em;white-space:nowrap;
  display:flex;align-items:center;gap:26px;padding-right:26px}
.mq-t span::after{content:"";width:9px;height:9px;border-radius:50%;background:var(--night)}
@keyframes mq{to{transform:translateX(-50%)}}
@media (max-width:640px){.mq-t{animation-duration:48s}.mq-t span{font-size:15px}}
.nb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid var(--ink);
  margin:96px 0 0}
.nb-c{padding:26px 22px 4px 0;border-right:1px solid var(--line)}
.nb-c+.nb-c{padding-left:22px}
.nb-c:last-child{border-right:0}
.nb-v{display:block;font-family:"Archivo Black",sans-serif;font-size:clamp(32px,4.2vw,54px);line-height:1.05;
  letter-spacing:-.01em;white-space:nowrap;font-variant-numeric:tabular-nums}
.nb-u{font-family:var(--serif);font-weight:900;font-size:.46em;margin-left:.18em;letter-spacing:0}
.nb-l{display:block;font-weight:700;font-size:14px;margin-top:12px}
.nb-n{display:block;color:var(--muted);font-size:12.5px;margin-top:4px;line-height:1.6}
@media (max-width:760px){.nb{grid-template-columns:1fr 1fr}.nb-c{border-right:0;border-bottom:1px solid var(--line);padding:22px 12px 18px 0}
  .nb-c+.nb-c{padding-left:0}.nb-c:nth-child(even){padding-left:16px;border-left:1px solid var(--line)}}
.rv{opacity:0;transform:translateY(34px);transition:opacity .8s,transform .8s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
.fc{transition:transform .3s,box-shadow .3s,border-color .3s,opacity .8s}
.fc.rv.in:hover{transform:translate(-5px,-5px);box-shadow:7px 7px 0 var(--ink);border-color:var(--ink)}
.fc .kicker{color:var(--gold-d)}
.dk{background:var(--night);color:var(--cream);margin-top:110px;padding:96px 0 104px}
.dk .bh h2{color:var(--cream);font-size:clamp(28px,3.4vw,40px);font-weight:900;margin:0}
.dk-en{font:15px/1 "Archivo Black",sans-serif;color:var(--gold);letter-spacing:.06em;margin:10px 0 0}
.tlw{position:relative;margin-top:44px;padding-left:46px}
.tl-rail,.tl-fill{position:absolute;left:8px;top:8px;width:2px;background:#3a372f}
.tl-rail{bottom:8px}
.tl-fill{background:var(--gold);height:0;box-shadow:0 0 12px var(--gold)}
.dk .tl li{position:relative;border-top:0;padding:0 0 46px;grid-template-columns:150px 1fr}
.dk .tl li::before{content:"";position:absolute;left:-46px;top:5px;width:16px;height:16px;border-radius:50%;
  background:var(--night);border:2px solid #4a463d;transition:.4s}
.dk .tl li.on::before{background:var(--gold);border-color:var(--gold);
  box-shadow:0 0 0 6px rgba(224,173,58,.18),0 0 20px var(--gold)}
.dk .tl-p{color:#8e887a;font-family:"IBM Plex Mono",monospace;font-size:12.5px}
.dk .tl-o{font-size:22px;font-weight:900;color:var(--cream);opacity:.5;transition:opacity .4s}
.dk .tl li.on .tl-o{opacity:1}
.dk .tl-r{color:var(--dim)}.dk .tl-n{color:#8e887a}
.dk .tl-a{border-bottom-color:#3a372f}
.dk .tl li.now .tl-o::after{background:var(--gold)}
.dk+.wrap .blk:first-child{border-top:0;margin-top:0}
@media (max-width:760px){.dk .tl li{grid-template-columns:1fr}.tlw{padding-left:38px}.dk .tl li::before{left:-38px}}
@media (prefers-reduced-motion:reduce){
  .hx *,.hx-p::before,.mq-t{animation:none!important}
  .rv{opacity:1;transform:none;transition:none}
  .dk .tl li::before,.dk .tl-o{transition:none}
}
"""

# ---- 案例頁（跟首頁同一套：深色開場、金色數字、捲動亮起的步驟軸）----------------
CASE_CSS = """
.cx{background:var(--night);color:var(--cream)}
.cx-in{max-width:1180px;margin:0 auto;padding:40px 24px 72px}
.cx .back{color:#8e887a;margin-bottom:34px}.cx .back:hover{color:var(--gold)}
.cx-k{font:500 12.5px/1.6 "IBM Plex Mono",monospace;letter-spacing:.14em;color:var(--gold);margin:0 0 18px;
  animation:hxFade .7s both}
.cx-k .kdot{color:#57524a}
.cx-h{font-family:var(--serif);font-weight:900;font-size:clamp(30px,4.6vw,56px);line-height:1.28;
  margin:0 0 22px;max-width:18em;color:var(--cream);animation:hxFade .9s .1s both}
.cx-l{color:var(--dim);font-size:17.5px;line-height:1.85;max-width:38em;margin:0 0 40px;animation:hxFade .9s .3s both}
.cx-big{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 20px;padding:26px 0 28px;
  border-top:1px solid #34312a;border-bottom:1px solid #34312a;margin:0 0 30px;animation:hxFade .9s .45s both}
.cx-v{font-family:"Archivo Black",sans-serif;font-size:clamp(46px,8vw,104px);line-height:.95;color:var(--gold);
  letter-spacing:-.01em;white-space:nowrap;font-variant-numeric:tabular-nums}
.cx-v .nb-u{color:var(--gold)}
.cx-bl{color:var(--dim);font-size:15px}
.cx .skills{margin:0;animation:hxFade .9s .6s both}
.cx .skills-h{color:#8e887a}
.cx .sk{color:var(--cream);border-color:#4a463d;background:none}
.case{max-width:900px;padding-top:64px}
.case .shots,.case .figwrap,.case .doc{margin-bottom:28px}
.cs-nb{grid-template-columns:repeat(3,minmax(0,1fr));margin:40px 0 0}
.cs-nb .nb-v{font-size:clamp(30px,3.6vw,46px)}
.cs-nb .nb-l{font-weight:400;color:var(--muted);font-size:13.5px;max-width:15em}
.cs-tl{margin:72px 0 40px;padding-left:46px}
.cs-tl .tl-rail{background:var(--line)}
.chain{list-style:none;margin:0;padding:0}
.chain .step{position:relative;padding:0 0 44px}
.chain .step::before{content:"";position:absolute;left:-46px;top:6px;width:16px;height:16px;border-radius:50%;
  background:var(--page);border:2px solid var(--rule);transition:.4s}
.chain .step.on::before{background:var(--gold);border-color:var(--gold);box-shadow:0 0 0 6px rgba(224,173,58,.18)}
.cs-n{font:500 12px/1 "IBM Plex Mono",monospace;color:var(--muted);letter-spacing:.1em}
.chain .step h2{font-family:var(--serif);font-weight:900;font-size:22px;color:var(--ink);letter-spacing:0;
  margin:8px 0 10px;opacity:.45;transition:opacity .4s}
.chain .step h2::before{content:none}
.chain .step.on h2{opacity:1}
.chain .step p{font-size:16.5px;line-height:1.95;color:var(--ink-2);max-width:40em;margin:0}
.cx-pn{background:var(--night);margin-top:90px}
.cx-pn-in{max-width:1180px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:1fr 1fr}
.cx-pn .pn{display:block;max-width:none;padding:46px 28px 50px 0;color:var(--cream);text-decoration:none;
  font-family:var(--serif);font-weight:900;font-size:clamp(18px,2vw,24px);line-height:1.45;transition:color .3s}
.cx-pn .pn-r{grid-column:2;margin-left:0;text-align:right;padding:46px 0 50px 28px;border-left:1px solid #2f2c25}
.cx-pn .pn:hover{color:var(--gold)}
.cx-pn .pn-k{display:block;margin:0 0 12px;font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.2em;color:var(--gold)}
.cx-pn+.foot{margin-top:0}
@media (max-width:760px){
  .cx-in{padding:28px 20px 56px}
  .cs-nb{grid-template-columns:1fr 1fr}
  .cs-tl{padding-left:34px}.chain .step::before{left:-34px}
  .cx-pn-in{grid-template-columns:1fr}
  .cx-pn .pn,.cx-pn .pn-r{grid-column:1;text-align:left;padding:30px 0;border-left:0}
  .cx-pn .pn-r{border-top:1px solid #2f2c25}
}
@media (prefers-reduced-motion:reduce){
  .cx *{animation:none!important}
  .chain .step::before,.chain .step h2{transition:none}
}
"""

HOME_JS = """
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el){
    var to = parseFloat(el.dataset.n), dp = (el.dataset.n.split('.')[1] || '').length;
    if (reduce || !(to > 0)) return;
    var t0 = performance.now();
    (function f(now){
      var p = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    els.forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-n]').forEach(count);
        io.unobserve(e.target);
      });
    }, {threshold: .18});
    els.forEach(function(el){ io.observe(el); });
  }
  var wraps = document.querySelectorAll('.tlw');
  if (!wraps.length) return;
  function tl(){
    var mid = innerHeight * .62;
    wraps.forEach(function(wrap){
      var r = wrap.getBoundingClientRect(), fill = wrap.querySelector('.tl-fill');
      fill.style.height = (reduce ? wrap.offsetHeight - 16 : Math.max(0, Math.min(r.height - 16, mid - r.top))) + 'px';
      wrap.querySelectorAll('.tl-i').forEach(function(li){
        li.classList.toggle('on', reduce || li.getBoundingClientRect().top + 12 < mid);
      });
    });
  }
  tl(); if (reduce) return;
  addEventListener('scroll', tl, {passive: true}); addEventListener('resize', tl);
})();
"""


CSS = """
:root{
  color-scheme:light;
  --page:#faf9f6; --card:#fff; --ink:#15140f; --ink-2:#4a4740; --muted:#8a867c;
  --line:#e6e3da; --rule:#d8d4c8; --accent:#8a5a2b; --good:#2f7d32;
  --serif:"Noto Serif TC",Georgia,"Times New Roman",serif;
  --sans:system-ui,-apple-system,"Segoe UI","Noto Sans TC",sans-serif;
}
@media (prefers-color-scheme:dark){:root:where(:not([data-theme=light])){
  color-scheme:dark;
  --page:#141311; --card:#1b1a17; --ink:#f0ede5; --ink-2:#c5c0b4; --muted:#8e8a7f;
  --line:#2b2924; --rule:#3a372f; --accent:#d4a35e;
}}
:root[data-theme=dark]{
  color-scheme:dark;
  --page:#141311; --card:#1b1a17; --ink:#f0ede5; --ink-2:#c5c0b4; --muted:#8e8a7f;
  --line:#2b2924; --rule:#3a372f; --accent:#d4a35e;
}
:root[data-lang=zh] .en,:root[data-lang=en] .zh{display:none}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{margin:0;background:var(--page);color:var(--ink);font:16px/1.85 var(--sans);
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.wrap{max-width:940px;margin:0 auto;padding:0 24px}
/* ── 使用體驗：錨點不被頂欄蓋住、鍵盤看得到焦點、跳到內容、浮動按鈕、放大圖 ── */
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
[id]{scroll-margin-top:72px}
:focus-visible{outline:2px solid #e0ad3a;outline-offset:3px;border-radius:2px}
.skip{position:fixed;left:12px;top:-60px;z-index:30;background:#15140f;color:#f3efe6;padding:10px 16px;
  text-decoration:none;font-size:14px;transition:top .2s}
.skip:focus{top:10px}
.menu-cases a[aria-current="page"]{color:var(--accent)}
.menu-cases a[aria-current="page"]::after{content:"　·　現在這頁";font-family:var(--sans);font-weight:400;
  font-size:12px;color:var(--muted)}
:root[data-lang="en"] .menu-cases a[aria-current="page"]::after{content:"  ·  you are here"}
.fab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));
  z-index:17;display:flex;flex-direction:column;gap:10px}
.fab button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(224,173,58,.45);background:#15140f;
  color:#e0ad3a;cursor:pointer;display:grid;place-items:center;padding:0;
  box-shadow:0 6px 18px rgba(0,0,0,.22);opacity:0;visibility:hidden;transform:translateY(10px);
  transition:opacity .25s,transform .25s,visibility .25s,background .2s}
.fab button.show{opacity:1;visibility:visible;transform:none}
.fab button:hover{background:#e0ad3a;color:#15140f}
.fab svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.shots img{cursor:zoom-in}
.dkxs{margin:56px 0 8px}
.dkxs-h{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;color:var(--muted);margin:0 0 18px}
.dkxs-f{font-size:12.5px;color:var(--muted);margin:6px 0 0}
.dkx{padding:24px 0 30px;border-top:1px solid var(--line)}
.dkx-h{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;flex-wrap:wrap;margin:0 0 16px}
.dkx-h h3{font-family:var(--serif);font-weight:900;font-size:21px;margin:0 0 6px}
.dkx-n{margin:0;color:var(--ink-2);font-size:14px}
.dkx-c{margin-left:.8em;font:500 12px "IBM Plex Mono",monospace;color:var(--muted)}
.dkx-dl{flex:none;text-decoration:none;font-size:13.5px;padding:9px 16px;border:1px solid var(--ink);color:var(--ink);
  transition:background .2s,color .2s}
.dkx-dl:hover{background:var(--ink);color:var(--page)}
.dkx-w{position:relative}
.dkx-s{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(260px,31%);gap:14px;overflow-x:auto;
  scroll-snap-type:x mandatory;padding:2px 2px 14px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.dkx-s.dkx-tall{grid-auto-columns:minmax(180px,21%)}
.dkx-s figure{margin:0;scroll-snap-align:start}
.dkx-s img{display:block;width:100%;height:auto;border:1px solid var(--line);cursor:zoom-in;background:#fff;
  transition:transform .25s,box-shadow .25s}
.dkx-s img:hover{transform:translateY(-3px);box-shadow:0 8px 18px rgba(0,0,0,.14)}
.dkx-s img,.lb.lb-aq img{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}
.dkx-s figcaption{font:500 11.5px "IBM Plex Mono",monospace;color:var(--muted);margin-top:6px}
.dkx-b{position:absolute;top:calc(50% - 30px);z-index:2;width:40px;height:40px;border-radius:50%;border:1px solid var(--rule);
  background:var(--page);color:var(--ink);display:grid;place-items:center;cursor:pointer;padding:0;
  box-shadow:0 4px 12px rgba(0,0,0,.12);transition:opacity .2s}
.dkx-b:disabled{opacity:0;pointer-events:none}
.dkx-prev{left:-18px}.dkx-next{right:-18px}
.dkx-b svg,.lb-n svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:760px){.dkx-b{display:none}.dkx-s{grid-auto-columns:78%}.dkx-s.dkx-tall{grid-auto-columns:56%}}
.lb-n{position:absolute;top:50%;margin-top:-24px;width:48px;height:48px;border-radius:50%;border:1px solid #4a463d;
  background:rgba(20,19,15,.7);color:#f3efe6;display:grid;place-items:center;cursor:pointer;padding:0}
.lb-n[hidden]{display:none}
.lb-p{left:16px}.lb-f{right:16px}
.lb-n:hover{border-color:#e0ad3a;color:#e0ad3a}
.lb{position:fixed;inset:0;z-index:40;background:rgba(14,13,10,.92);display:flex;flex-direction:column;
  align-items:center;justify-content:center;padding:24px;gap:14px;cursor:zoom-out}
.lb[hidden]{display:none}
.lb img{max-width:min(1100px,100%);max-height:82vh;object-fit:contain;cursor:default;box-shadow:0 10px 40px rgba(0,0,0,.5)}
.lb-c{color:#b3ad9f;font-size:13px;max-width:46em;text-align:center;margin:0}
.lb-x{position:absolute;top:14px;right:16px;width:44px;height:44px;border-radius:50%;border:1px solid #4a463d;
  background:none;color:#f3efe6;font-size:24px;line-height:1;cursor:pointer}
@media (prefers-reduced-motion:reduce){.fab button,.skip{transition:none}}
@media print{.fab,.lb,.skip,.prog{display:none!important}}
a{color:inherit}
.prog{position:fixed;top:0;left:0;height:2px;width:0;background:var(--accent);z-index:20;
  transition:width .08s linear}
.burger{background:none;border:0;padding:8px 2px 8px 10px;cursor:pointer;display:flex;
  flex-direction:column;gap:5px;margin-left:4px}
.burger span{display:block;width:18px;height:1.5px;background:var(--ink-2);transition:transform .2s}
.burger.on span:first-child{transform:translateY(3.2px) rotate(45deg)}
.burger.on span:last-child{transform:translateY(-3.2px) rotate(-45deg)}
.menu{position:fixed;inset:49px 0 0;background:var(--page);z-index:19;overflow:auto}
.menu-in{display:grid;grid-template-columns:1.3fr 1fr;gap:48px;padding-top:54px;padding-bottom:54px}
.menu-h{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);
  margin:0 0 18px;font-weight:600}
.menu-cases{list-style:none;counter-reset:mc;margin:0;padding:0}
.menu-cases li{border-top:1px solid var(--line)}
.menu-cases a{display:block;padding:15px 0;text-decoration:none;font-family:var(--serif);
  font-weight:700;font-size:19px;line-height:1.4}
.menu-cases a::before{counter-increment:mc;content:counter(mc,decimal-leading-zero);
  font-family:var(--sans);font-weight:400;font-size:12px;color:var(--muted);margin-right:14px;
  font-variant-numeric:tabular-nums}
.menu-cases a:hover{color:var(--accent)}
.menu-list{list-style:none;margin:0;padding:0}
.menu-list li{border-top:1px solid var(--line)}
.menu-list a{display:block;padding:12px 0;text-decoration:none;font-size:15px;color:var(--ink-2)}
.menu-list a:hover{color:var(--ink)}
@media (max-width:760px){.menu-in{grid-template-columns:1fr;gap:34px}}
.bar{position:sticky;top:0;z-index:18;background:color-mix(in srgb,var(--page) 88%,transparent);
  backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.bar-in{display:flex;align-items:center;justify-content:space-between;padding:13px 24px}
.bname{font-family:var(--serif);font-weight:700;letter-spacing:.02em;text-decoration:none;font-size:15px}
.bar-r{display:flex;align-items:center;gap:5px}
.lang,.tog{background:none;border:0;color:var(--muted);font:inherit;font-size:13px;cursor:pointer;padding:3px 5px}
.lang.on{color:var(--ink);font-weight:600}
.sep{color:var(--rule)}
.tog{font-size:15px;margin-left:5px}
h1,h2,h3{font-family:var(--serif);font-weight:700;letter-spacing:-.01em}
.hero{padding:86px 0 24px}
.hero h1{font-size:clamp(30px,4.6vw,50px);line-height:1.34;margin:0 0 22px;max-width:15em}
.sub{color:var(--ink-2);font-size:16.5px;max-width:40em;margin:0 0 42px}
.hns{display:flex;flex-wrap:wrap;gap:36px 52px;max-width:none;padding-bottom:10px}
.hn{min-width:132px}
.hn-v{display:block;font-family:var(--serif);font-size:34px;line-height:1.1;letter-spacing:-.02em}
.hn-l{display:block;font-size:13.5px;color:var(--ink-2);margin-top:3px}
.hn-n{display:block;font-size:12.5px;color:var(--muted)}
.blk{padding:64px 0 0;margin-top:64px;border-top:1px solid var(--line)}
.bh{margin-bottom:34px}
.bh h2{font-size:25px;margin:0 0 8px}
.bn{color:var(--muted);font-size:14px;margin:0;max-width:44em}
.fcs{display:grid;gap:34px}
.fc{display:grid;grid-template-columns:300px 1fr;gap:30px;align-items:center;
  text-decoration:none;background:var(--card);border:1px solid var(--line);
  border-radius:3px;padding:26px;transition:border-color .18s}
.fc:hover{border-color:var(--rule)}
.fc-flip .fc-img{order:2}
.fc-img img{width:100%;height:190px;object-fit:cover;object-position:top;
  border-radius:2px;display:block;background:var(--page)}
.fc-fig{display:flex;align-items:center}
.fc-fig .fig{width:100%;height:auto}
.kicker{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);
  margin:0 0 10px;font-weight:600}
.kdot{margin:0 7px;color:var(--rule)}
.fc h3{font-size:21px;margin:0 0 12px;line-height:1.4}
.fc-big{margin:0 0 10px;display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
.fc-big b{font-family:var(--serif);font-size:27px;font-weight:700;letter-spacing:-.02em}
.fc-big-l{font-size:13px;color:var(--muted)}
.fc-r{margin:0 0 14px;color:var(--ink-2);font-size:15px}
.fc-go{font-size:13.5px;color:var(--accent)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
.chip{background:none;border:1px solid var(--line);border-radius:2px;padding:5px 12px;
  font:inherit;font-size:13px;color:var(--ink-2);cursor:pointer;display:inline-flex;gap:7px}
.chip:hover{border-color:var(--rule)}
.chip.on{background:var(--ink);color:var(--page);border-color:var(--ink)}
.chip i{font-style:normal;font-size:11px;opacity:.55}
.rows{margin-top:14px}
.rows-all{margin:14px 0 0;background:none;border:0;padding:6px 0;font:inherit;font-size:13.5px;
  color:var(--accent);cursor:pointer;border-bottom:1px solid transparent}
.rows-all:hover{border-bottom-color:var(--accent)}
details.row>summary{list-style:none;cursor:pointer;position:relative;padding-right:44px}
details.row>summary::-webkit-details-marker{display:none}
details.row>summary:hover .row-t{color:var(--accent)}
.row-x{position:absolute;right:0;top:0;width:28px;height:28px;border:1px solid var(--rule);border-radius:50%;
  transition:transform .25s,background .2s,border-color .2s}
.row-x::before,.row-x::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:1.5px;
  background:var(--ink-2);transform:translate(-50%,-50%)}
.row-x::after{transform:translate(-50%,-50%) rotate(90deg)}
details.row[open] .row-x{transform:rotate(45deg);background:#e0ad3a;border-color:#e0ad3a}
details.row[open] .row-x::before,details.row[open] .row-x::after{background:#15140f}
.row-d{margin:14px 0 4px;padding:18px 20px;background:var(--card);border:1px solid var(--line);
  border-left:3px solid #e0ad3a}
.row-d dl{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:10px 18px;margin:0}
.row-d dt{font-size:12.5px;color:var(--muted);padding-top:3px}
.row-d dd{margin:0;color:var(--ink-2);font-size:14.5px;line-height:1.85}
.row-d .row-sk{margin-top:14px}
@media (max-width:600px){.row-d{padding:14px 14px}.row-d dl{grid-template-columns:1fr;gap:2px}
  .row-d dd{margin-bottom:10px}}
@media (prefers-reduced-motion:reduce){.row-x{transition:none}}
.row{padding:17px 0;border-top:1px solid var(--line)}
.row[hidden]{display:none}
.row-m{display:flex;justify-content:space-between;gap:16px;align-items:baseline;flex-wrap:wrap}
.row-t{font-weight:600;font-size:15.5px}
.row-o{font-size:12.5px;color:var(--muted)}
.row-r{margin:5px 0 0;color:var(--ink-2);font-size:14.5px;max-width:52em}
.tl{list-style:none;margin:0;padding:0}
.tl li{display:grid;grid-template-columns:140px 1fr;gap:3px 22px;padding:16px 0;border-top:1px solid var(--line)}
.tl li:first-child{border-top:0}
.tl-p{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.row-p{margin-left:.35em;font-variant-numeric:tabular-nums;white-space:nowrap}
.row-p::before{content:"· ";}
.tl-o{font-family:var(--serif);font-weight:700;font-size:16px}
.tl-r{grid-column:2;color:var(--ink-2);font-size:14px}
.tl-n{grid-column:2;color:var(--muted);font-size:12.5px}
.tl li.now .tl-o::after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;
  background:var(--good);margin-left:8px;vertical-align:middle}
.aps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:26px}
.ap h3{font-size:16px;margin:0 0 7px}
.ap p{margin:0;color:var(--ink-2);font-size:14.5px}
.tl-a{color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}
.tl-a:hover{border-bottom-color:var(--accent)}
.cta-blk{display:flex;justify-content:space-between;gap:26px;flex-wrap:wrap;align-items:flex-end}
.cta-blk h2{font-size:25px;margin:0 0 8px}
.cta-blk p{margin:0;color:var(--ink-2);max-width:33em}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 0}
.hero .btns{margin:26px 0 30px}
.btn{display:inline-block;padding:13px 26px;background:var(--ink);color:var(--page);
  text-decoration:none;font-size:14px;border-radius:2px}
.btn.ghost{background:none;color:var(--ink-2);border:1px solid var(--line)}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid var(--line);border-radius:3px;overflow:hidden;padding:0}
.duo-c{padding:26px 26px 24px;display:block;color:inherit;text-decoration:none}
.duo-c h2{font-size:21px;margin:4px 0 8px}
.duo-c p{margin:0;color:var(--ink-2);font-size:14.5px}
.duo-k{font-size:11.5px!important;letter-spacing:.1em;color:var(--muted)!important}
.duo-here{background:var(--card)}
.duo-nb{background-color:#f6f3ea;
  background-image:linear-gradient(rgba(168,123,34,.10) 1px,transparent 1px),
    linear-gradient(90deg,rgba(168,123,34,.10) 1px,transparent 1px);
  background-size:18px 18px;border-left:1px dashed var(--rule)}
.duo-nb h2,.duo-nb .duo-k{font-family:ui-monospace,SFMono-Regular,Consolas,"Noto Sans Mono",monospace}
.duo-go{display:inline-block;margin-top:16px;font-size:14px;color:var(--accent);
  border-bottom:1px solid currentColor}
.duo-nb:hover .duo-go{color:var(--ink)}
:root[data-theme=dark] .duo-nb{background-color:#1f1d18}
@media (prefers-color-scheme:dark){:root:where(:not([data-theme=light])) .duo-nb{background-color:#1f1d18}}
@media (max-width:700px){.duo{grid-template-columns:1fr}.duo-nb{border-left:0;border-top:1px dashed var(--rule)}}
.nbk{margin:26px 0;padding:18px 20px;border:1px dashed var(--rule);border-radius:3px;
  background-image:linear-gradient(rgba(168,123,34,.08) 1px,transparent 1px),
    linear-gradient(90deg,rgba(168,123,34,.08) 1px,transparent 1px);background-size:18px 18px}
.row-d .nbk{margin:14px 0 6px;padding:12px 14px}
.nbk-k{margin:0 0 8px;font:600 11.5px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;
  letter-spacing:.08em;color:var(--accent)}
.nbk-l{display:flex;flex-direction:column;gap:2px}
.nbk-a{display:flex;justify-content:space-between;gap:12px;padding:7px 0;color:var(--ink);
  text-decoration:none;font-size:14.5px;border-bottom:1px solid var(--line)}
.nbk-a:last-child{border-bottom:0}
.nbk-a:hover{color:var(--accent)}
.nbk-go{color:var(--accent)}
.cl{display:grid;grid-template-columns:auto 1fr;gap:9px 24px;margin:0;font-size:15.5px}
.cl dt{color:var(--muted);font-size:13px;padding-top:3px}
.cl dd{margin:0}
.cl a{text-decoration:none;border-bottom:1px solid var(--line)}
/* ── 案例頁 ── */
.case{padding-top:40px;max-width:780px}
.back{display:inline-block;margin-bottom:30px;font-size:13.5px;color:var(--muted);text-decoration:none}
.back:hover{color:var(--ink)}
.case h1{font-size:clamp(28px,4.4vw,42px);line-height:1.32;margin:0 0 18px;max-width:17em}
.lead{font-size:18px;color:var(--ink-2);margin:0 0 34px;max-width:36em}
.bignum{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;padding:22px 0;
  border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:38px}
.bn-v{font-family:var(--serif);font-size:clamp(34px,6vw,54px);line-height:1;letter-spacing:-.03em}
.bn-l{color:var(--muted);font-size:14px}
.shots{display:grid;gap:14px;margin:0 0 38px;justify-items:start}
.shots-1{grid-template-columns:minmax(0,620px)}
.shots-2{grid-template-columns:repeat(2,minmax(0,480px))}
.shots-3{grid-template-columns:repeat(2,minmax(0,480px))}
.shots figure{margin:0}
.shots img{width:100%;max-width:100%;border:1px solid var(--line);border-radius:2px;display:block}
.shots figcaption{font-size:12px;color:var(--muted);margin-top:7px}
.doc{margin:0 0 38px;padding:0;overflow-x:auto}
.doc-t{width:100%;border-collapse:collapse;font-size:13.5px;
  font-variant-numeric:tabular-nums;background:var(--card);border:1px solid var(--line)}
.doc-t th,.doc-t td{padding:7px 12px;border-bottom:1px solid var(--line);text-align:left}
.doc-t thead th{font-size:11.5px;letter-spacing:.06em;color:var(--muted);font-weight:600;
  background:var(--page)}
.doc-t td:first-child,.doc-t td:nth-child(3),.doc-t td:nth-child(4){color:var(--muted);width:1%;
  white-space:nowrap}
.doc-t td:nth-last-child(-n+2){color:var(--rule);letter-spacing:.14em;width:1%;white-space:nowrap}
.doc figcaption{font-size:12px;color:var(--muted);margin-top:9px;line-height:1.7}
.tools-b{margin:0 0 38px}
.tools-h{font-size:11.5px;letter-spacing:.1em;color:var(--muted);margin:0 0 10px;font-weight:600}
.tools-t{width:100%;border-collapse:collapse;font-size:14px;background:var(--card);
  border:1px solid var(--line)}
.tools-t th,.tools-t td{padding:10px 14px;border-bottom:1px solid var(--line);
  text-align:left;vertical-align:top}
.tools-t tr:last-child th,.tools-t tr:last-child td{border-bottom:0}
.tools-t th{width:118px;white-space:nowrap;font-weight:600;color:var(--accent-ink,var(--ink));
  font-size:13px}
.tools-t td{color:var(--ink-2);line-height:1.75}
@media(max-width:600px){.tools-t th,.tools-t td{display:block;width:auto}
  .tools-t th{border-bottom:0;padding-bottom:2px}}
.figcap{font-size:12px;color:var(--muted);margin:14px 0 0;line-height:1.7}
.swipe{display:none;font-size:12px;color:var(--muted);margin:0 0 8px}
.figwrap{margin:0 0 38px;padding:20px;border:1px solid var(--line);border-radius:2px;background:var(--card)}
.fig{width:100%;height:auto;display:block}
.fig text{font:13px var(--sans);fill:var(--ink)}
.fig .f-h{font-size:13.5px;font-weight:600}
.fig .f-n{font-size:11.5px;fill:var(--muted)}
.fig .f-on{fill:var(--accent)}
.fig .f-bar{fill:var(--rule)}
.fig .f-bar-on{fill:var(--accent)}
.fig .f-rule{stroke:var(--line);stroke-width:1}
.sts{display:flex;flex-wrap:wrap;gap:30px 48px;margin:0 0 42px}
.st-v{font-family:var(--serif);font-size:24px;line-height:1.2}
.st-l{display:block;font-size:12.5px;color:var(--muted);margin-top:2px;max-width:17em}
.chain{counter-reset:step}
.step{padding:0 0 30px}
.step h2{font-size:14px;letter-spacing:.06em;color:var(--accent);margin:0 0 8px;
  font-family:var(--sans);font-weight:600}
.step h2::before{counter-increment:step;content:counter(step,decimal-leading-zero) "　";
  color:var(--rule);font-variant-numeric:tabular-nums}
.step p{margin:0;font-size:16.5px;line-height:1.95;color:var(--ink-2);max-width:38em}
.step.todo p{color:var(--muted);border-left:2px solid var(--rule);padding-left:14px}
.skills{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 34px}
.skills-h{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);
  margin-right:6px;font-weight:600}
.sk{font-size:12.5px;padding:3px 11px;border:1px solid var(--rule);border-radius:2px;
  color:var(--ink);background:var(--card)}
.skg{display:grid;grid-template-columns:168px 1fr;gap:18px;padding:16px 0;
  border-top:1px solid var(--line)}
.skg:first-child{border-top:0;padding-top:4px}
.skg h3{margin:2px 0 0;font-size:13px;font-weight:600;color:var(--muted);letter-spacing:.02em}
.sks{display:flex;flex-wrap:wrap;gap:8px}
@media(max-width:640px){.skg{grid-template-columns:1fr;gap:10px}}
.sk2{font-size:13px;padding:4px 12px;border:1px solid var(--line);border-radius:2px;
  color:var(--ink);background:var(--card);display:inline-flex;gap:7px;align-items:center}
.sk2 i{font-style:normal;font-size:11px;color:var(--accent);font-variant-numeric:tabular-nums}
.fc-sk{margin:0 0 12px;font-size:12px;color:var(--muted);letter-spacing:.02em}
.links{margin:0 0 30px;padding:20px 0 0;border-top:1px solid var(--line)}
.links-h{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);
  margin:0 0 10px;font-weight:600}
.links ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 20px}
.links a{font-size:14px;color:var(--ink);text-decoration:none;border-bottom:1px solid var(--rule)}
.links a:hover{border-color:var(--accent);color:var(--accent)}
.links a::after{content:" ↗";color:var(--muted);font-size:11px}
.row-sk{margin:7px 0 0;font-size:12px;color:var(--muted);letter-spacing:.02em}
.row-l{margin:6px 0 0;font-size:13px}
.row-l a{color:var(--accent);text-decoration:none;border-bottom:1px solid transparent}
.row-l a:hover{border-color:var(--accent)}
.cta{display:inline-block;margin:6px 0 34px;padding:11px 22px;border:1px solid var(--ink);
  text-decoration:none;font-size:14px;border-radius:2px}
.cta:hover{background:var(--ink);color:var(--page)}
.tags{display:flex;flex-wrap:wrap;gap:7px;padding-top:28px;border-top:1px solid var(--line)}
.tag{font-size:11.5px;color:var(--muted);border:1px solid var(--line);padding:2px 9px;border-radius:2px}
.pns{display:flex;justify-content:space-between;gap:20px;margin:40px 0 0;padding-top:26px;
  border-top:1px solid var(--line)}
.pn{text-decoration:none;color:var(--ink-2);font-size:14px;max-width:46%}
.pn:hover{color:var(--ink)}
.pn-r{text-align:right;margin-left:auto}
.pn-k{color:var(--muted);margin:0 8px}
.foot{padding-top:64px;padding-bottom:56px;margin-top:64px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
.foot-links{margin:0 0 6px}
.foot-links a{text-decoration:none}
.foot-note{margin:0;font-size:12px}
@media (max-width:760px){
  .figwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;padding:16px 14px}
  .figwrap .fig{min-width:700px}
  .swipe{display:block}
  /* 小於 13px 的中文在手機上太吃力，統一拉上來 */
  .sk,.sk2{font-size:13px;padding:4px 11px}
  .sk2 i,.chip i{font-size:12.5px}
  .tag,code,.kdot,.pn-k,.swipe,.links-h{font-size:12.5px}
  .doc-t thead th,.doc figcaption{font-size:12.5px}
  .row-sk,.fc-sk,.figcap,.shots figcaption,.doc figcaption{font-size:12.5px}
  .kicker,.tools-h,.skills-h,.bn-l,.st-l{font-size:12.5px}
  .doc-t,.tools-t{font-size:13px}
  /* 點得到：選單、返回、連結都給到 40px 高 */
  .menu-list a{display:block;padding:9px 0}
  .back{display:inline-block;padding:9px 0}
  ul.links li,.links ul li{margin:0}
  .links a,.row-l a{display:inline-block;padding:7px 0}
  .lang,.theme-btn{min-width:40px;min-height:40px}
  .fc{grid-template-columns:1fr;gap:18px}
  .fc-flip .fc-img{order:0}
  .fc-img img{height:150px}
  .shots-3,.shots-2,.shots-1{grid-template-columns:minmax(0,100%)}
  .tl li{grid-template-columns:1fr}
  .tl-r,.tl-n{grid-column:1}
  .hero{padding:56px 0 16px}
  .hns{gap:26px 36px}
}
"""


SKILL_GROUPS = [('資料與分析', 'Data & analytics', ['SQL', 'Python', 'scikit-learn', 'ETL', '資料分析', '資料庫設計', '資料視覺化', 'API 串接 (REST)', '指標設計 (KPI)', '機器學習', '自然語言處理 (NLP)', '特徵工程', '模型評估', '分群分析 (Clustering)', '空間資料分析', '演算法效能優化', '自動化流程', '資料去識別化', '商業分析 (BA)', 'PostgreSQL', '網路爬蟲', '地理編碼 (Geocoding)', 'Google Analytics (GA4)']),
                ('AI 應用', 'AI applications', ['RAG', 'LLM 應用', 'Claude API', 'MCP', 'BM25', 'Embedding']),
                ('專案與交付', 'Delivery', ['專案管理', '風險管理', '利害關係人管理', '跨部門協作', '系統整合', '時程管控', '人力資源規劃', '工時分析', '試算模型']),
                ('採購、成本與財務', 'Sourcing & finance', ['採購發包', '供應商管理', '議價談判', '合約管理', '標單審查', '專案成本控管', '成本分析', '成本談判', '現金流管理', '財務分析', '財務模型', '管理報表', '情境模擬', 'Excel 建模']),
                ('商業與產品', 'Business & product', ['商業開發', '市場進入策略 (GTM)', '投資人關係 (IR)', '募資簡報', 'CRM 系統設計', '銷售漏斗分析', '轉換率分析', '市場區隔分析', '受眾分析', '競品與市場研究', '使用者研究', '問卷設計', '產品定位', '活動企劃', '贊助提案', 'SEO']),
                ('法規與公部門', 'Compliance & public sector', ['法規遵循', '公部門標案', '投標文件撰寫 (RFP)', '政府機關溝通', '技術文件審查', '跨境法規研究', '個資合規']),
                ('文件與溝通', 'Writing & communication', ['技術文件撰寫', '商業簡報', '簡報設計', '財務敘事', '決策支援報告']),
                ('工具與軟體', 'Tools', ['Excel', 'Android 開發', 'Kotlin', 'Jetpack Compose', 'Firebase', '產品上架', 'Capacitor', 'Google Play Console', 'JavaScript', 'OpenStreetMap', '生成式 AI 工具應用']),
                ('後端與雲端', 'Backend & cloud', ['Supabase', 'Cloudflare Workers', 'Cloudflare D1', '資料權限設計 (RLS)', 'CI/CD', '自動化測試'])]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--live", action="store_true", help="產到 celine.fu/（換掉正式版）")
    args = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    d = json.loads(DATA.read_text(encoding="utf-8"))
    now = datetime.now(TPE)
    orgs = {o["id"]: o for o in d["orgs"]}
    caps = {c["id"]: c for c in d["caps"]}

    featured = sorted((w for w in d["work"] if w.get("featured")),
                      key=lambda w: w["featured"])
    rest = [w for w in d["work"] if not w.get("featured")]

    global IMG_UP, LIVE
    IMG_UP = "" if args.live else "../"
    LIVE = args.live
    root = SITE if args.live else SITE / "draft"
    (root / "case").mkdir(parents=True, exist_ok=True)
    (root / "index.html").write_text(home(d, orgs, caps, featured, rest, now), encoding="utf-8")
    for i, w in enumerate(featured):
        pn = (featured[i - 1] if i else None,
              featured[i + 1] if i + 1 < len(featured) else None)
        (root / "case" / f'{w["id"]}.html').write_text(
            case_page(w, d, orgs, caps, pn, now, featured), encoding="utf-8")
    where = "celine.fu/" if args.live else "celine.fu/draft/"
    print(f"寫好 {where}index.html 與 {len(featured)} 個案例頁（其餘 {len(rest)} 件在索引）")


if __name__ == "__main__":
    main()
