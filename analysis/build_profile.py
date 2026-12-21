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

import re
import sys as _sys, pathlib as _pl
_sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))
from theme import BACK_JS  # noqa: E402
from eggs import EGG, STAMP, stay_html  # noqa: E402
from mascot import mascot  # noqa: E402
from motion import MOTION  # noqa: E402
from scrub import SCRUB_HTML  # noqa: E402
from journey import journey_html, postcard_html, traits_html, events_html, press_html  # noqa: E402
from skill_en import SKILL_EN  # noqa: E402
import argparse
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent.parent / "celine.fu"
DATA = SITE / "data" / "profile.json"
TPE = timezone(timedelta(hours=8))
# 中文字型只留 4 種粗細（宋 700／900、黑 400／700）：測速報告 2026-12-18，原本 6 種是第一次來最大的一包下載
FONTS = ("https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@700;900&"
         "family=Noto+Sans+TC:wght@400;700&"
         "family=Archivo+Black&family=IBM+Plex+Mono:wght@500&display=swap")

# 草稿在 draft/ 底下，圖片要多退一層；main() 會依 --live 設定
IMG_UP = ""

# 個人網頁看結果、分析筆記看怎麼算。同一個案子兩邊各一頁，用這張表互相連過去。
# (筆記頁, 中文說明, 英文說明)
NOTES = {
    "s-birthday": [("work/birthday-deals.html", "壽星日：指標表、成本拆解", "Birthday Deals: metrics, cost breakdown"),
                   ("work/sql-report.html", "SQL 十一題和查詢", "11 SQL questions with queries"),
                   ("work/bi-dashboards.html", "Power BI 與 Tableau 儀表板", "Power BI and Tableau dashboards")],
    "s-venues": [("work/venue-clusters.html", "自動找商圈：DBSCAN 分群，跟人工商圈對照", "Finding shopping districts: DBSCAN clustering vs hand-drawn zones")],
    "s-ml": [("work/ml-autofill.html", "投稿自動填欄位：交叉驗證、混淆矩陣", "Auto-filling submissions: cross-validation, confusion matrix")],
    "s-billing": [("work/billing-forecast.html", "現金流模型、23 家下包毛利", "Cash-flow model, margins of 23 subcontractors")],
    "j-staffing": [("work/staffing-model.html", "工時試算（數字可以自己改）", "Hours model you can edit")],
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
BASE_URL = "https://afortunadofu-bot.github.io/celine.fu/"
PERSON_LD = """<script type="application/ld+json">{"@context":"https://schema.org","@type":"Person",
"name":"Fu Sheng-Lan","alternateName":["Celine Fu","傅聖嵐","Sheng-Lan Fu"],
"url":"https://afortunadofu-bot.github.io/celine.fu/","jobTitle":"Project Manager and Product Analyst",
"worksFor":{"@type":"Organization","name":"JustXtar"},
"alumniOf":{"@type":"CollegeOrUniversity","name":"National Tsing Hua University"},
"address":{"@type":"PostalAddress","addressCountry":"TW"},
"knowsAbout":["Project management","MEP engineering","Procurement","Cash flow","SQL","Python","Power BI","Product analytics"],
"sameAs":["https://www.linkedin.com/in/sheng-lan-fu","https://www.threads.net/@lavender_0806","https://afortunadofu-bot.github.io/celinefubrandpage/"]}</script>"""
# 可以被搜尋到，但不收錄任何圖片、搜尋結果也不顯示圖片預覽（她不希望照片出現在 Google）
ROBOTS = "index, follow, noimageindex, max-image-preview:none"
# Google Analytics 4：資源「celine.fu 個人網站」，串流 https://afortunadofu-bot.github.io/celine.fu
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
  // 停留時間：離開這頁時，依停留秒數落在哪一格 +1（只送格子名稱，不送秒數以外的東西）
  // 頁面跳轉：同一個分頁裡從哪頁到哪頁 +1，用 sessionStorage 記上一頁，不讀來源網址
  var pg = (location.pathname.match(/(design|gallery|marketing|photo)\.html$/) || [, /\/(work|case)\//.test(location.pathname) ? "notes" : "home"])[1];
  if (/[?&]embed=1/.test(location.search)) pg += "-pop";
  var last = sessionStorage.getItem("cf-last"); sessionStorage.setItem("cf-last", pg.replace("-pop", ""));
  if (last && last !== pg) fetch(u + "j-" + last + "-" + pg, o).catch(function () {});
  var t0 = Date.now(), sent = 0;
  addEventListener("pagehide", function () { if (sent++) return; var x = (Date.now() - t0) / 1000;
    var b = x < 10 ? "t0" : x < 30 ? "t1" : x < 60 ? "t2" : x < 180 ? "t3" : x < 600 ? "t4" : "t5";
    fetch(u + b, { referrerPolicy: "no-referrer", cache: "no-store", keepalive: true }).catch(function () {}); });
} catch (e) {} })();
</script>"""


def sk(s):
    """技能標籤：中英文各一份，跟著語言切換。"""
    en = SKILL_EN.get(s, s)
    return esc(s) if en == s else f'<span class="zh">{esc(s)}</span><span class="en">{esc(en)}</span>'


def skj(xs):
    zh = " · ".join(esc(x) for x in xs)
    en = " · ".join(esc(SKILL_EN.get(x, x)) for x in xs)
    return zh if zh == en else f'<span class="zh">{zh}</span><span class="en">{en}</span>'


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

from case_figs import FIGURES, FX_CSS  # noqa: E402  圖改成 HTML，見 case_figs.py


def _fig_bi(fn):
    from fig_en import to_en
    def wrap():
        zh = fn()
        return f'<div class="zh">{zh}</div><div class="en">{to_en(zh)}</div>'
    return wrap


FIGURES = {k: _fig_bi(f) for k, f in FIGURES.items()}


# ── 版面 ──────────────────────────────────────────────────────

ICONS = {
    "linkedin": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9h3v10.5h-3zM6 4.3a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h2.9v1.45h.04c.4-.76 1.39-1.56 2.86-1.56 3.06 0 3.62 2.01 3.62 4.63v5.98h-3v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8v5.4H10z"/></svg>',
    "instagram": '<svg viewBox="0 0 24 24" aria-hidden="true" class="ln"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" class="dot"/></svg>',
    "threads": '<svg viewBox="0 0 24 24" aria-hidden="true" class="ln"><path d="M16.6 11.3c-.3-2.6-2-3.9-4.4-3.9-2.2 0-3.6 1-4.1 2.4M16.6 11.3c-2.9-.6-6.6-.2-6.6 2.3 0 1.4 1.3 2.2 2.8 2.1 2.6-.1 3.6-2 3.8-4.4zM16.6 11.3c2.1.5 3.4 1.8 3.4 3.6 0 3.2-3.2 5.6-8 5.6-5.2 0-8.5-3.4-8.5-8.5S6.8 3.5 12 3.5c3.9 0 6.5 1.8 7.6 4.7"/></svg>',
    "mail": '<svg viewBox="0 0 24 24" aria-hidden="true" class="ln"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
}
_SOCIAL = None


def social():
    """profile.json 的 contact：email 加上 links（LinkedIn、Threads、IG）。"""
    global _SOCIAL
    if _SOCIAL is None:
        c = json.loads(DATA.read_text(encoding="utf-8"))["contact"]
        _SOCIAL = [{"k": "mail", "zh": "Email", "en": "Email", "sub": c["email"], "href": "mailto:" + c["email"]}] + c.get("links", [])
    return _SOCIAL


def device(x, rv=False):
    """作品卡：網站放進瀏覽器框（能內嵌就放真的網站、不能就放整頁長截圖，都可以在框裡滑），
    app 放進手機框（左右滑看各個畫面）。"""
    from urllib.parse import urlparse
    frame = x.get("frame", "browser")
    if frame == "phone":
        shots = "".join(f'<img src="{IMG_UP}{esc(u)}" alt="{esc(x["zh"])} 畫面 {i + 1}" loading="lazy">'
                        for i, u in enumerate(x.get("shots", [])))
        n = len(x.get("shots", []))
        dots = "".join(f'<i{" class=on" if i == 0 else ""}></i>' for i in range(n))
        stage = (f'<button class="ph-nav ph-prev" type="button" aria-label="上一張">‹</button>'
                 f'<div class="ph"><div class="ph-strip" tabindex="0" aria-label="{esc(x["zh"])} 畫面，可以左右滑">{shots}</div></div>'
                 f'<button class="ph-nav ph-next" type="button" aria-label="下一張">›</button>'
                 f'<span class="ph-dots" aria-hidden="true">{dots}</span>'
                 '<span class="dv-hint"><span class="zh">左右滑</span><span class="en">Swipe</span></span>')
    else:
        host = urlparse(x["href"]).netloc.replace("www.", "")
        if x.get("embed"):
            view = (f'<iframe src="{esc(x["embed"])}" title="{esc(x["zh"])}" loading="lazy" '
                    'referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>')
            hint = '<span class="dv-hint"><span class="zh">可以直接操作</span><span class="en">Live, try it</span></span>'
        elif x.get("long"):
            view = (f'<div class="bw-scroll" tabindex="0"><img src="{IMG_UP}{esc(x["long"])}" '
                    f'alt="{esc(x["zh"])} 整頁畫面" loading="lazy"></div>')
            hint = '<span class="dv-hint"><span class="zh">滑動看整頁</span><span class="en">Drag to explore</span></span>'
        else:
            view = f'<img src="{IMG_UP}{esc(x["img"])}" alt="{esc(x["zh"])} 畫面" loading="lazy">'
            hint = ""
        stage = (f'<div class="bw"><div class="bw-bar"><i></i><i></i><i></i><span class="bw-url">{esc(host)}</span></div>'
                 f'<div class="bw-view">{view}</div></div>{hint}')
    return (f'<div class="dv{" rv" if rv else ""}"><div class="dv-stage dv-{frame}">{stage}</div>'
            f'<div class="dm-t"><h3>{bi(x)}</h3><p>{bi(x["note"])}</p>'
            f'<p class="dm-go"><a class="fc-go" href="{esc(x["href"])}" target="_blank" rel="noopener">'
            '<span class="zh">開新分頁 ↗</span><span class="en">Open in a new tab ↗</span></a>'
            + (f'<a class="fc-go" href="{CASE_HREF.get(x["case"], "")}"><span class="zh">看案例分析 →</span>'
               '<span class="en">Read the case →</span></a>' if x.get("case") else "")
            + '</p></div></div>')


CASE_HREF = {}  # main() 填：作品 id → 案例頁或首頁 #r-id


def link_cards(cls="lk"):
    return f'<ul class="{cls}">' + "".join(
        f'<li><a href="{esc(x["href"])}"' + ("" if x["href"].startswith("mailto:") else ' target="_blank" rel="noopener"')
        + f'>{ICONS.get(x["k"], "")}<span class="lk-t">{bi(x)}</span><span class="lk-s">{esc(x["sub"])}</span>'
        '<span class="lk-go" aria-hidden="true">↗</span></a></li>' for x in social() if x["k"] != "mail") + "</ul>"


def slip_side(email, up=""):
    """點單右邊的空白放信箱和帳號（她 2026-12-18）；窄螢幕排到點單下面。"""
    return (f'<div class="slp">{postcard_html(email, esc, up)}<div class="slp-s">'
            f'<p class="slp-k"><span class="zh">不想填單，直接寫信也可以</span><span class="en">Or just email me</span></p>'
            f'<a class="slp-m" href="mailto:{esc(email)}">{esc(email).replace("@", "<wbr>@")}</a>'
            f'<p class="slp-k slp-k2"><span class="zh">其他找得到我的地方</span><span class="en">Elsewhere</span></p>'
            f'{link_cards("lk lk-col")}</div></div>')


def shell(*, title, desc, body, depth=0, now=None, cases=(), cur=None, title_en=None, desc_en=None, ld=""):
    up = "../" * depth
    title_en = title_en or title
    desc_en = desc_en or desc
    case_links = "".join(
        f'<li><a href="{up}case/{c["id"]}.html"'
        + (' aria-current="page"' if c["id"] == cur else "") + '>'
        f'<span class="zh">{esc(t(c.get("short", c["title"]), "zh"))}</span>'
        f'<span class="en">{esc(t(c.get("short", c["title"]), "en"))}</span>'
        + (f'<small class="mc-k">{bi(c["kicker"])}</small>' if c.get("kicker") else "") + '</a></li>' for c in list(cases)[:4])
    if len(cases) > 4:
        case_links += (f'<li><a href="{up}index.html#rest"><span class="zh">另外 {len(cases) - 4} 件案例，和其他作品 →</span>'
                       f'<span class="en">{len(cases) - 4} more cases and other work →</span></a></li>')
    return f"""<!doctype html>
<html lang="en" data-lang="en" data-title-zh="{esc(title)}" data-title-en="{esc(title_en)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title_en)}</title>
<meta name="description" content="{esc(desc_en)}">
<meta name="robots" content="{ROBOTS if LIVE else 'noindex, nofollow'}">
<meta name="author" content="Fu Sheng-Lan (Celine Fu, 傅聖嵐)">
<meta property="og:type" content="website"><meta property="og:site_name" content="Fu Sheng-Lan">
<meta property="og:title" content="{esc(title_en)}"><meta property="og:description" content="{esc(desc_en)}">
<meta name="twitter:card" content="summary">
<!--canonical-->{ld}
<link rel="icon" href="{up}img/icon.svg" type="image/svg+xml">
<link rel="alternate icon" href="{up}img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="{up}img/icon-180.png">
<meta name="theme-color" content="#15140f">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
<style>{CSS}{FX_CSS}</style>
<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add("emb")</script>
<style>.emb .bar,.emb .foot,.emb .ld,.emb .prog,.emb .skip,.emb [class^="msc-"],.emb .pill-nav,.emb .fab,.emb .stp,.emb .stay{{display:none!important}}.emb body{{padding-top:0!important}}</style>
<!-- 載入畫面拿掉（2026-12-18）：靜態頁不需要等，HR 第一次進站會多等快一秒 -->
{GA_SNIPPET if LIVE else ""}
</head>
<body>
<a class="skip" href="#main"><span class="zh">跳到主要內容</span><span class="en">Skip to content</span></a>
<div class="prog" id="prog"></div>
<div class="ld" id="ld" aria-hidden="true"><div class="ld-in">
  <span class="ld-n">傅聖嵐</span><span class="ld-e">CELINE FU</span>
  <span class="ld-bar"><i></i></span><span class="ld-t"><span class="zh">作品整理中</span><span class="en">Loading the work</span></span>
</div></div>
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
  <button type="button" class="menu-x" id="menuX" aria-label="關閉選單">×</button>
  <div class="wrap menu-in">
    <div class="menu-col">
      <p class="menu-h"><span class="zh">精選案例</span><span class="en">Selected cases</span></p>
      <ol class="menu-cases">{case_links}</ol>
    </div>
    <div class="menu-col menu-col-2">
      <p class="menu-h"><span class="zh">其他頁面</span><span class="en">More pages</span></p>
      <ul class="menu-list">
        <li><a href="{up}marketing.html"><span class="zh">行銷、公關與社群</span><span class="en">Marketing, PR and social</span></a></li>
        <li><a href="{up}design.html"><span class="zh">設計與攝影</span><span class="en">Design and photography</span></a></li>
        <li><a href="{up}gallery.html"><span class="zh">單位與作品牆</span><span class="en">Gallery</span></a></li>
        <li><a href="{up}blog/"><span class="zh">分析筆記與文章</span><span class="en">Analysis and writing</span></a></li>
      </ul>
      <p class="menu-h menu-h2"><span class="zh">首頁段落</span><span class="en">On the home page</span></p>
      <ul class="menu-list">
        <li><a href="{up}index.html#about"><span class="zh">關於我</span><span class="en">About</span></a></li>
        <li><a href="{up}index.html#demos"><span class="zh">可以點開的作品</span><span class="en">Live demos</span></a></li>
        <li><a href="{up}index.html#contact"><span class="zh">聯絡與履歷</span><span class="en">Contact and résumé</span></a></li>
      </ul>
    </div>
  </div>
</div>
{body}
<nav class="pill" aria-label="快速導覽">
  <a href="{up}index.html#featured" data-s="featured"><span class="zh">案例</span><span class="en">Cases</span></a>
  <a href="{up}index.html#about" data-s="about"><span class="zh">關於</span><span class="en">About</span></a>
  <a href="{up}index.html#demos" data-s="demos"><span class="zh">作品</span><span class="en">Work</span></a>
  <a href="{up}index.html#contact" data-s="contact"><span class="zh">聯絡</span><span class="en">Contact</span></a>
</nav>
<div class="fab" aria-label="捲動">
  <button type="button" id="toTop" title="回到最上面" aria-label="回到最上面"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg></button>
  <button type="button" id="toEnd" title="到最下面" aria-label="到最下面"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg></button>
</div>
{SCRUB_HTML}
<div class="lb" id="lb" hidden><img alt=""><p class="lb-c"></p>
  <button type="button" class="lb-x" aria-label="關閉">×</button>
  <button type="button" class="lb-n lb-p" aria-label="上一張"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg></button>
  <button type="button" class="lb-n lb-f" aria-label="下一張"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg></button></div>
<footer class="wrap foot" id="end">
  <p class="foot-links">
    <a href="{up}index.html"><span class="zh">首頁</span><span class="en">Home</span></a>　·
    <a href="{up}blog/"><span class="zh">分析筆記與文章</span><span class="en">Analysis and writing</span></a>　·
    <a href="{up}design.html"><span class="zh">設計與攝影</span><span class="en">Design and photography</span></a>　·
    <a href="https://afortunadofu-bot.github.io/celinefubrandpage/"><span class="zh">小數據所</span><span class="en">Small Data Office</span></a>
  </p>
  <p class="foot-soc">{"".join(f'<a href="{esc(x["href"])}"' + ("" if x["href"].startswith("mailto:") else ' target="_blank" rel="noopener"') + f' aria-label="{esc(x["zh"])}" title="{esc(x["zh"])}">{ICONS.get(x["k"], "")}</a>' for x in social() if x["sub"] != "@dayscount")}</p>
  {stay_html()}
  <p class="foot-note">© {now:%Y} Celine Fu</p>
</footer>
<script>
(function () {{
  var root = document.documentElement;
  // Loading：載入完或 1.2 秒就收起來
  if (root.classList.contains("ld-on")) {{
    var t0 = Date.now(), done = function () {{
      if (root.classList.contains("ld-done")) return;
      setTimeout(function () {{ root.classList.add("ld-done");
        setTimeout(function () {{ root.classList.remove("ld-on", "ld-done"); }}, 320); }}, Math.max(0, 350 - (Date.now() - t0)));
      try {{ sessionStorage.setItem("fsl-ld", "1"); }} catch (e) {{}}
    }};
    addEventListener("DOMContentLoaded", done); setTimeout(done, 700);
  }}
  // 手機框：箭頭、圓點、滑鼠拖曳（桌機滑鼠沒辦法橫向捲）
  document.querySelectorAll(".ph-strip").forEach(function (st) {{
    var stg = st.closest(".dv-stage"), dots = stg.querySelectorAll(".ph-dots i");
    function go(d) {{ var w = st.clientWidth, n = Math.round(st.scrollLeft / w) + d, m = Math.round(st.scrollWidth / w) - 1;
      st.scrollTo({{ left: Math.max(0, Math.min(m, n < 0 ? m : n > m ? 0 : n)) * w, behavior: "smooth" }}); }}
    var p = stg.querySelector(".ph-prev"), nx = stg.querySelector(".ph-next");
    if (p) p.addEventListener("click", function () {{ go(-1); }});
    if (nx) nx.addEventListener("click", function () {{ go(1); }});
    st.addEventListener("scroll", function () {{ var i = Math.round(st.scrollLeft / st.clientWidth);
      dots.forEach(function (d, j) {{ d.classList.toggle("on", i === j); }}); }}, {{ passive: true }});
    st.addEventListener("keydown", function (e) {{ if (e.key === "ArrowRight") {{ go(1); e.preventDefault(); }} if (e.key === "ArrowLeft") {{ go(-1); e.preventDefault(); }} }});
    var x0 = null, s0 = 0, moved = 0;
    st.addEventListener("pointerdown", function (e) {{ if (e.pointerType !== "mouse") return; x0 = e.clientX; s0 = st.scrollLeft; moved = 0; st.classList.add("drag"); st.setPointerCapture(e.pointerId); }});
    st.addEventListener("pointermove", function (e) {{ if (x0 === null) return; moved = e.clientX - x0; st.scrollLeft = s0 - moved; }});
    function up() {{ if (x0 === null) return; x0 = null;
      var w = st.clientWidth, i = Math.round(s0 / w) + (moved < -30 ? 1 : moved > 30 ? -1 : 0);
      st.scrollTo({{ left: Math.max(0, Math.min(st.scrollWidth - w, i * w)), behavior: "smooth" }});
      setTimeout(function () {{ st.classList.remove("drag"); }}, 450); }}
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
  }});
  // 手機框：每 3 秒換下一張畫面
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {{
    document.querySelectorAll(".ph-strip").forEach(function (st) {{
      var vis = false, hold = false;
      new IntersectionObserver(function (es) {{ vis = es[0].isIntersecting; }}).observe(st);
      ["pointerenter", "touchstart", "focus"].forEach(function (ev) {{ st.addEventListener(ev, function () {{ hold = true; }}, {{ passive: true }}); }});
      st.addEventListener("pointerleave", function () {{ hold = false; }});
      setInterval(function () {{
        if (!vis || hold) return;
        var w = st.clientWidth, n = Math.round(st.scrollLeft / w) + 1;
        st.scrollTo({{ left: (n * w >= st.scrollWidth - 2) ? 0 : n * w, behavior: "smooth" }});
      }}, 3000);
    }});
  }}
  // 底部膠囊：跟著捲到哪一區亮起來
  var pills = document.querySelectorAll(".pill a[data-s]");
  if (pills.length && "IntersectionObserver" in window) {{
    var io = new IntersectionObserver(function (es) {{
      es.forEach(function (e) {{ if (e.isIntersecting) pills.forEach(function (a) {{ a.classList.toggle("on", a.dataset.s === e.target.id); }}); }});
    }}, {{ rootMargin: "-45% 0px -50% 0px" }});
    pills.forEach(function (a) {{ var el = document.getElementById(a.dataset.s); if (el) io.observe(el); }});
  }}
  // 預設英文；只有自己按過語言才記住（換新的 key，舊的「中文」記錄不再沿用）
  function setLang(l, save) {{
    root.dataset.lang = l; root.lang = (l === "en") ? "en" : "zh-Hant";
    var tt = root.getAttribute(l === "en" ? "data-title-en" : "data-title-zh"); if (tt) document.title = tt;
    if (save) try {{ localStorage.setItem("fsl-lang2", l); }} catch (e) {{}}
    document.querySelectorAll(".lang").forEach(function (b) {{
      b.classList.toggle("on", b.dataset.set === l);
    }});
  }}
  try {{ setLang(localStorage.getItem("fsl-lang2") || "en"); }} catch (e) {{ setLang("en"); }}
  // 英文模式下，點到分析筆記的連結改去 work/en/ 的英文版
  document.addEventListener("click", function (e) {{
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || root.dataset.lang !== "en") return;
    var m = a.getAttribute("href").match(/^(.*work\\/)(?!en\\/)([\\w-]*\\.html)?(#.*)?$/);
    if (m) a.setAttribute("href", m[1] + "en/" + (m[2] || "") + (m[3] || ""));
  }}, true);
  document.querySelectorAll(".lang").forEach(function (b) {{
    b.addEventListener("click", function () {{
      // 切語言後字數不同、版面高度會變：記住畫面上方那一塊，切完捲回同一個位置（嵐 2026-12-21：點一下就跑了）
      var el = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight * .3, 220)), top0 = 0;
      if (el && el.closest("header")) el = null;
      while (el && el.closest(".zh,.en")) el = el.closest(".zh,.en").parentElement;
      if (el === document.body || el === document.documentElement || scrollY < 40) el = null;
      if (el) top0 = el.getBoundingClientRect().top;
      setLang(b.dataset.set, true);
      if (el && el.isConnected && el.offsetParent !== null) {{
        var R = document.documentElement, sb = R.style.scrollBehavior; R.style.scrollBehavior = "auto";
        scrollBy(0, el.getBoundingClientRect().top - top0); R.style.scrollBehavior = sb;
      }}
    }});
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
  document.querySelectorAll(".shots img, .dkx-s img, .pg-lead img").forEach(function (im) {{
    im.tabIndex = 0; im.setAttribute("role", "button");
    im.addEventListener("click", function () {{ lb.classList.toggle("lb-aq", !!im.closest(".dkx-s")); }});
    im.setAttribute("aria-label", "放大：" + (im.alt || "圖片"));
    function open() {{
      grp = [].slice.call(im.closest(".pg") ? im.closest(".pg").querySelectorAll(".pg-ch img") : im.closest(".shots, .dkx-s").querySelectorAll("img"));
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
  menu.addEventListener("click", function (e) {{ if (e.target.closest("a") || e.target === menu) setMenu(false); }});
  document.getElementById("menuX").addEventListener("click", function () {{ setMenu(false); burger.focus(); }});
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
  // 其他案例與作品：一開始停在「專案交付」、只露 5 件（她 2026-12-17：全部攤開太長）；按「顯示全部」才整串展開
  var moreBtn = document.querySelector("#rest .rows-more"), rowsBox = document.querySelector("#rest .rows");
  function cut() {{
    if (!rowsBox || !moreBtn) return;
    var m = [].filter.call(rows, function (r) {{ return !r.hidden; }}), lim = rowsBox.classList.contains("open") ? 1e9 : 5;
    m.forEach(function (r, i) {{ r.classList.toggle("row-cut", i >= lim); }});
    moreBtn.hidden = m.length <= lim;
    moreBtn.querySelector(".zh").textContent = "顯示全部 " + m.length + " 件"; moreBtn.querySelector(".en").textContent = "Show all " + m.length;
  }}
  if (rowsBox) rowsBox.classList.add("all");
  if (moreBtn) moreBtn.addEventListener("click", function () {{ rowsBox.classList.add("open"); cut(); }});
  chips.forEach(function (c) {{ c.addEventListener("click", function () {{ if (rowsBox) rowsBox.classList.remove("open"); cut(); }}); }});
  if (location.hash.indexOf("#r-") === 0 && rowsBox) {{ rowsBox.classList.add("open"); cut(); }}
  else {{ var c0 = document.querySelector('.chip[data-cap="delivery"]'); if (c0) c0.click(); else cut(); }}
  addEventListener("hashchange", function () {{
    if (location.hash.indexOf("#r-") !== 0) return; var r = document.getElementById(location.hash.slice(1));
    if (!r || r.tagName !== "DETAILS") return;
    if (r.hidden) {{ var a = document.querySelector('.chip[data-cap="all"]'); if (a) a.click(); }}
    if (rowsBox) {{ rowsBox.classList.add("open"); cut(); }} r.open = true; r.scrollIntoView({{block: "start"}});
  }});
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
{EGG}{STAMP}
{mascot(up + IMG_UP + "img/mascot/")}
{BACK_JS}
</body></html>"""


def when(w, orgs):
    """專案時間：profile.json 的 work 有寫 period 就用它（自己做的專案從 git 紀錄查得到起訖），
    沒寫就退回那個單位的任職期間——專案一定落在那段時間裡，不會寫錯，只是比較粗。"""
    return w.get("period") or orgs[w["org"]]["period"]


def case_page(w, d, orgs, caps, prev_next, now, featured_all=()):
    org = orgs[w["org"]]
    chain_all = w.get("chain", [])
    used = {m for c in chain_all for m in c.get("media", [])}
    kinds = [f["kind"] for f in w.get("figures", [])] or (
        [w["figure"]["kind"]] if w.get("figure") else [])
    caps_f = [((f["cap"], f.get("cap_en", f["cap"])) if f.get("cap") else None) for f in w.get("figures", [])] or [None] * len(kinds)

    def one_img(im):
        return (f'<figure><img src="{IMG_UP}{esc(im["src"])}" alt="{esc(t(im, "zh"))}" loading="lazy">'
                f'<figcaption>{bi(im)}</figcaption></figure>')

    def one_fig(i):
        hint = ""
        cap = caps_f[i]
        return (f'<div class="figwrap">{hint}{FIGURES[kinds[i]]()}'
                + (f'<p class="figcap"><span class="zh">{esc(cap[0])}</span><span class="en">{esc(cap[1])}</span></p>' if cap else "") + "</div>")

    def media(refs):
        ims = [w["images"][int(r[4:])] for r in refs if r.startswith("img:")]
        out = (f'<div class="shots shots-{min(len(ims), 3)}">{"".join(one_img(x) for x in ims)}</div>') if ims else ""
        out += "".join(one_fig(int(r[4:])) for r in refs if r.startswith("fig:"))
        return f'<div class="cz-media">{out}</div>' if out else ""

    rest_imgs = [im for i, im in enumerate(w.get("images", [])) if f"img:{i}" not in used]
    imgs = (f'<div class="shots shots-{min(len(rest_imgs), 3)}">{"".join(one_img(x) for x in rest_imgs)}</div>'
            if rest_imgs else "")
    imgs += "".join(one_fig(i) for i in range(len(kinds)) if f"fig:{i}" not in used)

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
        he = tb.get("head_en", tb["head"])
        head = "".join(f'<th><span class="zh">{esc(h)}</span><span class="en">{esc(e)}</span></th>' for h, e in zip(tb["head"], he))
        re_ = tb.get("rows_en", tb["rows"])
        body = "".join("<tr>" + "".join(f'<td><span class="zh">{esc(c)}</span><span class="en">{esc(e)}</span></td>' if c != e
                                         else f"<td>{esc(c)}</td>" for c, e in zip(row, rowe)) + "</tr>"
                       for row, rowe in zip(tb["rows"], re_))
        table = (f'<figure class="doc"><table class="doc-t"><thead><tr>{head}</tr></thead>'
                 f'<tbody>{body}</tbody></table>'
                 f'<figcaption>{bi(tb["caption"])}</figcaption></figure>')

    figs_block = ""
    if imgs or table:
        figs_block = ('<section class="cs-figs rv"><p class="dkxs-h"><span class="zh">圖和資料</span>'
                      '<span class="en">Charts and data</span></p>' + imgs + table + '</section>')
    stats = "".join(
        f'<div class="nb-c"><span class="nb-v"'
        + (f' data-live="{s["live"]}"' if s.get("live") else "")
        + f'>{num_bi(s)}</span>{bi(s, cls="nb-l")}</div>'
        for s in w.get("stats", []))

    def sec(key):
        return [c for c in chain_all if c.get("sec", "step") == key]

    def head(n_zh, n_en, lab):
        return (f'<div class="cz-hd"><span class="cz-lab">{lab}</span>'
                f'<h2><span class="zh">{n_zh}</span><span class="en">{n_en}</span></h2></div>')

    bg = sec("bg")
    bg_html = ""
    if bg:
        paras = "".join(
            (f'<h3>{bi(c["k"])}</h3>' if len(bg) > 1 else "") + f'<p>{bi(c["v"])}</p>' + media(c.get("media", []))
            for c in bg)
        bg_html = f'<section class="cz cz-bg rv">{head("背景", "Background", "BACKGROUND")}<div class="cz-body">{paras}</div></section>'

    chs = w.get("challenges") or [{"k": c["k"], "v": c["v"]} for c in sec("ch")]
    ch_html = ""
    if chs:
        cards = "".join(
            f'<li class="cz-c"><span class="cz-cn">{i:02d}</span><h3>{bi(c["k"])}</h3><p>{bi(c["v"])}</p></li>'
            for i, c in enumerate(chs, 1))
        ch_html = (f'<section class="cz cz-ch rv">{head("挑戰", "Challenges", "CHALLENGES")}'
                   f'<ol class="cz-cards cz-n{min(len(chs), 4)}">{cards}</ol></section>')

    steps = sec("step")
    st_html = ""
    if steps:
        items = "".join(
            f'<li class="cz-st rv"><span class="cz-sn">STEP {i}</span>'
            f'<h3>{bi(c["k"])}</h3><p>{bi(c["v"])}</p>{media(c.get("media", []))}</li>'
            for i, c in enumerate(steps, 1))
        st_html = f'<section class="cz cz-steps">{head("過程", "Process", "PROCESS")}<ol class="cz-sts">{items}</ol></section>'

    res = sec("res")
    ext = sec("ext")
    res_html = ""
    if res or stats:
        body_r = "".join(f'<p class="cz-rl">{bi(c["v"])}</p>' + media(c.get("media", [])) for c in res)
        body_r += "".join(f'<div class="cz-ext"><h3>{bi(c["k"])}</h3><p>{bi(c["v"])}</p>{media(c.get("media", []))}</div>' for c in ext)
        res_html = (f'<section class="cz cz-res rv">{head("結果", "Outcome", "OUTCOME")}'
                    f'<div class="nb cs-nb">{stats}</div>{body_r}</section>')

    tool_names = "、".join(r["k"] for r in w.get("tools", []))
    tool_names_en = ", ".join(r.get("k_en", r["k"]) for r in w.get("tools", []))
    cap_tags = "".join(f'<span class="tag">{bi(caps[c])}</span>' for c in w["caps"] if c in caps)
    meta = (
        '<section class="cz-meta rv"><dl>'
        f'<div><dt><span class="zh">公司</span><span class="en">Company</span></dt><dd>{bi(org)}</dd></div>'
        f'<div><dt><span class="zh">角色</span><span class="en">Role</span></dt><dd>{bi(org["role"])}</dd></div>'
        f'<div><dt><span class="zh">時間</span><span class="en">Timeline</span></dt><dd>{esc(when(w, orgs))}</dd></div>'
        f'<div><dt><span class="zh">負責範圍</span><span class="en">Scope</span></dt><dd class="cz-tags">{cap_tags}</dd></div>'
        + (f'<div class="cz-wide"><dt><span class="zh">技能</span><span class="en">Skills</span></dt><dd class="cz-sk">'
           + "".join(f'<span class="sk">{sk(x)}</span>' for x in w.get("skills", [])) + '</dd></div>' if w.get("skills") else "")
        + (f'<div class="cz-wide"><dt><span class="zh">做法</span><span class="en">Methods</span></dt><dd><span class="zh">{esc(tool_names)}</span><span class="en">{esc(tool_names_en)}</span></dd></div>' if tool_names else "")
        + '</dl></section>')

    skills = ""
    if w.get("skills"):
        chips = "".join(f'<span class="sk">{sk(s)}</span>' for s in w["skills"])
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
        rows_t = "".join(f'<tr><th scope="row">{esc_bi(r, "k")}</th>'
                         f'<td>{esc_bi(r)}</td></tr>' for r in w["tools"])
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
    <div class="cx-big"><span class="cx-v"{live_big}>{num_bi(w["big"])}</span>{bi(w["big"], cls="cx-bl")}</div>
  </div>
</section>
<main class="wrap case" id="main">
  {meta}
  {bg_html}
  {ch_html}
  {st_html}
  {figs_block}
  {decks}
  {res_html}
  <div class="rv">{notes_html(w["id"], "../")}{tools}{cta}{links}</div>
</main>
<nav class="cx-pn"><div class="cx-pn-in">{''.join(nav)}</div></nav>
<script>{HOME_JS}</script>"""
    return shell(title=f'案例｜{t(w["title"], "zh")}', title_en=f'{t(w["title"], "en")} | Fu Sheng-Lan',
                 desc=t(w["result"], "zh"), desc_en=t(w["result"], "en"), body=body, depth=1, now=now, cases=featured_all,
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


def num_bi(o, key="v"):
    """數字欄位：有 v_en（例如「9,000 萬」→ NT$90M）就中英各一份。"""
    en = o.get(key + "_en")
    z = count_num(o[key])
    return z if not en else f'<span class="zh">{z}</span><span class="en">{esc(en)}</span>'


def esc_bi(o, key="v"):
    en = o.get(key + "_en")
    return esc(o[key]) if not en else f'<span class="zh">{esc(o[key])}</span><span class="en">{esc(en)}</span>'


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


def _wan_en(v):
    """「132 萬」→「1.32M」、「59.4 萬」→「594K」、「1 萬倍」→「10,000×」，英文版用。"""
    import re as _re
    def one(m):
        n = float(m.group(1)) * 10000
        return f"{n / 1e6:.3g}M" if n >= 1e6 else f"{n / 1e3:.3g}K"
    v = v.replace("1 萬倍", "10,000×")
    return _re.sub(r"(\d+(?:\.\d+)?)\s*萬", one, _re.sub(r"(\d+)–(\d+) 萬", lambda m: f"{m.group(1)}0K–{m.group(2)}0K", v))


def _vbi(v):
    en = _wan_en(v)
    return esc(v) if en == v else f'<span class="zh">{esc(v)}</span><span class="en">{esc(en)}</span>'


def threads_block(th, up):
    """Threads 流量區塊：只放在私人作品庫（build_archive.py 呼叫），首頁不放。"""
    if not th:
        return ""
    cols = "".join(
        f'<div class="th-c rv"><p class="th-p">{esc(c["period"])}</p><h3>{bi(c)}</h3>'
        '<div class="th-n">' + "".join(f'<div><span class="th-v">{_vbi(x["v"])}</span>{bi(x, cls="th-l")}</div>' for x in c["stats"]) + '</div>'
        '<ul>' + "".join(f'<li>{bi(x)}</li>' for x in c["items"]) + '</ul></div>'
        for c in th["cols"])
    shots = "".join(f'<figure><img src="{up}{esc(x["img"])}" alt="{esc(x["zh"])}" loading="lazy"><figcaption>{bi(x)}</figcaption></figure>'
                    for x in th["shots"])
    pr = "".join(f'<div class="th-pr-i"><span class="th-pv">{_vbi(x["v"])}</span>{bi(x, cls="th-pl")}</div>' for x in th.get("pr", []))
    src = th.get("src")
    src_html = (f'<p class="th-src">{bi(src)} ' + "".join(f'<a href="{esc(k["href"])}" target="_blank" rel="noopener">{bi(k)} ↗</a>' for k in src["links"]) + '</p>') if src else ""
    return (f'<section class="blk ar-th" id="threads"><div class="bh"><h2>{bi(th["title"])}</h2>'
               f'<p class="bn">{bi(th["note"])}</p></div><div class="th-pr rv">{pr}</div><div class="th-g">{cols}</div>'
               f'<div class="shots th-s">{shots}</div>'
               + (f'<div class="th-lab rv"><div class="shots th-lab-i"><figure><img src="{up}{esc(th["lab"]["img"])}" alt="{esc(th["lab"]["zh"])}" loading="lazy"></figure></div>'
                  f'<div><h3>{bi(th["lab"])}</h3><p>{bi(th["lab"]["note"])}</p></div></div>' if th.get("lab") else "")
               + f'<a class="fc-go th-go" href="{esc(th["href"])}" target="_blank" rel="noopener">'
               '<span class="zh">到 Threads 看帳號 ↗</span><span class="en">See the account on Threads ↗</span></a>' + src_html + '</section>')



def archive_gate():
    """首頁隱藏入口：把私人作品庫的網址用暗號加密（PBKDF2-SHA256 → AES-GCM），頁面原始碼只有密文。
    暗號和網址放在 9私/履歷/archive_pass.txt、archive_url.txt（不在任何 repo 裡）；
    同一組暗號和網址只加密一次，存在 archive_gate.json，避免每次建置都改動首頁。"""
    import base64, hashlib, os
    base = Path("C:/Users/user/Desktop/工作/9私/履歷")
    try:
        pw = (base / "archive_pass.txt").read_text(encoding="utf-8").strip()
        url = (base / "archive_url.txt").read_text(encoding="utf-8").strip()
    except OSError:
        return ""
    if not pw or not url:
        return ""
    tag = hashlib.sha256((pw + chr(10) + url).encode()).hexdigest()
    cache = base / "archive_gate.json"
    try:
        c = json.loads(cache.read_text(encoding="utf-8"))
        if c.get("tag") == tag:
            return c["blob"]
    except (OSError, ValueError):
        pass
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    salt, iv = os.urandom(16), os.urandom(12)
    key = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, 250000, 32)
    blob = base64.b64encode(salt + iv + AESGCM(key).encrypt(iv, url.encode(), None)).decode()
    cache.write_text(json.dumps({"tag": tag, "blob": blob}), encoding="utf-8")
    return blob

def home(d, orgs, caps, featured, rest, now):
    def num_cell(h):
        v = f'<span class="nb-v">{num_bi(h, "value")}</span>'
        if h.get("why"):  # 2026-12-18 她要：點一下或滑鼠移上去，說這個數字厲害在哪
            w = f'<span class="nb-why" role="tooltip">{bi(h["why"])}</span><span class="nb-i" aria-hidden="true">?</span>'
            return (f'<div class="nb-c nb-has" tabindex="0" role="button" aria-expanded="false">'
                    f'{v}{bi(h, cls="nb-l")}{bi(h["note"], cls="nb-n")}{w}</div>')
        return f'<div class="nb-c">{v}{bi(h, cls="nb-l")}{bi(h["note"], cls="nb-n")}</div>'
    nums = "".join(num_cell(h) for h in d["headline"])
    marquee = "".join(f'<span>{esc(t(c, "en").upper())}</span>' for c in d["caps"]) * 2

    cards = []
    big4, more = featured[:4], featured[4:]
    for i, w in enumerate(big4):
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
          <p class="fc-big"><b>{esc_bi(w["big"])}</b>{bi(w["big"], cls="fc-big-l")}</p>
          <p class="fc-r">{bi(w["result"])}</p>
          <p class="fc-sk">{skj(w.get("skills", [])[:4])}</p>
          <span class="fc-go"><span class="zh">看這個案例 →</span><span class="en">Read the case →</span></span>
        </div>
      </a>""")

    minis = "".join(
        f'<a class="mc rv" href="case/{esc(w["id"])}.html"><p class="kicker">{bi(w["kicker"])}</p>'
        f'<h3>{bi(w["title"])}</h3><p class="mc-big"><b>{esc_bi(w["big"])}</b>{bi(w["big"], cls="mc-l")}</p>'
        f'<span class="fc-go"><span class="zh">看這個案例 →</span><span class="en">Read the case →</span></span></a>'
        for w in more)

    demos = "".join(device(x, rv=True) for x in d.get("demos", []))
    teaser_imgs = [it for s in d.get("design", {}).get("sections", []) for it in s["items"]]
    pick = [x for x in teaser_imgs if x["img"].rsplit("/", 1)[1] in ("p03.jpg", "p02.jpg")]
    pick.sort(key=lambda x: x["img"].endswith("p02.jpg"))
    ph = d.get("photos", [])
    tz = lambda xs, href: "".join(f'<a href="{href}"><figure><img src="{IMG_UP}{esc(x["img"])}" alt="{esc(x["zh"])}" loading="lazy">'
                                  f'<figcaption>{bi(x)}</figcaption></figure></a>' for x in xs)
    ph_best = [x for k in PHOTO_BEST[:3] for x in ph if x["img"].endswith(f"/{k}.jpg")]
    from PIL import Image as _Im
    def tzp(xs):
        # 照片照原比例並排：寬度跟長寬比成正比，同一列等高，不裁到人
        out = ""
        for x in xs:
            with _Im.open(SITE / x["img"]) as im:
                r = im.width / im.height
            out += (f'<a href="photo.html" style="flex:{r:.3f} 1 0"><figure><img src="{IMG_UP}{esc(x["img"])}" alt="{esc(x["zh"])}" '
                    f'width="{round(r * 1000)}" height="1000" loading="lazy"><figcaption>{bi(x)}</figcaption></figure></a>')
        return out
    teaser = (f'<div class="tz-d">{tz(pick, "design.html")}</div>'
              f'<div class="tz-p">{tzp(ph_best)}</div>')

    cv = d.get("resume", {})
    ab = d.get("about", {"lede": {"zh": "", "en": ""}, "rows": []})
    extras = "".join(
        f'<li><span class="ex-k">{bi(x["kind"])}</span>'
        f'<span class="ex-o">{bi(x)}</span><span class="ex-r">{bi(x["role"])}'
        + (f'<i>{esc(x["period"])}</i>' if x.get("period") else "")
        + f'</span>{bi(x["note"], cls="ex-n")}</li>' for x in d.get("extras", []))


    # 其他案例與作品：精選以外的全部放在一起，一行一件，點開看細節。
    # 有獨立頁（案例頁或分析筆記）的標出來，展開後第一個連結就是那一頁。
    sar = (("s", "當時的狀況", "Situation"), ("a", "我做了什麼", "What I did"), ("r", "結果", "Result"))
    pool = list(more) + list(rest)
    def row(i, w):
        page = f'case/{w["id"]}.html' if w.get("featured") else (NOTES[w["id"]][0][0] if w["id"] in NOTES else "")
        badge = ('<span class="row-pg" title="有完整一頁" aria-label="有完整一頁">↗</span>' if page else "")
        go = (f'<p class="row-go"><a href="{page}"><span class="zh">看完整一頁 →</span><span class="en">Full page →</span></a></p>'
              if w.get("featured") else "")
        label = w.get("name") or w["title"]
        return (f'<details class="row{" row-more" if i >= 8 else ""}" id="r-{w["id"]}" data-caps="{" ".join(w["caps"])}"><summary>'
                f'<div class="row-m">{bi(label, cls="row-t")}{badge}'
                f'<span class="row-o">{bi(orgs[w["org"]])}<span class="row-p">{esc(when(w, orgs))}</span></span></div>'
                '<span class="row-x" aria-hidden="true"></span></summary><div class="row-d">'
                + (f'<p class="row-sub">{bi(w["title"])}</p>' if w.get("name") else "")
                + f'<p class="row-res">{bi(w["result"])}</p>' + go + "<dl>"
                + "".join(f'<dt><span class="zh">{zh}</span><span class="en">{en}</span></dt><dd>{bi(w[k])}</dd>'
                          for k, zh, en in sar if w.get(k))
                + "</dl>" + notes_html(w["id"], "")
                + (('<p class="row-sk">' + skj(w["skills"]) + "</p>") if w.get("skills") else "")
                + (('<p class="row-l">' + " · ".join(
                    f'<a href="{esc(k["href"].replace("../", ""))}">{bi(k)}</a>'
                    for k in drop_work_links(w)) + "</p>") if drop_work_links(w) else "")
                + "</div></details>")
    rows = "".join(row(i, w) for i, w in enumerate(pool))
    chips = ['<button class="chip on" data-cap="all"><span class="zh">全部</span>'
             f'<span class="en">All</span><i>{len(pool)}</i></button>']
    for c in d["caps"]:
        n = sum(1 for w in pool if c["id"] in w["caps"])
        if n:
            chips.append(f'<button class="chip" data-cap="{c["id"]}">{bi(c)}<i>{n}</i></button>')

    def org_link(o):
        inner = bi(o)
        return f'<a href="{esc(o["url"])}" class="tl-a">{inner}</a>' if o.get("url") else inner

    tl = "".join(
        f'<li class="tl-i{" now" if o.get("current") else ""}">'
        f'<span class="tl-p">{esc(o["period"])}</span>'
        f'<span class="tl-o">{org_link(o)}</span>{bi(o["role"], cls="tl-r")}'
        f'{bi(o["note"], cls="tl-n")}'
        + (('<p class="tl-pj"><span class="tl-pjk"><span class="zh">處理過的案子</span><span class="en">Projects I handled</span></span>'
            + "".join(f'<span class="tl-pjc">{bi(x)}</span>' for x in o["projects"]) + "</p>") if o.get("projects") else "")
        + '</li>' for o in d["orgs"] if not o.get("no_tl"))  # no_tl：只掛案子用、不進「待過的地方」

    ap = "".join(f'<details class="ap2"><summary>{bi(a)}</summary><p>{bi(a["body"])}</p></details>'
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
            f'<button type="button" class="sk2{" sk-x" if k >= 8 else ""}" data-sk="{esc(s)}" aria-expanded="false">{sk(s)}'
            + (f'<i>{tally[s]}</i>' if tally[s] > 1 else "") + "</button>" for k, s in enumerate(have))
        rows_sk.append(f'<div class="skg"><h3><span class="zh">{zh}</span>'
                       f'<span class="en">{en}</span></h3>'
                       f'<div class="sks">{chips_sk}</div></div>')
    skill_all = "".join(rows_sk)
    # 手機版：九類全攤開太多、每排都被切掉，看不出重點。先放「最常用」一排（用在 3 件以上的），其他收進「顯示全部技能」
    grouped = [s for _, _, items in SKILL_GROUPS for s in items if s in tally]
    top_sk = sorted((s for s in grouped if tally[s] >= 2), key=lambda s: (-tally[s], grouped.index(s)))[:20]  # 電腦版 20 個、手機前 10 個（她 2026-12-17）
    n_sk = len(set(grouped))
    if top_sk:
        skill_all = ('<div class="sk-top"><h3><span class="zh">用得最多的</span><span class="en">Used most</span></h3><div class="sks">'
                     + "".join(f'<button type="button" class="sk2{" sk-d" if k >= 10 else ""}" data-sk="{esc(s)}" aria-expanded="false">{sk(s)}<i>{tally[s]}</i></button>' for k, s in enumerate(top_sk))
                     + '</div></div>' + skill_all)
    # 點技能 → 下面跳出「用在哪幾件」，每件連到案例頁或首頁那一列
    # 作品有分析筆記（work/*.html）時，技能一律連到筆記，不繞去案例頁：
    # 有一頁提到這個技能兩次以上，就連提到最多的那頁；都沒有就連第一份筆記。
    import re as _re
    _notes = {}

    def note(href):
        p = href.split("#")[0].lstrip("./")
        if p not in _notes:
            f = SITE / p
            if not (p.startswith("work/") and f.exists()):
                _notes[p] = None
            else:
                html = f.read_text(encoding="utf-8")
                h1 = _re.search(r"<h1>(.*?)</h1>", html, _re.S)
                f_en = SITE / "work" / "en" / f.name
                h1e = _re.search(r"<h1>(.*?)</h1>", f_en.read_text(encoding="utf-8"), _re.S) if f_en.exists() else None
                body = _re.sub(r"<(script|style)\b.*?</\1>|<[^>]+>", " ", html, flags=_re.S)
                strip = lambda x: _re.sub(r"<[^>]+>", "", x.group(1)).strip() if x else ""
                sub = _re.search(r'<p class="sub">(.*?)</p>', html, _re.S)
                sube = _re.search(r'<p class="sub">(.*?)</p>', f_en.read_text(encoding="utf-8"), _re.S) if f_en.exists() else None
                _notes[p] = (body, strip(h1), strip(h1e), strip(sub), strip(sube))
        return p, _notes[p]

    # 筆記裡用的是別的說法的技能，補幾個同義詞讓它找得到對的那頁
    ALIAS = {"個資合規": ["隱私", "法遵"]}

    def terms(s):
        out = [_re.sub(r"\s*\(.*?\)", "", s).strip()] + ALIAS.get(s, [])
        out += _re.findall(r"\((.*?)\)", s)
        return [x for x in out if x]

    sk_use = {}
    for w in d["work"]:
        pages = [note(l["href"]) for l in w.get("links", []) if "work/" in l.get("href", "")]
        pages = [(p, n) for p, n in pages if n]
        for s_ in w.get("skills", []):
            # 沒有一頁明顯在講這個技能，就連到這件作品的第一份筆記
            best, hit = ((pages[0][0], *pages[0][1][1:]) if pages else None), 1
            for p, (body, *meta) in pages:
                c = sum(body.count(x) for x in terms(s_))
                if c > hit:
                    best, hit = (p, *meta), c
            nm = w.get("short") or w.get("name") or w["title"]
            item = {"zh": t(nm, "zh"), "en": t(nm, "en"),
                    "r": t(w["result"], "zh")[:70], "re": t(w["result"], "en")[:90],
                    "h": CASE_HREF.get(w["id"], "#")}
            if best:
                item.update(h=best[0], zh=best[1] or item["zh"], en=best[2] or item["en"],
                            r=best[3][:70] or item["r"], re=best[4][:90] or item["re"])
            if item not in sk_use.setdefault(s_, []):
                sk_use[s_].append(item)
    sk_json = json.dumps(sk_use, ensure_ascii=False).replace("</", "<\\/")
    missing = sorted(set(tally) - {s for _, _, xs in SKILL_GROUPS for s in xs})
    assert not missing, f"技能沒分組：{missing}"
    c = d["contact"]

    certs_html = ""
    if d.get("certs"):
        certs_html = ('<section class="blk" id="certs"><div class="bh"><h2><span class="zh">證照</span><span class="en">Certifications</span></h2></div><ul class="cert-l">'
            + "".join(f'<li><img src="{IMG_UP}{esc(c["logo"])}" alt="" width="28" height="28"><div><b>{bi(c)}</b>'
                      f'<small>{esc(c["by"])} · <span class="zh">{c["date"].replace("-", " 年 ")} 月取得，效期到 {c["until"].replace("-", " 年 ")} 月</span>'
                      f'<span class="en">{c["date"]} · valid to {c["until"]}</span></small></div></li>' for c in d["certs"])
            + '</ul></section><style>.cert-l{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}'
              '.cert-l li{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border:1px solid var(--line);border-radius:6px;background:var(--card,transparent)}'
              '.cert-l img{flex:0 0 28px;margin-top:2px}.cert-l b{display:block;font-size:15px;line-height:1.4}.cert-l small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}</style>')
    body = f"""
<style>{HOME_CSS}</style>
<section class="hx">
  <div class="hx-in">
    <div class="hx-t">
      <p class="hx-k"><span class="zh">傅聖嵐</span><span class="en">FU SHENG-LAN</span>
        <span class="hx-bar">｜</span>PROJECT MANAGER · PRODUCT ANALYST</p>
      <p class="hx-w" aria-hidden="true"><span><i>CELINE</i></span><span><i>FU<b>.</b></i></span></p>
      <script>(function(){{var w=document.querySelector(".hx-w");if(!w||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var tw=document.createTreeWalker(w,NodeFilter.SHOW_TEXT),ns=[],x,k=0;while(x=tw.nextNode())ns.push(x);
ns.forEach(function(t){{var f=document.createDocumentFragment();t.textContent.split("").forEach(function(c){{var s=document.createElement("span");s.className="hx-ch";s.style.setProperty("--d",k++);s.textContent=c;f.appendChild(s);}});t.parentNode.replaceChild(f,t);}});
w.classList.add("hx-split");var R=document.documentElement,dragging=0;
function go(){{w.classList.add("hx-go");setTimeout(function(){{var tip=document.querySelector(".hx-tip");if(tip)tip.classList.add("on");}},k*35+900);
setInterval(function(){{if(dragging||document.hidden||w.getBoundingClientRect().bottom<0)return;w.classList.remove("hx-wave");void w.offsetWidth;w.classList.add("hx-wave");}},6500);}}
if(R.classList.contains("ld-on")){{var mo=new MutationObserver(function(){{if(!R.classList.contains("ld-on")||R.classList.contains("ld-done")){{mo.disconnect();go();}}}});mo.observe(R,{{attributes:true,attributeFilter:["class"]}});}}else go();
var moved=0;w.addEventListener("pointerdown",function(e){{var c=e.target.closest(".hx-ch");if(!c)return;e.preventDefault();dragging=1;w.classList.remove("hx-wave");var sx=e.clientX,sy=e.clientY;c.classList.add("drag");
var tip=document.querySelector(".hx-tip");if(tip)tip.classList.remove("on");
function mv(ev){{var dx=ev.clientX-sx,dy=ev.clientY-sy;c.style.transform="translate("+dx+"px,"+dy+"px) rotate("+(dx/12)+"deg)";}}
function up(){{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);dragging=0;c.classList.remove("drag");c.style.transform="";
if(++moved===5&&window.__eggSay)window.__eggSay("字母都被你拉過一輪了。它們會自己回家。","You've pulled the letters around. They always find their way home.");}}
addEventListener("pointermove",mv);addEventListener("pointerup",up);}});}})();</script>
      <style>.hx-w.hx-split>span{{overflow:visible}}.hx-w.hx-split i{{animation:none}}
.hx-w .hx-ch{{display:inline-block;overflow:visible;padding-bottom:0;cursor:grab;touch-action:none;transition:transform .7s cubic-bezier(.3,1.9,.45,1),color .3s;opacity:0}}
.hx-w.hx-go .hx-ch{{opacity:1;animation:hxDrop .55s calc(var(--d)*35ms) cubic-bezier(.25,1.7,.5,1) backwards}}
@keyframes hxDrop{{0%{{opacity:0;transform:translateY(-120%) rotate(-18deg) scale(.6)}}60%{{opacity:1}}}}
.hx-w.hx-go b .hx-ch{{animation:hxDot .8s calc(var(--d)*35ms + .15s) cubic-bezier(.3,1.9,.5,1) backwards,hxPulse 2.4s calc(var(--d)*35ms + 1s) ease-in-out 3}}
@keyframes hxDot{{0%{{opacity:0;transform:translateY(-300%) scale(.4)}}55%{{opacity:1;transform:translateY(0) scale(1.5)}}}}
@keyframes hxPulse{{50%{{transform:scale(1.45);filter:drop-shadow(0 0 12px var(--gold))}}}}
.hx-w.hx-wave .hx-ch{{animation:hxWave .7s calc(var(--d)*55ms) ease-in-out}}
@keyframes hxWave{{40%{{transform:translateY(-14%) rotate(-4deg);color:var(--gold)}}}}
.hx-w .hx-ch.drag{{cursor:grabbing;transition:none;position:relative;z-index:5;animation:none;color:var(--gold)}}
.hx-w .hx-ch:hover{{transform:translateY(-8%) rotate(-3deg);color:var(--gold)}}
.hx-tip{{margin:-18px 0 18px;font:500 12px "IBM Plex Mono",monospace;letter-spacing:.08em;color:var(--gold);opacity:0;transform:translateY(-4px);transition:opacity .6s,transform .6s;height:0;overflow:visible}}
.hx-tip.on{{opacity:.85;transform:none;animation:hxNudge 1.6s .6s ease-in-out 2}}
@keyframes hxNudge{{50%{{transform:translateY(-4px)}}}}
.hx-w.hx-go~.hx-c{{animation:hxFade .5s calc(var(--n,9)*35ms + .1s) both}}
.hx-w.hx-go~.hx-c .hx-hl{{animation:hxSweep .55s calc(var(--n,9)*35ms + .25s) cubic-bezier(.6,0,.2,1) both}}</style>
      <h1 class="hx-c"><span class="zh">{hl_title(d, "zh")}</span><span class="en">{hl_title(d, "en")}</span></h1>
      <p class="hx-s">{bi(d["sub"])}</p>
      <script>addEventListener("DOMContentLoaded",function(){{var a=document.getElementById("heroCt");if(!a)return;a.addEventListener("click",function(e){{
var c=document.getElementById("contact"),pc=document.getElementById("postcard");if(!c||!pc)return;e.preventDefault();
window.__jumpT=Date.now();var R=document.documentElement,sb=R.style.scrollBehavior;R.style.scrollBehavior="auto";c.scrollIntoView({{block:"start"}});R.style.scrollBehavior=sb;c.classList.remove("ct-hi");void c.offsetWidth;c.classList.add("ct-hi");history.replaceState(null,"","#contact");
var pp=pc.querySelector(".pc-p");if(pp&&window.__moShow)window.__moShow(pp);}});}});</script>
      <style>.ct-hi .ct-l{{animation:hxFade .6s ease both}}.pc-hi{{animation:pcHi 1.4s cubic-bezier(.3,1.5,.5,1)}}@keyframes pcHi{{0%{{transform:translateY(40px) rotate(-3deg);opacity:.3}}45%{{transform:translateY(-8px) rotate(1.5deg);opacity:1}}70%{{transform:rotate(-.8deg)}}}}</style>
      <dl class="hx-f">{"".join(f'<div><dt>{bi(x["k"])}</dt><dd>{(f'<a href="{x["href"]}">' + bi(x["v"]) + '</a>') if x.get("href") else bi(x["v"])}</dd></div>' for x in d.get("hero_facts", []))}</dl>
      <div class="btns hx-btns">
        <a class="btn zh" href="{esc(cv.get("zh", ""))}" download>下載履歷 PDF</a>
        <a class="btn en" href="{esc(cv.get("en", ""))}" download>Download résumé (PDF)</a>
        <a class="btn ghost" href="#contact" id="heroCt"><span class="zh">聯絡我</span><span class="en">Contact me</span></a>
        <a class="btn ghost" href="work/"><span class="zh">分析筆記 →</span><span class="en">Analysis notes →</span></a>
      </div>
    </div>
    <div class="hx-p" id="hxP"><img src="{IMG_UP}img/me-hero.jpg" alt="傅聖嵐" width="880" height="1100"></div>
    <p class="hx-s hx-s2" aria-hidden="true">{bi(d["sub"])}</p>
    <script>(function(){{var p=document.getElementById("hxP");if(!p)return;if(!("IntersectionObserver" in window)){{p.classList.add("in");return;}}
new IntersectionObserver(function(es,o){{if(es[0].isIntersecting){{p.classList.add("in");o.disconnect();}}}},{{threshold:.05}}).observe(p);
p.addEventListener("click",function(){{p.classList.toggle("tap");}});}})();</script>
  </div>
</section>
<div class="mq" aria-hidden="true"><div class="mq-t">{marquee}</div></div>
<style>
/* 電腦版收緊：字和留白縮小、精選案例兩欄、技能兩欄，一屏看得到更多 */
@media (min-width:1000px){{
  .hx-w{{font-size:clamp(68px,7.4vw,112px)}}
  .hx-in{{padding:44px 24px 68px}}
  .blk{{padding-top:44px;margin-top:44px}}
  .nb{{margin-top:8px}}
  .fcs{{grid-template-columns:1fr 1fr;gap:20px}}
  .fc{{grid-template-columns:1fr;gap:14px;align-items:start;padding:20px}}
  .fc-flip .fc-img{{order:0}}
  .fc h3{{font-size:18.5px;margin-bottom:8px}}
  .dk{{margin-top:64px;padding:60px 0 64px}}
  .dk .tl li{{padding-bottom:26px}}
  .exs-h{{margin-top:36px}}
  #skills{{display:grid;grid-template-columns:1fr 1fr;column-gap:44px;align-items:start}}
  #skills .bh{{grid-column:1/-1}}
  #skills .skg{{grid-template-columns:1fr;gap:8px;padding:14px 0}}
  #skills .skg:nth-of-type(2){{border-top:0;padding-top:4px}}
}}
</style>

<main class="wrap" id="main">
  <section class="nb rv">{nums}</section>

  <section class="blk" id="help">
    <div class="bh"><h2><span class="zh">我能幫你做什麼</span><span class="en">How I can help</span></h2>
      <p class="bn"><span class="zh">碰到下面這幾種事可以找我，每一條都附了我做過的案子。</span>
        <span class="en">Come to me with any of these. Each one links to work I've done.</span></p></div>
    <p class="swipe-h" aria-hidden="true"><span class="zh">左右滑看更多 →</span><span class="en">Swipe for more →</span></p>
    <div class="hp">{"".join(f'<a class="hp-c" href="{esc(x["href"])}"><p class="hp-k">{bi(x["k"])}</p><p class="hp-v">{bi(x["v"])}</p><span class="hp-go"><span class="zh">看做過的 →</span><span class="en">See the work →</span></span></a>' for x in d.get("help", []))}</div>
  </section>
<style>
.hp{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
.hp-c{{display:flex;flex-direction:column;gap:8px;padding:20px 22px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:inherit;text-decoration:none;transition:border-color .18s}}
.hp-c:hover{{border-color:var(--gold)}}
.hp-k{{margin:0;font-family:var(--serif);font-weight:700;font-size:18px}}
.hp-v{{margin:0;color:var(--ink-2);font-size:14.5px;line-height:1.7;flex:1}}
.hp-go{{font-size:13px;color:var(--gold-d)}}
@media (max-width:620px){{.hp{{grid-template-columns:1fr}}}}
</style>

  <section class="blk" id="featured">
    <div class="bh"><h2><span class="zh">精選案例</span><span class="en">Selected cases</span></h2>
      <p class="bn"><span class="zh">這 4 件我寫得最多：卡在哪、怎麼解、最後數字多少。</span>
        <span class="en">The four I wrote up in most detail: where it was stuck, what I did, and the numbers at the end.</span></p></div>
    <p class="swipe-h" aria-hidden="true"><span class="zh">左右滑看更多 →</span><span class="en">Swipe for more →</span></p>
    <div class="fcs">{''.join(cards)}</div>
  </section>

  <section class="blk ab" id="about">
    <div class="ab-l">
      <h2><span class="zh">關於我</span><span class="en">About</span></h2>
      <p class="ab-lede">{bi(ab["lede"])}</p>
      <p class="ab-go"><a href="https://www.linkedin.com/in/sheng-lan-fu" target="_blank" rel="noopener"><span class="zh">LinkedIn 上的完整經歷 ↗</span><span class="en">Full history on LinkedIn ↗</span></a></p>
    </div>
    <dl class="ab-r">{"".join(f'<dt>{bi(r["k"])}</dt><dd>{bi(r["v"])}</dd>' for r in ab["rows"])}</dl>
    {traits_html(bi)}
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

  {certs_html}
  <section class="blk" id="skills">
    <div class="bh"><h2><span class="zh">技能</span><span class="en">Skills</span></h2>
      <p class="bn"><span class="zh">數字是用過幾件作品，點了看是哪幾件。</span>
        <span class="en">The number shows how many projects use each skill. Tap one to see which.</span></p></div>
    {skill_all}
    <div class="sku" id="sku" hidden></div>
    <button type="button" class="rows-more sk-more" onclick="this.parentNode.classList.add('sk-all');this.remove()"><span class="zh">展開全部技能</span><span class="en">Show all skills</span></button>
  </section>
<style>#skills:not(.sk-all) .sk-x{{display:none}}@media (max-width:620px){{#skills .sk-top .sk-d{{display:none}}}}
#skills .sk-top{{display:block;margin:0 0 8px}}#skills .sk-top h3{{font-size:13px;letter-spacing:.08em;color:var(--accent);margin:0 0 10px}}
#skills .sk-top .sks{{-webkit-mask-image:none;mask-image:none;padding-right:0;margin-right:0;flex-wrap:wrap!important;overflow:visible}}#skills .sk-top .sk2{{font-size:14.5px;padding:7px 13px}}
#skills:not(.sk-all) .skg{{display:none!important}}#skills.sk-all .sk-top{{display:none}}
#skills.sk-all .skg{{animation:hxFade .45s both}}.sk-more{{grid-column:1/-1;justify-self:start}}
button.sk2{{font:inherit;font-size:13px;background:var(--card,transparent);color:var(--ink);cursor:pointer}}
button.sk2:hover,button.sk2[aria-expanded=true]{{border-color:var(--gold);color:var(--gold-d,var(--gold))}}
.sku{{grid-column:1/-1;margin:6px 0 4px;padding:16px 18px;border:1px solid var(--gold);border-radius:4px;background:var(--card,transparent)}}
.sku h4{{margin:0 0 10px;font-size:14px}}.sku ul{{list-style:none;margin:0;padding:0;display:grid;gap:10px}}
.sku a{{color:var(--ink);text-decoration:none;font-weight:600}}.sku a:hover{{color:var(--gold-d,var(--gold))}}
.sku small{{display:block;color:var(--muted);font-size:12.5px;font-weight:400;margin-top:2px;line-height:1.55}}</style>
<script>(function(){{
  var U={sk_json}, box=document.getElementById("sku"), cur=null;
  function L(){{return document.documentElement.dataset.lang==="zh"?"zh":"en";}}
  function openRow(h){{ if(h.indexOf("#r-")!==0&&h.indexOf("index.html#r-")!==0) return false;
    var id=h.split("#")[1], el=document.getElementById(id); if(!el) return false;
    var box2=document.querySelector(".rows"); if(box2) box2.classList.add("all");
    el.open=true; el.scrollIntoView({{behavior:"smooth",block:"start"}}); return true; }}
  // 技能先只露用在 3 件以上的；這區在畫面上停超過 5 秒就自己全部展開（她 2026-12-17 要的）。正在看某個技能的清單時不打斷
  (function(){{ var S=document.getElementById("skills"), btn=S&&S.querySelector(".sk-more"); if(!S||!btn||!("IntersectionObserver" in window)) return;
    var t=null; new IntersectionObserver(function(es){{ var v=es[0].isIntersecting&&es[0].intersectionRatio>.35;
      if(v&&!t) t=setTimeout(function go(){{ if(S.classList.contains("sk-all")) return; if(S.querySelector(".sk-top .sk2[aria-expanded=true]")){{ t=setTimeout(go,3000); return; }} btn.click(); }},5000);
      if(!v&&t){{ clearTimeout(t); t=null; }} }},{{threshold:[0,.35,.6]}}).observe(S); }})();
  document.querySelectorAll("button.sk2").forEach(function(b){{ b.addEventListener("click",function(){{
    var k=b.dataset.sk, l=L();
    if(cur===b){{ box.hidden=true; b.setAttribute("aria-expanded","false"); cur=null; return; }}
    if(cur) cur.setAttribute("aria-expanded","false"); cur=b; b.setAttribute("aria-expanded","true");
    var sp=b.querySelector("."+l), name=sp?sp.textContent:k;
    box.innerHTML="<h4>"+(l==="zh"?"用到「"+name.trim()+"」的作品":"Where I used "+name.trim())+"</h4><ul>"+
      (U[k]||[]).map(function(w){{return '<li><a href="'+w.h+'">'+(l==="zh"?w.zh:w.en)+' →<small>'+(l==="zh"?w.r:w.re)+'</small></a></li>';}}).join("")+"</ul>";
    (b.closest(".skg")||b.closest(".sk-top")).after(box); box.hidden=false;
  }}); }});
  box.addEventListener("click",function(e){{ var a=e.target.closest("a"); if(a&&openRow(a.getAttribute("href"))) e.preventDefault(); }});
}})();</script>

  <section class="blk" id="demos">
    <div class="bh"><h2><span class="zh">可以直接試用的作品</span><span class="en">Live projects to try</span></h2>
      <p class="bn"><span class="zh">都還在線上，框裡直接玩。嫌小就開新分頁。</span>
        <span class="en">All still live. Play inside the frame, or open a new tab if it's too small.</span></p></div>
    <p class="swipe-h" aria-hidden="true"><span class="zh">左右滑看更多 →</span><span class="en">Swipe for more →</span></p>
    <div class="dms">{demos}</div>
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
    <div class="bh"><h2><span class="zh">其他案例與作品</span><span class="en">More work</span></h2>
      <p class="bn"><span class="zh">還有 {len(pool)} 件。有 ↗ 的我另外寫了一整頁。</span>
        <span class="en">{len(pool)} more. Open one for the details; a ↗ after the title means it has a full page.</span></p></div>
    <div class="chips">{''.join(chips)}</div>
    <div class="rows">{rows}</div>
    <button type="button" class="rows-more"><span class="zh">顯示全部 {len(pool)} 件</span><span class="en">Show all {len(pool)}</span></button>
  </section>

  <section class="blk" id="design-teaser">
    <div class="bh"><h2><span class="zh">設計與攝影</span><span class="en">Design and photography</span></h2>
      <p class="bn"><span class="zh">簡報、海報、社群貼文，還有活動、舞台和人像攝影。</span>
        <span class="en">Decks, posters and social posts, plus event, stage and portrait photography.</span></p></div>
    <div class="dz-tz"><div class="dz-tz-g">{teaser}</div>
      <p class="dz-tz-l"><a class="fc-go" href="design.html"><span class="zh">看設計 →</span><span class="en">Design →</span></a>
      <a class="fc-go" href="photo.html"><span class="zh">看攝影 →</span><span class="en">Photography →</span></a></p></div>
  </section>

  {events_html(bi, esc)}
  {press_html(esc, IMG_UP)}
  <div class="dk jy-panel">{journey_html(bi, esc)}</div>
  <section class="blk ct" id="contact">
    <div class="ct-l">
      <h2><span class="zh">聯絡與履歷</span><span class="en">Contact and résumé</span></h2>
      <p class="ct-in"><span class="zh">找工作、接案、合作、演講，或只是想約杯咖啡認識一下，都歡迎寫給我，我會回信。</span><span class="en">A job, a freelance project, working together, a talk, or just a coffee. Write me a line and I'll write back.</span></p>
      <a class="ct-mail" href="mailto:{esc(c["email"])}">{esc(c["email"])}</a>
      <p class="ct-m"><a href="tel:{esc(c["phone"].replace("-", ""))}">{esc(c["phone"])}</a><span>·</span>{bi(c["location"])}</p>
      <div class="btns ct-btns">
        <a class="btn" href="{esc(cv.get("zh", ""))}" download><span class="zh">中文履歷 PDF</span><span class="en">Résumé (Chinese)</span></a>
        <a class="btn ghost" href="{esc(cv.get("en", ""))}" download><span class="zh">英文履歷 PDF</span><span class="en">Résumé (English)</span></a>
      </div>
      <div class="play">
        <a class="play-run" id="runMail" href="mailto:{esc(c["email"])}"><span class="zh">✉ 寄信給我</span><span class="en">✉ Email me</span></a>
        <button type="button" class="play-no" id="noBtn"><span class="zh">不要按</span><span class="en">Don't press</span></button>
        <p class="play-n" id="playN" aria-live="polite"><span class="zh">旁邊那顆按鈕沒什麼用。</span><span class="en">The other button does nothing.</span></p>
      </div>
<style>
.play{{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:22px;min-height:46px}}
.play-run,.play-no{{display:inline-flex;align-items:center;height:40px;padding:0 18px;border-radius:999px;font:inherit;font-size:14px;cursor:pointer;
  border:1px solid var(--gold);background:transparent;color:var(--ink);text-decoration:none;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}}
.play-no:active{{transform:scale(.96)}}
.play-run{{background:var(--gold);color:#15140f;font-weight:600}}
.play-n{{flex-basis:100%;margin:0;font-size:12px;color:var(--muted);min-height:1.4em}}
@media (prefers-reduced-motion:reduce){{.play-run,.play-no{{transition:none}}}}
</style>
<script>
(function () {{
  var b = document.getElementById("noBtn"), n = document.getElementById("playN");
  if (!b) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lines = ["就說不要按了", "你又按", "真的沒有東西", "……", "好吧，信箱在上面，寄信比較快"], j = 0;
  b.addEventListener("click", function () {{
    n.textContent = lines[Math.min(j, lines.length - 1)]; j++;
    if (!still) {{ b.style.transform = "rotate(" + (j % 2 ? -4 : 4) + "deg)"; setTimeout(function () {{ b.style.transform = ""; }}, 250); }}
  }});
}})();
</script>
    </div>
    <div class="ct-r">
      <p class="ct-k"><span class="zh">或直接填這張點單</span><span class="en">Or fill in this order slip</span></p>
      {postcard_html(c["email"], esc, IMG_UP)}
    </div>
    <div class="ct-hb">
      <p class="ct-k ct-k2"><span class="zh">我做事的習慣</span><span class="en">How I work</span></p>
      <div class="ap2s">{ap}</div>
    </div>
    <div class="ct-lk"><p class="ct-k"><span class="zh">其他找得到我的地方</span><span class="en">Elsewhere</span></p>{link_cards()}</div>
  </section>
</div>
<script>{HOME_JS}</script>{MOTION}"""
    gb = archive_gate()
    if gb:
        body += ("""
<dialog class="gate" id="gate" aria-labelledby="gateT">
  <form method="dialog" class="gate-f">
    <p class="gate-k">ARCHIVE</p>
    <h2 id="gateT">你找到了一個小地方</h2>
    <p class="gate-n">這裡是完整版的經歷紀錄，要輸入暗號才進得去。</p>
    <label for="gateIn" class="gate-l">暗號</label>
    <input id="gateIn" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required>
    <p class="gate-e" id="gateE" role="alert"></p>
    <div class="gate-b"><button type="submit" value="ok" class="gate-go">進去</button><button type="button" class="gate-x" id="gateX">算了</button></div>
  </form>
</dialog>
<style>
.gate{border:0;padding:0;border-radius:12px;max-width:380px;width:calc(100% - 32px);background:#15140f;color:#f4efe4;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.gate::backdrop{background:rgba(10,9,6,.6);backdrop-filter:blur(3px)}
.gate-f{padding:30px 28px 26px}
.gate-k{margin:0 0 8px;font-size:11px;letter-spacing:.22em;color:var(--gold)}
.gate h2{margin:0 0 10px;font-family:var(--serif);font-weight:900;font-size:24px}
.gate-n{margin:0 0 18px;font-size:14px;line-height:1.8;color:rgba(244,239,228,.75)}
.gate-l{display:block;font-size:12px;letter-spacing:.1em;color:rgba(244,239,228,.6);margin:0 0 6px}
.gate input{width:100%;box-sizing:border-box;height:44px;border-radius:8px;border:1px solid #3a372f;background:#211f18;color:#f4efe4;padding:0 12px;font:inherit;font-size:16px}
.gate input:focus{outline:2px solid var(--gold);outline-offset:1px}
.gate-e{min-height:1.5em;margin:8px 0 0;font-size:13px;color:#f0a37a}
.gate-b{display:flex;gap:10px;margin-top:10px}
.gate-b button{height:42px;border-radius:999px;padding:0 20px;font:inherit;font-size:14px;cursor:pointer}
.gate-go{background:var(--gold);color:#15140f;border:0;font-weight:700}
.gate-x{background:transparent;color:#f4efe4;border:1px solid #3a372f}
.gate.shake .gate-f{animation:gsh .35s}
@keyframes gsh{25%{transform:translateX(-8px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}}
#hxP.tap img{transform:scale(.985);transition:transform .12s}
</style>
<script>
(function () {
  var B = """ + json.dumps(gb) + """;
  var ph = document.getElementById("hxP"), dlg = document.getElementById("gate");
  if (!ph || !dlg || !window.crypto || !crypto.subtle || !dlg.showModal) return;
  var n = 0, t0 = 0;
  ph.addEventListener("click", function () {
    var now = Date.now(); if (now - t0 > 2500) n = 0; t0 = now; n++;
    ph.classList.add("tap"); setTimeout(function () { ph.classList.remove("tap"); }, 120);
    if (n >= 5) { n = 0; document.getElementById("gateE").textContent = ""; dlg.showModal(); document.getElementById("gateIn").focus(); }
  });
  document.getElementById("gateX").addEventListener("click", function () { dlg.close(); });
  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  dlg.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = document.getElementById("gateIn").value.trim(), raw = b64(B);
    var salt = raw.slice(0, 16), iv = raw.slice(16, 28), ct = raw.slice(28);
    // 手機鍵盤常把第一個字自動變大寫：原樣、全小寫、首字小寫都試一次
    var tries = [v, v.toLowerCase(), v.charAt(0).toLowerCase() + v.slice(1)].filter(function (x, k, a) { return x && a.indexOf(x) === k; });
    function attempt(k) {
      if (k >= tries.length) return Promise.reject(0);
      var pw = tries[k];
      return crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"])
        .then(function (kk) { return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 250000, hash: "SHA-256" }, kk, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); })
        .then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, ct); })
        .then(function (buf) { return { pw: pw, u: new TextDecoder().decode(buf) }; }, function () { return attempt(k + 1); });
    }
    document.getElementById("gateE").textContent = "確認中⋯";
    attempt(0).then(function (r) {
        document.getElementById("gateE").textContent = "暗號對了，正在打開⋯";
        try { sessionStorage.setItem("arc", r.pw); } catch (x) {}
        location.href = r.u;
      }, function () {
        document.getElementById("gateE").textContent = "不對喔，再想想。";
        dlg.classList.remove("shake"); void dlg.offsetWidth; dlg.classList.add("shake");
      });
  });
})();
</script>""")
    return shell(title="傅聖嵐｜專案交付與資料分析", title_en="Fu Sheng-Lan (Celine Fu) | Project manager and product analyst", desc=t(d["tagline"], "zh"),
                 desc_en="Fu Sheng-Lan (Celine Fu, 傅聖嵐), project manager and product analyst in Taiwan. "
                         "Runs MEP engineering projects end to end, builds data products, and writes analyses with SQL and Python.",
                 ld=PERSON_LD, body=body, depth=0, now=now, cases=featured)


# ---- 首頁專用（2026-12 改版，參考 exchangediary.com 的五個重點）----------------
# 人先出場（照片＋大字）、一個招牌色整塊用（墨黑＋金）、斜跑馬燈放能力、
# 每一區換場景（黑 → 金 → 暖灰 → 黑）、動畫跟著捲動走而且只跑一次。
# 系統設了「減少動態」就全部靜止。
HOME_CSS = """
.rows details.row{padding:0}
details.row>summary{padding:14px 44px 14px 0}
.rows .row-x{top:50%;margin-top:-14px}
.row-m{align-items:center}
.row-pg{font-family:var(--serif);font-size:15px;line-height:1;color:var(--gold-d);margin-left:-8px;margin-right:auto}
.row-sub{margin:0 0 6px;font-size:14px;opacity:.7}
.row-res{margin:0 0 12px;font-weight:600;font-size:15px;line-height:1.7}
.row-go{margin:0 0 14px}.row-go a{color:var(--gold-d);font-weight:600;text-decoration:none;border-bottom:1px solid var(--gold)}
.rows:not(.all) .row-more{display:none}
.rows .row-cut{display:none}
.rows-more{margin:16px 0 0;background:none;border:1px solid var(--line);border-radius:999px;padding:8px 18px;font:inherit;font-size:13.5px;cursor:pointer;color:var(--ink-2)}
.rows-more:hover{border-color:var(--gold);color:var(--gold-d)}
.exs-h{margin:56px 0 16px;font-size:15px;letter-spacing:.08em;color:var(--gold)}
.dk .exs li{border-color:#3a372f}.dk .ex-k{color:var(--gold)}.dk .ex-o{color:var(--cream)}.dk .ex-r,.dk .ex-n{color:var(--dim)}
.ct{display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:start}
.ct h2{margin:0 0 18px}.ct>*{min-width:0}.ct-r .pc{max-width:100%;box-sizing:border-box}.ct-in{margin:-6px 0 18px;font-size:15px;line-height:1.7;color:var(--ink-2)}.ct-k2{margin-top:30px}
.ct-mail{display:inline-block;max-width:100%;font-family:var(--serif);font-size:clamp(19px,1.9vw,24px);text-decoration:none;border-bottom:2px solid var(--gold);color:inherit;overflow-wrap:anywhere}
.ct-m{margin:14px 0 22px;font-size:14.5px;color:var(--muted)}.ct-m span{margin:0 8px}.ct-m a{color:inherit}
.ct-k{font-size:12px;letter-spacing:.12em;color:var(--gold-d);margin:6px 0 10px;text-transform:uppercase}
.ap2{border-top:1px solid var(--line)}.ap2:last-child{border-bottom:1px solid var(--line)}
.ap2 summary{list-style:none;cursor:pointer;padding:13px 28px 13px 0;font-weight:600;font-size:15.5px;position:relative}
.ap2 summary::-webkit-details-marker{display:none}
.ap2 summary::after{content:"+";position:absolute;right:4px;top:11px;color:var(--gold-d);font-weight:400;font-size:18px}
.ap2[open] summary::after{content:"−"}
.ap2 p{margin:0 0 14px;font-size:14.5px;line-height:1.8;color:var(--ink-2)}
.dz-g-sq img[src*="rs-"]{object-fit:contain;background:#111}
@media (max-width:820px){.ct{grid-template-columns:1fr;gap:30px}}
.mcs-h{margin:46px 0 14px;font-size:13px;letter-spacing:.08em;color:var(--dim)}
.mcs{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.mc{display:flex;flex-direction:column;gap:8px;padding:20px 22px;border:1px solid var(--line);border-radius:4px;text-decoration:none;color:inherit;transition:border-color .2s,transform .2s}
.mc:hover{border-color:var(--gold);transform:translateY(-2px)}
.mc h3{font-size:16.5px;line-height:1.45;margin:0}
.mc-big{margin:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mc-big b{font-size:22px;color:var(--gold-d)}
.mc-l{font-size:13px;opacity:.75}
.mc .fc-go{margin-top:auto}
.dms{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.th-pr{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 22px;background:var(--ink);border-radius:10px;overflow:hidden}
.th-pr-i{padding:28px 26px 26px;border-right:1px solid rgba(255,255,255,.12)}.th-pr-i:last-child{border-right:0}
.th-pv{display:block;font-family:var(--serif);font-weight:900;font-size:clamp(32px,3.8vw,48px);line-height:1.1;color:var(--gold);margin:0 0 10px;white-space:nowrap}
.th-pl{font-size:13.5px;line-height:1.7;color:rgba(244,239,228,.82)}
.th-src{margin:14px 0 0;font-size:12px;line-height:1.7;color:var(--muted);max-width:60em}.th-src a{color:var(--muted);margin-right:10px}
@media (max-width:820px){.th-pr{grid-template-columns:1fr}.th-pr-i{border-right:0;border-bottom:1px solid rgba(255,255,255,.12)}}
.th-g{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.rf{margin:0 0 34px}.rf .figwrap{overflow-x:auto}.rf svg{display:block;width:100%;height:auto}.rf .swipe{display:none}
@media (max-width:820px){.rf svg{min-width:760px}.rf .swipe{display:block}}
.rf-h{font-size:15px;font-weight:700;fill:var(--ink)}
.rf-ph{fill:#15140f}
.rf-a{font-size:12.5px;fill:var(--gold-d);font-weight:600}
.rf-l{stroke:var(--muted);stroke-width:1.6;fill:none}.rf-d{stroke-dasharray:5 5}
.rf-mk{fill:var(--muted)}
.rf-b{fill:var(--card,#fff);stroke:var(--line);stroke-width:1.2}.rf-b2{stroke:var(--gold);stroke-width:1.6}
.rf-bt{font-size:15px;font-weight:700;fill:var(--ink)}.rf-bs{font-size:12.5px;fill:var(--muted)}
.rf figcaption{font-size:13px;color:var(--muted);margin-top:8px;line-height:1.7}
.th-lab{display:grid;grid-template-columns:300px minmax(0,1fr);gap:28px;align-items:center;margin-top:22px;padding:22px;border:1px solid var(--line);border-radius:10px;background:var(--card,#fff)}
.th-lab-i figure{margin:0}.th-lab-i img{width:100%;border-radius:6px;display:block;border:1px solid var(--line)}
.th-lab h3{margin:0 0 10px;font-family:var(--serif);font-weight:900;font-size:21px;color:var(--ink)}
.th-lab p{margin:0;font-size:14.5px;line-height:1.9;color:var(--ink-2)}
@media (max-width:820px){.th-lab{grid-template-columns:1fr}}
.th-c{border:1px solid var(--line);border-radius:10px;padding:26px 26px 22px;background:var(--card,#fff)}
.th-p{margin:0 0 6px;font-size:12px;letter-spacing:.1em;color:var(--muted)}
.th-c h3{margin:0 0 18px;font-family:var(--serif);font-weight:900;font-size:21px;color:var(--ink)}
.th-n{display:flex;gap:28px;padding:0 0 18px;margin:0 0 16px;border-bottom:1px solid var(--line)}
.th-v{display:block;font-family:var(--serif);font-weight:900;font-size:clamp(30px,3.4vw,42px);line-height:1.1;color:var(--gold-d)}
.th-l{font-size:13px;color:var(--muted)}
.th-c ul{margin:0;padding:0 0 0 1.1em;font-size:14.5px;line-height:1.9;color:var(--ink-2)}
.th-s{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:22px}
.th-s figure{margin:0}.th-s img{width:100%;aspect-ratio:9/14;object-fit:cover;object-position:top;border-radius:8px;display:block}
.th-s figcaption{font-size:12.5px;margin-top:6px;color:var(--muted);line-height:1.5}
.th-go{display:inline-block;margin-top:18px;color:var(--gold-d);font-weight:600;text-decoration:none}
@media (max-width:820px){.th-g{grid-template-columns:1fr}.th-s{grid-template-columns:1fr 1fr}}
.dv{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card,#fff)}
.dv-stage{position:relative;height:340px;padding:20px 20px 0;display:flex;justify-content:center;align-items:flex-end;
  background:radial-gradient(120% 90% at 30% 0%,#f3eee2 0%,#e6dece 100%)}
:root[data-theme="dark"] .dv-stage{background:radial-gradient(120% 90% at 30% 0%,#2a2820 0%,#1c1b16 100%)}
.bw{width:100%;height:100%;background:#fff;border-radius:9px 9px 0 0;box-shadow:0 14px 34px rgba(40,30,10,.18);display:flex;flex-direction:column;overflow:hidden}
.bw-bar{height:26px;flex:none;display:flex;align-items:center;gap:5px;padding:0 10px;background:#f1eee7;border-bottom:1px solid #e2ddd1}
.bw-bar i{width:8px;height:8px;border-radius:50%;background:#d8d1c2}
.bw-url{margin-left:8px;flex:1;min-width:0;font-size:10.5px;color:#8a8475;background:#fff;border-radius:4px;padding:2px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bw-view{flex:1;position:relative;overflow:hidden;background:#fff}
.bw-view iframe{position:absolute;left:0;top:0;width:200%;height:200%;border:0;display:block;transform:scale(.5);transform-origin:0 0}
.bw-view>img{width:100%;height:100%;object-fit:contain;object-position:center;display:block;background:#ebe7de}
.bw-scroll{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.bw-scroll img{width:100%;display:block}
.dv-phone{align-items:center;padding:16px 0}
.ph{width:162px;height:306px;border-radius:28px;background:#15140f;padding:7px;box-shadow:0 16px 36px rgba(40,30,10,.28),inset 0 0 0 1px #3a372f}
.ph-strip{width:100%;height:100%;border-radius:21px;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.ph-strip::-webkit-scrollbar{display:none}
.ph-strip{cursor:grab}.ph-strip.drag{cursor:grabbing;scroll-snap-type:none}.ph-strip.drag img{pointer-events:none}
.ph-nav{position:absolute;top:50%;transform:translateY(-50%);width:34px;height:34px;border:1px solid var(--line);border-radius:50%;
  background:var(--card,#fff);color:var(--ink,#15140f);font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0 0 3px;z-index:2}
.ph-nav:hover{border-color:var(--gold-d,#b58a00)}
.ph-prev{left:max(4px,calc(50% - 132px))}.ph-next{right:max(4px,calc(50% - 132px))}
.ph-dots{position:absolute;bottom:4px;left:0;right:0;display:flex;justify-content:center;gap:5px}
.ph-dots i{width:6px;height:6px;border-radius:50%;background:var(--line,#ccc)}.ph-dots i.on{background:var(--gold-d,#b58a00)}
.ph-strip img{flex:0 0 100%;width:100%;height:100%;object-fit:cover;object-position:top;scroll-snap-align:start;display:block}
.dv-hint{position:absolute;top:8px;right:12px;font-size:11px;letter-spacing:.06em;color:var(--muted);opacity:.85}
.dv-browser .dv-hint{top:2px}
.dv .dm-t{border-top:1px solid var(--line)}
.dv .fc-go{margin-top:auto;color:var(--gold-d);text-decoration:none;font-size:13.5px;font-weight:600}
.dm{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:6px;overflow:hidden;text-decoration:none;color:inherit;background:var(--bg,transparent);transition:transform .2s,box-shadow .2s}
.dm:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(0,0,0,.12)}
.dm-img{aspect-ratio:16/10;overflow:hidden;border-bottom:1px solid var(--line);background:#f4f2ec}
.dm-img img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.dm-t{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}
.dm-t h3{margin:0;font-size:16px}.dm-t p{margin:0;font-size:13.5px;line-height:1.6;opacity:.8}
.dm-t .fc-go{margin-top:auto}
.dz-tz{display:block;text-decoration:none;color:inherit}
.dz-tz-g{display:flex;gap:10px;margin-bottom:14px;align-items:flex-start}  /* 她 2026-12-18：版面怪（右邊三張很小、下面空一塊）→ 設計圖和三張照片排成同高的一整列 */
.tz-d{flex:1.6 1 0;min-width:0;display:block}
.tz-p{display:contents}
.tz-p a{min-width:0}
.dz-tz-g a{display:block;overflow:hidden;border-radius:4px;background:#111}
.dz-tz-g figure{margin:0}
.dz-tz-g img{width:100%;display:block;transition:transform .4s}
.tz-d a:first-child img{aspect-ratio:16/10;object-fit:cover;object-position:top}
.tz-d a:nth-child(n+2){display:none}
.tz-p img{height:auto}
.dz-tz-g a:hover img{transform:scale(1.03)}
@media (max-width:820px){.dz-tz-g{flex-wrap:wrap}.tz-d{flex:1 1 100%}}
.dz-tz-l{display:flex;gap:28px;flex-wrap:wrap;margin:0}
.dz-tz-g figcaption{display:none}
.cv-btns{margin:6px 0 26px}
.exs{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.exs li{border:1px solid var(--line);border-radius:4px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}
.ex-k{font-size:12px;letter-spacing:.08em;color:var(--gold-d)}
.ex-o{font-weight:700;font-size:15.5px}
.ex-r{font-size:13.5px}.ex-r i{font-style:normal;opacity:.6;margin-left:8px}
.ex-n{font-size:13px;opacity:.75;line-height:1.6}
.dz-nav{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:22px}
.dz-nav a{color:var(--gold);text-decoration:none;border-bottom:1px solid transparent}.dz-nav a:hover{border-bottom-color:var(--gold)}
.dz-s{scroll-margin-top:80px}
.dz-g{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.dz-g figure{margin:0}.dz-g img{aspect-ratio:612/792;object-fit:cover}
.dz-g-sq{grid-template-columns:repeat(4,1fr)}.dz-g-sq img{aspect-ratio:1/1;object-fit:cover}
.dz-g figcaption{font-size:13px;margin-top:6px;opacity:.8}
.dz-g.dz-m{display:block;columns:3;column-gap:14px}
.dz-m figure{break-inside:avoid;margin:0 0 18px}
.dz-g.dz-m img{aspect-ratio:auto;height:auto;width:100%;object-fit:contain;display:block}
.dz-f{font-size:12.5px;opacity:.6;margin:40px 0 0}
.ua{margin:0 0 44px}.ua-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 18px;margin-bottom:14px}
.ua-h h3{margin:0;font-family:var(--serif);font-size:20px}.ua-h p{margin:0;font-size:14px;opacity:.75;max-width:46em}
.ua-s{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 14px;scrollbar-width:thin}
.ua-s figure{flex:0 0 200px;margin:0;scroll-snap-align:start}
.ua-s img{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.12);display:block;cursor:zoom-in}
.ua-s figcaption{font-size:12.5px;margin-top:8px;opacity:.7;text-align:center}
.ua-web{font-family:var(--serif);font-size:20px;margin:8px 0 14px}
@media (max-width:600px){.ua-s figure{flex-basis:150px}}
@media (max-width:820px){.mcs,.exs{grid-template-columns:1fr}.dms{grid-template-columns:1fr 1fr}.dz-g{grid-template-columns:1fr 1fr}.dz-g-sq{grid-template-columns:1fr 1fr}.dz-g.dz-m{columns:2}}
@media (max-width:520px){.dms{grid-template-columns:1fr}}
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
  animation:hxSweep .55s .35s cubic-bezier(.6,0,.2,1) both}
@keyframes hxSweep{from{background-size:0 .38em}}
.hx-s{color:var(--dim);font-size:15.5px;line-height:1.9;max-width:36em;margin:0;animation:hxFade .5s .2s both}
@keyframes hxFade{from{opacity:0;transform:translateY(10px)}}
.hx-f{display:grid;gap:6px;margin:18px 0 0;padding:12px 0 0;border-top:1px solid rgba(255,255,255,.12);font-size:14px;animation:hxFade .5s .3s both}
.hx-f div{display:grid;grid-template-columns:4.5em 1fr;gap:10px}html[data-lang=en] .hx-f div{grid-template-columns:6.2em 1fr}.hx-f dt{color:var(--gold);font-weight:600;letter-spacing:.06em}.hx-f dd{margin:0;color:var(--dim)}.hx-f dd a{color:inherit;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}.hx-f dd a:hover{color:var(--gold)}
.hx-btns{margin:30px 0 0;animation:hxFade .5s .3s both}
.hx-s2{display:none}
@media (max-width:620px){.hx-t>.hx-s{display:none}.hx-s2{display:block;margin:22px 0 0}.hx-t{display:flex;flex-direction:column}.hx-t>.hx-btns{order:1;margin-top:20px}.hx-t>.hx-f{order:2}}
.hx .btn{background:var(--gold);color:var(--night);border:1px solid var(--gold);font-weight:700}
.hx .btn:hover{background:var(--cream);border-color:var(--cream)}
.hx .btn.ghost{background:none;color:var(--cream);border-color:#4d4840}
.hx .btn.ghost:hover{border-color:var(--gold);color:var(--gold)}
.hx-p{position:relative;justify-self:center;width:100%;max-width:400px}
.hx-p::before{content:"";position:absolute;inset:9% -7% -7% 9%;background:var(--gold);
  animation:hxWipeA .45s 0s cubic-bezier(.6,0,.2,1) both}
.hx-p img{position:relative;display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;
  animation:hxWipeB .55s .1s cubic-bezier(.6,0,.2,1) both}
@keyframes hxWipeA{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
/* 照片小動畫（她 2026-12-18）：進到畫面才開始刷進來；金框慢慢飄；滑鼠移上去或點一下會微微傾斜 */
.hx-p:not(.in)::before,.hx-p:not(.in) img{animation-play-state:paused}
.hx-p.in::before{animation:hxWipeA .45s 0s cubic-bezier(.6,0,.2,1) both,hxDrift 7s .8s ease-in-out infinite alternate}
@keyframes hxDrift{to{transform:translate(-8px,-6px)}}
.hx-p img{transition:transform .5s cubic-bezier(.2,.9,.3,1.2)}.hx-p:hover img,.hx-p.tap img{transform:rotate(-1.6deg) translate(-4px,-4px)}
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
.nb-c{padding:26px 22px 4px 0;border-right:1px solid var(--line);min-width:0;container-type:inline-size}
.nb-c+.nb-c{padding-left:22px}
.nb-c:last-child{border-right:0}
.nb-v{display:block;font-family:"Archivo Black",sans-serif;font-size:min(clamp(32px,4.2vw,54px),17cqi);white-space:nowrap;line-height:1.05;
  letter-spacing:-.01em;white-space:nowrap;font-variant-numeric:tabular-nums}
.nb-u{font-family:var(--serif);font-weight:900;font-size:.46em;margin-left:.18em;letter-spacing:0}
.nb-l{display:block;font-weight:700;font-size:14px;margin-top:12px}
.nb-n{display:block;color:var(--muted);font-size:12.5px;margin-top:4px;line-height:1.6}
.nb-has{position:relative;cursor:pointer;outline:0}
.nb-i{position:absolute;top:22px;right:14px;width:18px;height:18px;border-radius:50%;border:1px solid var(--line);color:var(--muted);font:700 10.5px/16px var(--sans,sans-serif);text-align:center;transition:.2s}
.nb-has:hover .nb-i,.nb-has.open .nb-i,.nb-has:focus-visible .nb-i{background:var(--gold,#e0ad3a);border-color:var(--gold,#e0ad3a);color:#15140f}
.nb-why{position:absolute;z-index:30;top:calc(100% - 6px);left:0;width:min(310px,86vw);padding:14px 16px;border-radius:10px;background:var(--ink,#15140f);color:var(--paper,#faf8f3);
  font-size:13px;line-height:1.7;box-shadow:0 12px 30px rgba(0,0,0,.18);opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .18s,transform .18s,visibility .18s;pointer-events:none}
.nb-has:last-child .nb-why{left:auto;right:0}
.nb-has.open .nb-why,.nb-has:focus-visible .nb-why{opacity:1;visibility:visible;transform:none}
@media (hover:hover){.nb-has:hover .nb-why{opacity:1;visibility:visible;transform:none}}
:root[data-theme="dark"] .nb-why{background:#f3efe6;color:#15140f}
@media (max-width:760px){.nb-has .nb-why{left:0;right:auto}.nb-has:nth-child(even) .nb-why{left:auto;right:0}.nb-i{top:18px;right:8px}}
@media (max-width:760px){.nb{grid-template-columns:1fr 1fr}.nb-c{border-right:0;border-bottom:1px solid var(--line);padding:22px 12px 18px 0}
  .nb-c+.nb-c{padding-left:0}.nb-c:nth-child(even){padding-left:16px;border-left:1px solid var(--line)}}
/* 手機：長的卡片區改成左右滑，首頁不用滑那麼久 */
@media (max-width:620px){.fcs,.dms,.bds,.hp{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px!important;margin-left:-24px;margin-right:-24px;padding:8px 24px 16px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}.fcs::-webkit-scrollbar,.dms::-webkit-scrollbar,.bds::-webkit-scrollbar,.hp::-webkit-scrollbar{display:none}.fcs>*,.dms>*,.bds>*,.hp>*{flex:0 0 84%!important;max-width:84%;scroll-snap-align:center;margin:0!important}.swipe-h{display:flex!important}#skills .sks{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-right:-24px;padding-right:24px}#skills .sks>*{flex:none}#skills .skg{margin-bottom:14px}}
@media (max-width:620px){#skills .skg{display:grid!important;grid-template-columns:78px 1fr;align-items:center;gap:8px;margin-bottom:0;padding:10px 0!important}#skills .skg h3{margin:0;font-size:12.5px;line-height:1.35}
.tl .tl-n{font-size:12px}.fab{display:none!important}.bw-scroll{overflow:auto!important;touch-action:pan-x pan-y}.bw-scroll img{width:180%!important;max-width:none}.bw-view iframe{width:143%!important;height:143%!important;transform:scale(.7)!important}section.dk{margin-top:40px!important;padding:52px 0 64px!important}#skills .skg{display:block!important;padding:10px 0!important}#skills .skg h3{margin:0 0 6px!important}#skills .skg .sks{-webkit-mask-image:none!important;mask-image:none!important;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;will-change:scroll-position;display:grid!important;grid-template-rows:auto auto;grid-auto-flow:column;grid-auto-columns:max-content;gap:6px!important;justify-content:start}#featured{margin-top:0!important;padding-top:36px!important}#featured>.bh{margin-bottom:18px}#featured .fc{padding:16px 18px!important;gap:12px!important;align-content:start!important}#featured .fc-img{height:150px;max-height:none;overflow:hidden}#featured .fc-img img{height:150px!important;max-height:none;width:100%;object-fit:cover;object-position:top center}#featured .fc-t h3{font-size:19px!important;line-height:1.35}#featured .fc-sk{display:none}#featured .fc-big{margin-bottom:6px}#featured .fc .kicker{margin-bottom:4px}.tl .tl-pj{flex-wrap:wrap;gap:5px}.tl .tl-pjk{flex-basis:100%;margin:0 0 1px}.tl .tl-pjc{font-size:11.5px;padding:2px 9px}
#about .ab-lede{font-size:16px;line-height:1.75}.row-m .row-t{max-width:calc(100% - 26px)}.row-m .row-pg{margin-left:-10px;align-self:flex-start;padding-top:4px}}
.swipe-h{display:none;justify-content:flex-end;align-items:center;gap:6px;margin:-4px 0 4px;font-size:12px;color:var(--muted)}
.rv{opacity:0;transform:translateY(16px);transition:opacity .45s,transform .45s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
.fc{transition:transform .3s,box-shadow .3s,border-color .3s,opacity .8s}
.fc.rv.in:hover{transform:translate(-5px,-5px);box-shadow:7px 7px 0 var(--ink);border-color:var(--ink)}
.fc .kicker{color:var(--gold-d)}
.dk{background:var(--night);color:var(--cream);margin-top:110px;padding:96px 0 104px}
.dk.jy-panel{margin:34px 0 0;padding:4px 32px 8px;border-radius:6px}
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
.tl-pj{grid-column:2;display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0;align-items:center}
@media (max-width:760px){.tl .tl-pj{grid-column:1}}
.tl-pjk{font-size:11.5px;letter-spacing:.08em;color:var(--gold);margin-right:4px}
.tl-pjc{font-size:12.5px;padding:3px 10px;border:1px solid #3a372f;border-radius:999px;color:var(--cream)}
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
  margin:0 0 22px;max-width:18em;color:var(--cream);animation:hxFade .5s .05s both}
.cx-l{color:var(--dim);font-size:17.5px;line-height:1.85;max-width:38em;margin:0 0 40px;animation:hxFade .5s .12s both}
.cx-big{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 20px;padding:26px 0 28px;
  border-top:1px solid #34312a;border-bottom:1px solid #34312a;margin:0 0 30px;animation:hxFade .5s .18s both}
.cx-v{font-family:"Archivo Black",sans-serif;font-size:clamp(46px,8vw,104px);line-height:.95;color:var(--gold);
  letter-spacing:-.01em;white-space:nowrap;font-variant-numeric:tabular-nums}
.cx-v .nb-u{color:var(--gold)}
.cx-bl{color:var(--dim);font-size:15px}
.cx .skills{margin:0;animation:hxFade .5s .24s both}
.cx .skills-h{color:#8e887a}
.cx .sk{color:var(--cream);border-color:#4a463d;background:none}
.case{max-width:900px;padding-top:64px}
.case .shots,.case .figwrap,.case .doc{margin-bottom:28px}
.cs-nb{grid-template-columns:repeat(3,minmax(0,1fr));margin:40px 0 0}
.cz-meta{margin:44px 0 0;border-top:2px solid var(--ink);border-bottom:1px solid var(--line)}
.cz-meta dl{margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.cz-meta dl>div{padding:18px 18px 18px 0;border-bottom:1px solid var(--line)}
.cz-meta dl>div:nth-last-child(-n+1){border-bottom:0}
.cz-meta .cz-wide{grid-column:1/-1}
.cz-meta dt{font-size:12px;letter-spacing:.12em;color:var(--muted);margin:0 0 8px}
.cz-meta dd{margin:0;font-size:15px;line-height:1.6;color:var(--ink)}
.cz-meta .cz-tags{display:flex;flex-wrap:wrap;gap:6px}
.cz-meta .cz-tags .tag{margin:0}
.cz-meta .cz-sk{display:flex;flex-wrap:wrap;gap:6px}
.cz{margin:84px 0 0}
.case .cs-figs{margin-top:20px}.cz-res+div{margin-top:56px}
.cz-hd{display:flex;align-items:baseline;gap:16px;margin:0 0 26px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.cz-lab{font-size:11.5px;letter-spacing:.2em;color:var(--gold-d);font-weight:700}
.cz-hd h2{margin:0;font-family:var(--serif);font-weight:900;font-size:clamp(24px,2.6vw,30px);color:var(--ink)}
.cz-body h3,.cz-ext h3{font-size:15px;margin:22px 0 6px;color:var(--ink)}
.cz-body h3:first-child{margin-top:0}
.cz p{font-size:16.5px;line-height:1.95;color:var(--ink-2);max-width:40em;margin:0}
.cz-cards{list-style:none;margin:0;padding:0;display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}
.cz-n3{grid-template-columns:repeat(3,minmax(0,1fr))}
.cz-c{border:1px solid var(--line);border-radius:6px;padding:22px 22px 24px;background:var(--card,#fff)}
.cz-cn{display:block;font-family:var(--serif);font-weight:900;font-size:34px;line-height:1;color:var(--gold);margin:0 0 14px}
.cz-c h3{margin:0 0 8px;font-size:17px;color:var(--ink)}
.cz-c p{font-size:14.5px;line-height:1.8}
.cz-sts{list-style:none;margin:0;padding:0;counter-reset:none}
.cz-st{display:grid;grid-template-columns:120px minmax(0,1fr);column-gap:28px;padding:0 0 46px}
.cz-st>.cz-sn{grid-row:1/span 3;font-size:12px;letter-spacing:.16em;font-weight:700;color:var(--gold-d);padding-top:6px;border-top:2px solid var(--gold);height:max-content}
.cz-st h3{margin:0 0 10px;font-family:var(--serif);font-weight:900;font-size:22px;color:var(--ink)}
.cz-st>.cz-media{grid-column:2}
.cz-media{margin:22px 0 0}
.cz-media .figwrap,.cz-media .shots{margin:0 0 14px}
.cz-res{background:var(--ink);color:#f4efe4;padding:42px 40px 44px;border-radius:8px}
.cz-res .cz-hd{border-color:rgba(255,255,255,.14)}
.cz-res .cz-hd h2{color:#f4efe4}.cz-res .cz-lab{color:var(--gold)}
.cz-res .cs-nb{margin:0 0 26px}
.cz-res .nb-v{color:var(--gold)}
.cz-res .nb-l{color:rgba(244,239,228,.7)!important}
.cz-res p{color:rgba(244,239,228,.9)}
.cz-res .cz-rl{font-size:18px;line-height:1.85}
.cz-res .cz-ext h3{color:#f4efe4}
.cz-res figcaption,.cz-res .figcap{color:rgba(244,239,228,.7)}
@media (max-width:820px){
  .cz-meta dl{grid-template-columns:1fr 1fr}
  .cz-cards,.cz-n3{grid-template-columns:1fr}
  .cz-st{grid-template-columns:minmax(0,1fr)}.cz-st>*{min-width:0}.cz-st>.cz-sn{grid-row:auto;border-top:0;padding:0;margin:0 0 6px}
  .cz-st>.cz-media{grid-column:1}
  .cz-res{padding:30px 20px 32px;margin-left:-4px;margin-right:-4px}
  .cz{margin-top:64px}
}
.cs-nb .nb-v{font-size:clamp(30px,3.6vw,46px)}
@media (max-width:480px){.cs-nb .nb-v{font-size:min(30px,15.5cqi,8vw)}.nb-c{min-width:0}}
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
      var p = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - p, 3);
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
    }, {threshold: 0, rootMargin: "0px 0px -4% 0px"});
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
/* 關於我 */
.ab{display:grid;grid-template-columns:1.25fr 1fr;gap:56px;align-items:start}
.ab h2{margin:0 0 18px}
.ab-lede{font-size:16.5px;line-height:1.95;margin:0 0 18px;color:var(--ink-2)}
.ab-go a{color:var(--gold-d);font-weight:600;text-decoration:none;border-bottom:1px solid var(--gold)}
.ab-r{display:grid;grid-template-columns:5.5em 1fr;gap:16px 20px;margin:6px 0 0;padding:22px 0 0;border-top:1px solid var(--line)}
.ab-r dt{font-size:12.5px;letter-spacing:.06em;color:var(--muted);padding-top:3px}
.ab-r dd{margin:0;font-size:15px;line-height:1.75}
@media (max-width:820px){.ab{grid-template-columns:1fr;gap:22px}}
/* 連結卡 */
.lk{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
@media (max-width:900px){.lk{grid-template-columns:repeat(2,minmax(0,1fr))}.lk>*{min-width:0}.lk>* *{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
.lk a{display:grid;grid-template-columns:22px 1fr auto;grid-template-rows:auto auto;column-gap:12px;align-items:center;
  padding:14px 16px;border:1px solid var(--line);border-radius:10px;text-decoration:none;color:var(--ink);background:var(--card,transparent);
  transition:border-color .2s,transform .2s}
.lk a:hover{border-color:var(--gold);transform:translateY(-1px)}
.lk svg{grid-row:span 2;width:20px;height:20px;fill:currentColor}
.lk svg.ln,.foot-soc svg.ln{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.lk svg .dot,.foot-soc svg .dot{fill:currentColor;stroke:none}
.lk-t{font-weight:600;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lk a{align-items:start}
.dm-go{display:flex;flex-wrap:wrap;gap:6px 22px;margin:0}.lk-s{grid-column:2;font-size:12.5px;color:var(--muted)}
.lk-go{grid-row:1/span 2;grid-column:3;color:var(--gold-d);font-size:14px}
.ct-lk{grid-column:1/-1;margin-top:8px}
.slp{display:grid;grid-template-columns:minmax(0,540px) minmax(0,1fr);gap:28px 48px;align-items:start}
.slp-s{padding-top:24px}
.slp-k{margin:0 0 10px;font-size:13px;letter-spacing:.06em;color:var(--muted)}.slp-k2{margin-top:28px}
.slp-m{display:inline-block;font-family:var(--serif);font-weight:900;font-size:clamp(19px,1.9vw,24px);color:var(--ink);text-decoration:none;border-bottom:2px solid var(--gold);overflow-wrap:anywhere}
.slp-m:hover{color:var(--gold-d)}
.lk.lk-col{grid-template-columns:1fr;max-width:380px}
@media (max-width:860px){.slp{grid-template-columns:1fr}.slp-s{padding-top:0}.lk.lk-col{max-width:none}}
.ct-hb{grid-column:1/-1}.ct-hb .ct-k2{margin-top:0}
@media (min-width:821px){.ap2s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 28px;align-items:start}}
.foot-soc{display:flex;gap:14px;margin:0 0 10px}
.foot-soc a{color:var(--muted);display:inline-flex}.foot-soc a:hover{color:var(--gold-d)}
.foot-soc svg{width:19px;height:19px;fill:currentColor}
/* 手機底部膠囊導覽 */
.pill{display:none}
@media (max-width:760px){
  .pill{display:flex;position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:16;
    gap:2px;padding:5px;border-radius:999px;background:rgba(21,20,15,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
    box-shadow:0 8px 28px rgba(0,0,0,.25);border:1px solid rgba(224,173,58,.28)}
  .pill a{color:rgba(244,239,228,.75);text-decoration:none;font-size:13.5px;letter-spacing:.06em;padding:9px 15px;border-radius:999px;transition:background .2s,color .2s}
  .pill a.on{background:#e0ad3a;color:#15140f;font-weight:600}
  .pill a{white-space:nowrap;flex:0 0 auto}
  .fab{bottom:calc(78px + env(safe-area-inset-bottom))!important;right:12px!important}
  .fab button{width:42px!important;height:42px!important}
  body{padding-bottom:76px}
}
/* Loading：每次開瀏覽器第一次進站才出現，最多 1.2 秒 */
.ld{display:none}
.ld-on .ld{display:flex;position:fixed;inset:0;z-index:60;background:#15140f;color:#f4efe4;align-items:center;justify-content:center;
  transition:opacity .3s ease,visibility .3s}
.ld-on.ld-done .ld{opacity:0;visibility:hidden}
.ld-in{display:flex;flex-direction:column;align-items:center;gap:10px}
.ld-n{font-family:var(--serif);font-size:34px;font-weight:700;letter-spacing:.12em}
.ld-e{font-size:11px;letter-spacing:.4em;color:#e0ad3a}
.ld-bar{width:180px;height:2px;background:rgba(244,239,228,.15);margin-top:14px;overflow:hidden}
.ld-bar i{display:block;height:100%;width:100%;background:#e0ad3a;transform-origin:left;transform:scaleX(0);animation:ldbar .4s cubic-bezier(.6,.1,.2,1) forwards}
.ld-t{font-size:12px;letter-spacing:.2em;opacity:.55;margin-top:4px}
@keyframes ldbar{to{transform:scaleX(1)}}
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
.burger span{display:block;width:22px;height:2px;background:var(--ink);transition:transform .2s}
.burger.on span:first-child{transform:translateY(3.5px) rotate(45deg)}
.burger.on span:last-child{transform:translateY(-3.5px) rotate(-45deg)}
.menu{position:fixed;inset:0;padding-top:49px;background:var(--page);z-index:17;overflow:auto}.menu-x{position:absolute;top:62px;right:max(20px,calc((100vw - 1100px)/2));background:none;border:1px solid var(--line);border-radius:999px;width:38px;height:38px;padding:0;font:inherit;font-size:20px;line-height:1;color:var(--ink-2);cursor:pointer}.menu-x:hover{border-color:var(--accent);color:var(--accent)}
.menu-in{display:grid;grid-template-columns:1.3fr 1fr;gap:48px;padding-top:54px;padding-bottom:54px}
.menu-h{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);
  margin:0 0 18px;font-weight:600}.menu-h2{margin-top:36px}
.menu-cases{list-style:none;counter-reset:mc;margin:0;padding:0}
.menu-cases li{border-top:1px solid var(--line)}
.menu-cases a{display:block;padding:15px 0;text-decoration:none;font-family:var(--serif);
  font-weight:700;font-size:19px;line-height:1.4}
.menu-cases a::before{counter-increment:mc;content:counter(mc,decimal-leading-zero);
  font-family:var(--sans);font-weight:400;font-size:12px;color:var(--muted);margin-right:14px;
  font-variant-numeric:tabular-nums}
.menu-cases a:hover{color:var(--accent)}
.menu-cases a{display:grid;grid-template-columns:30px 1fr;align-items:baseline}.menu-cases a::before{grid-row:1/span 4;margin-right:0}
.mc-k{display:block;font-family:var(--sans);font-weight:400;font-size:12.5px;color:var(--muted);margin:4px 0 0;grid-column:2;letter-spacing:.02em}
.menu-list{list-style:none;margin:0;padding:0}
.menu-list li{border-top:1px solid var(--line)}
.menu-list a{display:block;padding:12px 0;text-decoration:none;font-size:15px;color:var(--ink-2)}
.menu-list a:hover{color:var(--ink)}
@media (max-width:760px){.menu-in{grid-template-columns:1fr;gap:28px;padding-top:30px}.menu-col-2{order:-1}.menu-col-2 .menu-list{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:8px}.menu-col-2 .menu-list li,.menu-col-2 .menu-list a{height:100%;box-sizing:border-box}.menu-col-2 .menu-list a{display:flex!important;align-items:center}.menu-col-2 .menu-list li{border:0}.menu-col-2 .menu-list a{padding:11px 12px!important;border:1px solid var(--line);border-radius:6px;font-size:14px;color:var(--ink);line-height:1.35}.menu-cases a{padding:12px 0;font-size:17px}}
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
.fc-img img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:top;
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
@media (max-width:620px){.fcs .fc-r{display:none}.fcs .fc-sk{font-size:12px;margin-bottom:8px}}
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
.row-n{display:block;font-weight:700;font-size:17px;line-height:1.4;margin-bottom:2px}.row-m:has(.row-n) .row-t{font-weight:500;font-size:14.5px;opacity:.75}.row-t{font-weight:600;font-size:15.5px}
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
@media (max-width:620px){.sks{-webkit-mask-image:linear-gradient(90deg,#000 82%,transparent);mask-image:linear-gradient(90deg,#000 82%,transparent);padding-right:24px}}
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
  .shots-3,.shots-2,.shots-1{grid-template-columns:minmax(0,100%)}
  .tl li{grid-template-columns:1fr}
  .tl-r,.tl-n,.tl-pj{grid-column:1}
  .hero{padding:56px 0 16px}
  .hns{gap:26px 36px}
}
"""


SKILL_GROUPS = [('資料與分析', 'Data & analytics', ['SQL', 'Python', 'scikit-learn', 'ETL', '資料分析', '資料庫設計', '資料視覺化', 'Power BI', 'Tableau', 'API 串接 (REST)', '指標設計 (KPI)', '機器學習', '自然語言處理 (NLP)', '特徵工程', '模型評估', '分群分析 (Clustering)', '空間資料分析', '演算法效能優化', '自動化流程', '資料去識別化', '商業分析 (BA)', 'PostgreSQL', '網路爬蟲', '地理編碼 (Geocoding)', 'Google Analytics (GA4)']),
                ('AI 應用', 'AI applications', ['RAG', 'LLM 應用', 'Claude API', 'MCP', 'BM25', 'Embedding']),
                ('專案與交付', 'Delivery', ['專案管理', '風險管理', '利害關係人管理', '跨部門協作', '系統整合', '時程管控', '人力資源規劃', '工時分析', '試算模型']),
                ('採購、成本與財務', 'Sourcing & finance', ['採購發包', '供應商管理', '議價談判', '合約管理', '標單審查', '專案成本控管', '成本分析', '成本談判', '現金流管理', '財務分析', '財務模型', '管理報表', '情境模擬', 'Excel 建模']),
                ('商業與產品', 'Business & product', ['商業開發', '市場進入策略 (GTM)', '投資人關係 (IR)', '募資簡報', 'CRM 系統設計', '銷售漏斗分析', '轉換率分析', '市場區隔分析', '受眾分析', '競品與市場研究', '使用者研究', '問卷設計', '產品定位', '活動企劃', '贊助提案', 'SEO']),
                ('法規與公部門', 'Compliance & public sector', ['法規遵循', '公部門標案', '投標文件撰寫 (RFP)', '政府機關溝通', '技術文件審查', '跨境法規研究', '個資合規']),
                ('文件與溝通', 'Writing & communication', ['技術文件撰寫', '商業簡報', '簡報設計', '財務敘事', '決策支援報告']),
                ('工具與軟體', 'Tools', ['Excel', 'Word', 'PowerPoint', 'Android 開發', 'Kotlin', 'Jetpack Compose', 'Firebase', '產品上架', 'Capacitor', 'Google Play Console', 'JavaScript', 'OpenStreetMap', '生成式 AI 工具應用']),
                ('設計與影像', 'Design & media', ['Canva', '影片剪輯', 'Lightroom', '人像攝影']),
                ('後端與雲端', 'Backend & cloud', ['Supabase', 'Cloudflare Workers', 'Cloudflare D1', '資料權限設計 (RLS)', 'CI/CD', '自動化測試'])]


def rs_flow():
    """RelateStats 功能連動圖：照 app 原始碼的實際跳轉畫（底部 5 個分頁、圖表點下去的篩選排行、聯絡人詳情）。"""
    thumbs = [("rs-01", "總覽", "點 App 圓餅的一塊"), ("rs-04", "關係分布", "點標籤圓餅的一塊"),
              ("rs-06", "趨勢分析", "點平日／週末、群組／個人、時段"), ("rs-03", "排行", "點任一個人"),
              ("rs-05", "聯絡人", "點任一個人")]
    g = ""
    for i, (img, name, act) in enumerate(thumbs):
        x = 30 + i * 214
        g += (f'<text x="{x + 66}" y="26" class="rf-h" text-anchor="middle">{name}</text>'
              f'<rect x="{x - 4}" y="36" width="140" height="244" rx="18" class="rf-ph"/>'
              f'<image href="{IMG_UP}img/ui/{img}.jpg" x="{x + 4}" y="44" width="124" height="228" preserveAspectRatio="xMidYMin slice"/>'
              f'<text x="{x + 66}" y="302" class="rf-a" text-anchor="middle">{act}</text>')
    arrows = ""
    for i in range(3):
        cx = 96 + i * 214
        arrows += f'<path d="M{cx} 314 L{cx} 368" class="rf-l" marker-end="url(#rfm)"/>'
    for i in (3, 4):
        cx = 96 + i * 214
        arrows += f'<path d="M{cx} 314 L{cx} 470" class="rf-l" marker-end="url(#rfm)"/>'
    from fig_en import to_en
    svg = f"""<svg viewBox="0 0 1100 560" role="img" aria-label="RelateStats 功能連動：從總覽、關係分布、趨勢分析的圖表點下去，會打開篩選過的互動對象排行，再點人進到聯絡人詳情；排行和聯絡人頁也能直接點人進詳情。">
<defs><marker id="rfm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="rf-mk"/></marker></defs>
{g}{arrows}
<rect x="30" y="372" width="610" height="64" rx="10" class="rf-b"/>
<text x="335" y="400" class="rf-bt" text-anchor="middle">篩選過的互動對象排行（彈出視窗）</text>
<text x="335" y="422" class="rf-bs" text-anchor="middle">只算剛剛點的那一塊：某個 App、某個標籤、平日或週末⋯</text>
<path d="M335 436 L335 470" class="rf-l" marker-end="url(#rfm)"/>
<rect x="200" y="474" width="870" height="64" rx="10" class="rf-b rf-b2"/>
<text x="635" y="502" class="rf-bt" text-anchor="middle">聯絡人詳情</text>
<text x="635" y="524" class="rf-bs" text-anchor="middle">跟這個人的互動時間、訊息數、在哪些 App；改了分類標籤，關係分布的圓餅跟著變</text>

</svg>"""
    svg_en = to_en(svg).replace("rfm", "rfmE")
    return f"""<figure class="rf"><div class="figwrap"><p class="swipe"><span class="zh">圖可以左右滑動</span><span class="en">Swipe sideways</span></p>
<div class="zh">{svg}</div><div class="en">{svg_en}</div></div>
<figcaption><span class="zh">照 app 原始碼裡的跳轉畫的。底部有總覽、排行、洞察、聯絡人、設定 5 個分頁。圖表都能點，點了會列出那一塊裡的人。</span><span class="en">How screens connect, drawn from the app's actual navigation code. Every chart is tappable and opens the people behind that slice.</span></figcaption></figure>"""


# 攝影頁最上面、首頁預覽用的照片（依好看程度排）
# 攝影頁只放挑過的 25 張，分四段，照看的人的順序排：
# 先用舞台抓住注意力（最強的放第一張），再看人，接著安靜下來看光，最後停在天空。
# 每段第一張放大，同一段裡直幅橫幅交錯，手機上滑起來不會連續好幾張長得一樣。
PHOTO_CHAPTERS = [
    ("people", "人", "People", ["ph26", "ph79", "ph82", "ph21", "ph112", "ph77", "ph86", "ph75", "ph80", "ph78", "ph83", "ph84", "ph87", "ph89", "ph81", "ph90", "ph88", "ph85", "ph91", "ph48", "ph73", "ph19", "ph74", "ph31", "ph07", "ph32", "ph43"]),
    ("stage", "舞台", "Stage", ["ph42", "ph95", "ph09", "ph92", "ph49", "ph124", "ph94", "ph03", "ph96", "ph125", "ph93", "ph97", "ph126", "ph45", "ph47", "ph127", "ph44"]),  # 韓舞快閃 ph13/ph16、旗袍 ph76 拿掉（她 2026-12-21）
    ("scene", "現場", "On set", ["ph98", "ph99", "ph109", "ph100", "ph110", "ph101", "ph102", "ph108", "ph103", "ph111", "ph104", "ph107", "ph105", "ph106", "ph113"]),  # 短片拍攝側拍＋梅竹賽（她 2026-12-18 給的雲端資料夾）
    ("light", "光", "Light", ["ph15", "ph27", "ph120", "ph01", "ph116", "ph40", "ph117", "ph36"]),
    ("city", "城市", "City", ["ph62", "ph122", "ph65", "ph114", "ph63", "ph115", "ph69", "ph123", "ph66"]),
    ("sky", "天空", "Sky", ["ph64", "ph118", "ph05", "ph121", "ph67", "ph119", "ph68", "ph28", "ph08"]),
]
PHOTO_BEST = ["ph26", "ph42", "ph15"]  # 首頁預覽三張：舞台、人、光各一；韓舞社成發不放外面（她 2026-12-18），舞台換九降風音樂節


def dp_tabs(cur):
    """設計與攝影共用一個入口：頁首兩個分頁切換。"""
    def a(href, zh, en, k):
        on = ' aria-current="page"' if k == cur else ""
        return f'<a href="{href}"{on}><span class="zh">{zh}</span><span class="en">{en}</span></a>'
    return ('<style>.dp-tabs{display:inline-flex;gap:4px;padding:4px;margin:0 0 22px;border:1px solid rgba(214,177,88,.45);border-radius:4px}'
            '.dp-tabs a{padding:7px 18px;border-radius:2px;font-size:14px;letter-spacing:.06em;color:inherit;text-decoration:none;opacity:.75}'
            '.dp-tabs a:hover{opacity:1}.dp-tabs a[aria-current]{background:var(--gold);color:#15140f;opacity:1;font-weight:600}</style>'
            '<nav class="dp-tabs" aria-label="設計與攝影">'
            + a("design.html", "設計", "Design", "d") + a("photo.html", "攝影", "Photography", "p") + "</nav>")

# 單位與作品牆：做過事的單位（文字牌，不放別人的 logo 檔）＋作品封面（不裁切，照原比例排）
GAL_ORGS = [  # (中文, 英文, 關係中文, 關係英文)
    ("集星資通", "JustXtar", "工作 · 業務專案經理，同時管 20 多件案子", "Work · Business project manager, 20+ projects at once"), ("AirQuant", "AirQuant", "工作 · 量化交易新創", "Work · Quant-trading start-up"),
    ("燦通國際資產管理", "CrypToDAM", "實習 · Web3 與數位資產投資", "Internship · Web3 and digital-asset investing"), ("小數據所", "Small Data Office", "自己的品牌 · 壽星日和自己做的 app", "My studio · Birthday Deals and my own apps"),
    ("台灣電力公司", "Taipower", "客戶 · 停車場系統送審", "Client · parking-system submittal"),
    ("桃園市政府", "Taoyuan City Government", "客戶 · 公共工程送審", "Client · public-works submittals"),
    ("台灣水泥", "Taiwan Cement", "客戶", "Client"),
    ("伊甸基金會", "Eden Social Welfare Foundation", "客戶", "Client"),
    ("COMPUTEX 台北國際電腦展", "COMPUTEX Taipei", "智慧廁所展出專案", "COMPUTEX smart restroom"),
    ("國立清華大學", "National Tsing Hua University", "經濟學系 · 2021–2025", "B.A. Economics · 2021–2025"),
    ("梅竹工作會", "NTHU Meichu Games Committee", "活動策畫 · 行銷長", "Event planning · Head of marketing"),
    ("清大科技管理學院", "NTHU College of Technology Management", "150 人營隊副召集人", "Deputy lead, 150-camper camp"),
    ("清大人文社會學院", "NTHU College of Humanities and Social Sciences", "公演公關長", "Head of PR, annual production"),
    ("新竹市政府勞工局", "Hsinchu City Labor Affairs Dept.", "高齡者職缺媒合平台", "Job-matching platform for older workers"),
    ("新竹市政府", "Hsinchu City Government", "黑客松題目", "Hackathon brief"),
    ("永豐金控", "SinoPac Holdings", "校園競賽", "Campus competition"),
    ("科學月刊", "Science Monthly", "個案競賽", "Case competition"),
    ("Google", "Google", "GA4、CM360、Gemini 證照", "GA4, CM360 and Gemini certifications"),
    ("Google Play", "Google Play", "上架兩支 app", "Two apps published"),
    ("Chrome 線上應用程式商店", "Chrome Web Store", "上架 Costline", "Costline published"),
    ("風神祭", "Wind Top Fest", "新竹音樂祭 · 志工", "Hsinchu music festival · Volunteer"),
    ("白晝之夜", "Nuit Blanche Taipei", "臺北整夜藝術節 · 志工", "All-night arts festival · Volunteer"),
]
GAL_ORGS_PRIVATE = []


GAL_LOGO = {  # 單位中文名 → img/logo/ 檔名；沒有的就只放文字
    "集星資通": "justxtar.svg", "AirQuant": "airquant.png", "燦通國際資產管理": "cryptodam.png", "小數據所": "smalldata.svg",
    "國立清華大學": "nthu.png", "梅竹工作會": "meichu.png", "Google Play": "googleplay.png",
    "新竹市政府勞工局": "hccg.svg", "新竹市政府": "hccg.svg", "玉山銀行": "esun.png", "科學月刊": "scimonth.png",
    "美國伊利諾大學": "illinois.png", "風神祭": "windtop.png", "Google": "google.svg", "台灣電力公司": "taipower.svg", "桃園市政府": "tycg.png", "台灣水泥": "taiwancement.svg", "伊甸基金會": "eden.svg", "COMPUTEX 台北國際電腦展": "computex.svg", "永豐金控": "sinopac.svg", "Chrome 線上應用程式商店": "chromewebstore.svg", "清大科技管理學院": "nthu.png", "清大人文社會學院": "nthu.png", "白晝之夜": "nuitblanche.png",
}


GAL_TOOLS = [("SQL", "資料查詢", "Querying"), ("Python", "分析與自動化", "Analysis and automation"),
             ("Power BI", "報表與儀表板", "Dashboards"), ("Tableau", "視覺化", "Visualisation"),
             ("Excel · Google Sheets", "財務模型、追蹤表", "Models and trackers"), ("Google Analytics 4", "網站流量", "Web analytics"),
             ("Figma", "介面與簡報設計", "UI and deck design"), ("Supabase · PostgreSQL", "資料庫", "Database"),
             ("Cloudflare", "網站上線", "Hosting"), ("Claude Code", "AI 協作開發", "AI-assisted development")]


# 作品牆（她 2026-12-18：截圖太小、看不出是什麼）：截圖先裁成 16:10 只留重點那塊（img/gal/），
# 每張附「類型」和一句「這是什麼」，分成工作／自己的產品／分析與儀表板三組，設計和攝影各一組。
GAL_WORK = [  # (組中文, 組英文, [(圖, 名稱中文, 名稱英文, 類型中文, 類型英文, 說明中文, 說明英文, 連結鍵或網址)])
    ("工作", "At work", [
        ("img/gal/jx-billing.jpg", "機電案請款與現金流", "MEP billing and cash flow", "報表", "Report", "每期請款和收款排在一起，看哪個月現金會吃緊", "Billing and collections side by side, to spot the tight months", "work/billing-forecast.html"),
        ("img/gal/jx-spec.jpg", "材料送審", "Material submittals", "文件", "Document", "公部門送審文件裡的系統架構圖；桃園案 19 本由我撰寫", "A system diagram from a public-sector submittal; I wrote all 19 volumes for one site", "j-public"),
        ("img/gal/helper-demo.jpg", "工程成本控管（試用版）", "Construction cost control (demo)", "工具", "Tool", "預算、已花、完成比例放在一起，超支的項目先跳出來", "Budget, spend and progress together; overruns surface first", "https://engineering-helper-tw.netlify.app/demo/?demo"),
        ("img/gal/ops-demo.jpg", "資金流量表（試用版）", "Cash-flow forecast (demo)", "工具", "Tool", "輸入存款和收付款日期，算出哪一週錢會不夠", "Enter balances and due dates to see which week runs short", "https://ops-helper-tw.netlify.app/demo/?demo"),
        ("img/gal/helper.jpg", "工務幫手", "Site Office Helper", "網站", "Website", "工程文書代辦的接案網站：送審、計價、成本報表", "A freelance site for construction paperwork: submittals, billing, cost reports", "s-helper")]),
    ("自己做的產品", "My own products", [
        ("img/gal/birthday.jpg", "壽星日", "Birthday Deals", "網站", "Website", "台灣生日優惠整理站，使用者一起回報哪些優惠真的能用", "Taiwan birthday deals, with users reporting which ones actually work", "s-birthday"),
        ("img/gal/twdeals.jpg", "好康地圖", "Deals Map", "網站", "Website", "每天自動抓全台優惠，依早餐、當天最後一天這類情境分類", "Deals scraped daily and sorted by situation", "s-venues"),
        ("img/gal/bandary.jpg", "Bandary 聽團曆", "Bandary", "App", "App", "記錄看過的演出：票根、照片、歌單放在同一頁", "A log of gigs: tickets, photos and setlists on one page", "s-apps"),
        ("img/gal/relatestats.jpg", "RelateStats 社交時間統計", "RelateStats", "App", "App", "算你把時間花在誰身上；沒有網路權限，資料不離開手機", "Who you spend your time with; no network access, data stays on the phone", "s-apps"),
        ("img/gal/costline.jpg", "Costline", "Costline", "Chrome 擴充", "Chrome extension", "看持股離自己的成本線多遠", "How far each holding is from your cost line", "index.html#demos"),
        ("img/gal/brand.jpg", "小數據所", "Small Data Office", "品牌頁", "Brand page", "我做的 app 和網站都放在這個品牌底下", "The label my apps and sites live under", "https://afortunadofu-bot.github.io/celinefubrandpage/")]),
    ("分析與儀表板", "Analysis and dashboards", [
        ("img/gal/bd-dash.jpg", "壽星日營運指標", "Birthday Deals metrics", "後台", "Admin", "站內儀表板：瀏覽、回報、會員數，每天自動更新", "In-site dashboard: views, reports and members, updated daily", "work/birthday-deals.html"),
        ("img/gal/tw-map.jpg", "自動找商圈", "Finding shopping districts", "分析", "Analysis", "用 DBSCAN 把 21,209 家店的座標自動分成商圈", "DBSCAN on 21,209 store locations to find shopping districts", "work/venue-clusters.html"),
        ("img/gal/powerbi.jpg", "Power BI 儀表板", "Power BI dashboard", "儀表板", "Dashboard", "壽星日的優惠資料做成 Power BI 報表", "Birthday Deals offer data as a Power BI report", "work/bi-dashboards.html"),
        ("img/gal/tableau.jpg", "Tableau 儀表板", "Tableau dashboard", "儀表板", "Dashboard", "同一份資料用 Tableau 再做一次，比較兩套工具", "The same data rebuilt in Tableau to compare the tools", "work/bi-dashboards.html")]),
]


GW_FOLD = 4  # 手機上一組超過 4 件先收起來，停留幾秒或按按鈕才展開（她 2026-12-18：不然很難滑）


def gw_group(head, cards, n, cls="gw"):
    more = n - GW_FOLD
    fold = (f' gw-fold" data-n="{more}', f'<button type="button" class="gw-open"><span class="zh">還有 {more} 件 ↓</span>'
            f'<span class="en">{more} more ↓</span><i aria-hidden="true"></i></button>') if more > 1 else ('', '')  # 只多 1 件就不收，按鈕比那張卡還佔位
    return f'<section class="gw-g{fold[0]}">{head}<div class="{cls}">{cards}</div>{fold[1]}</section>'


def gallery_wall(d, up=""):
    pre = up + (IMG_UP if not up else "")
    def href(h):
        h = h if h.startswith(("http", "work/", "index.html")) else CASE_HREF.get(h, "index.html")
        return h if h.startswith("http") else up + h
    def card(im, zh, en, kz, ke, dz, de, h, cls="gw-c"):
        ext = ' target="_blank" rel="noopener"' if h.startswith("http") else ""
        return (f'<a class="{cls}" href="{href(h)}"{ext}><span class="gw-i"><img src="{pre}{esc(im)}" alt="{esc(zh)}" loading="lazy"></span>'
                f'<span class="gw-t"><i><span class="zh">{esc(kz)}</span><span class="en">{esc(ke)}</span></i>'
                f'<b><span class="zh">{esc(zh)}</span><span class="en">{esc(en)}</span></b>'
                + (f'<small><span class="zh">{esc(dz)}</span><span class="en">{esc(de)}</span></small>' if dz else "") + '</span></a>')
    out = ""
    for gz, ge, items in GAL_WORK:
        items = [x for x in items if (SITE / x[0]).exists()]
        out += gw_group(f'<h3><span class="zh">{gz}</span><span class="en">{ge}</span><em>{len(items)}</em></h3>',
                        "".join(card(*x) for x in items), len(items))
    des = [i for s_ in d.get("design", {}).get("sections", []) for i in s_["items"]][:10]
    out += gw_group(f'<h3><span class="zh">設計</span><span class="en">Design</span><em>{len(des)}</em></h3>',
                    "".join(card(i["img"], i["zh"], i["en"], "設計", "Design", "", "", "design.html", "gw-c") for i in des), len(des), "gw gw-v")
    ph = {x["img"].rsplit("/", 1)[-1][:-4]: x for x in d.get("photos", [])}
    pk = [ph[k] for k in PHOTO_BEST if k in ph]
    out += (f'<section class="gw-g"><h3><span class="zh">攝影</span><span class="en">Photography</span><em>{len(d.get("photos", []))}</em></h3><div class="gw gw-v">'
            + "".join(card(x["img"], x["zh"], x["en"], "攝影", "Photo", "", "", "photo.html") for x in pk)
            + f'<a class="gw-more" href="{up}photo.html"><span class="zh">看全部 {sum(len(c[3]) for c in PHOTO_CHAPTERS)} 張 →</span><span class="en">All {sum(len(c[3]) for c in PHOTO_CHAPTERS)} photos →</span></a></div></section>')
    return out + GW_JS


GW_JS = ("<script>(function(){var gs=[].slice.call(document.querySelectorAll('.gw-fold'));if(!gs.length)return;"
         "function open(g){if(g.classList.contains('gw-on'))return;g.classList.add('gw-on');}"
         "gs.forEach(function(g){g.querySelector('.gw-open').addEventListener('click',function(){open(g);});});"
         # 這組的上緣進到畫面上半、下緣還沒離開，連續停 2.5 秒就展開；滑過去就重算
         "var t0={};function chk(){if(!matchMedia('(max-width:620px)').matches)return;var vh=innerHeight,now=Date.now();"
         "gs.forEach(function(g,i){if(g.classList.contains('gw-on'))return;var r=g.getBoundingClientRect(),b=g.querySelector('.gw-open');"
         "var see=r.top<vh*.6&&r.bottom>vh*.35;if(!see){t0[i]=0;b.classList.remove('wait');return;}"
         "if(!t0[i]){t0[i]=now;b.classList.add('wait');}else if(now-t0[i]>2500)open(g);});}"
         "setInterval(chk,250);})();</script>")


def gallery_covers(d):
    pick = lambda k: CASE_HREF.get(k, "index.html")
    out = [("img/demo/birthday.jpg", "壽星日", "Birthday Deals", pick("s-birthday")),
           ("img/bd-dash.jpg", "壽星日營運指標", "Birthday Deals metrics", "work/birthday-deals.html"),
           ("img/demo/twdeals.jpg", "好康地圖", "Deals Map", pick("s-venues")),
           ("img/tw-map.jpg", "自動找商圈", "Finding shopping districts", "work/venue-clusters.html"),
           ("img/demo/bandary.jpg", "Bandary 聽團曆", "Bandary", pick("s-apps")),
           ("img/demo/relatestats.jpg", "RelateStats", "RelateStats", pick("s-apps")),
           ("img/jx-billing.jpg", "機電案請款與現金流", "MEP billing and cash flow", "work/billing-forecast.html"),
           ("img/jx-spec.jpg", "材料送審", "Material submittals", pick("j-public")),
           ("img/demo/helper.jpg", "工務幫手", "Site Office Helper", pick("s-helper")),
           ("img/demo/helper-demo.jpg", "工程成本控管試用版", "Construction cost control demo", "https://engineering-helper-tw.netlify.app/demo/?demo"),
           ("img/demo/ops-demo.jpg", "資金流量表試用版", "Cash-flow forecast demo", "https://ops-helper-tw.netlify.app/demo/?demo"),
           ("work/img/bi/powerbi.jpg", "Power BI 儀表板", "Power BI dashboard", "work/bi-dashboards.html"),
           ("work/img/bi/tableau.jpg", "Tableau 儀表板", "Tableau dashboard", "work/bi-dashboards.html"),
           ("img/demo/costline.jpg", "Costline", "Costline", "index.html#demos"),
           ("img/demo/brand.jpg", "小數據所", "Small Data Office", "https://afortunadofu-bot.github.io/celinefubrandpage/")]
    for it in [i for s_ in d.get("design", {}).get("sections", []) for i in s_["items"]][:10]:
        out.append((it["img"], it["zh"], it["en"], "design.html"))
    ph = {x["img"].rsplit("/", 1)[-1][:-4]: x for x in d.get("photos", [])}
    for k in PHOTO_BEST:
        if k in ph:
            out.append((ph[k]["img"], ph[k]["zh"], ph[k]["en"], "photo.html"))
    return [x for x in out if (SITE / x[0]).exists()]


GAL_CSS = """
.gl-orgs{list-style:none;margin:0 0 64px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0;
  border-top:1px solid var(--line);border-left:1px solid var(--line)}
.gl-orgs li{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:26px 20px 20px;min-height:116px;display:flex;flex-direction:column;justify-content:flex-start}
.gl-lg{height:64px;display:flex;align-items:center;margin-bottom:16px}
.gl-lg img{max-height:64px;max-width:150px;width:auto;height:auto;object-fit:contain;display:block;border-radius:6px}
.gl-mono i{width:64px;height:64px;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--gold);border-radius:6px;font-style:normal;font-family:var(--serif);font-weight:900;font-size:28px;color:var(--gold-d,var(--gold));background:rgba(224,173,58,.07)}
:root[data-theme="dark"] .gl-lg img{background:#fff;padding:4px}
.gl-orgs b{font-family:var(--serif);font-size:18px;line-height:1.3;font-weight:900;letter-spacing:.01em}
.gl-orgs b .en{font-family:"Archivo Black",sans-serif;font-weight:400;font-size:17px;letter-spacing:0}
.gl-orgs small{font-size:12px;letter-spacing:.08em;color:var(--muted);margin-top:auto;padding-top:12px}
.gl-orgs li:hover b{color:var(--gold-d,var(--gold))}
.gl-wall{columns:4 220px;column-gap:14px}
.gl-wall a{display:block;break-inside:avoid;margin:0 0 14px;color:inherit;text-decoration:none}
.gl-wall img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:3px;transition:transform .3s,border-color .3s}
.gl-wall a:hover img{border-color:var(--gold);transform:translateY(-2px)}
.gl-wall span.c{display:block;font-size:12.5px;color:var(--muted);margin-top:7px}
@media (max-width:620px){.gl-wall{columns:2;column-gap:10px}.gl-wall a{margin-bottom:12px}.gl-wall span.c{font-size:11.5px;margin-top:4px;line-height:1.4}}
.gl-h{font-size:13px;letter-spacing:.16em;color:var(--gold);margin:0 0 18px}
.gl-th{margin-top:56px}
.gl-tools{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.gl-tools li{border:1px solid var(--line);border-radius:4px;padding:14px 16px}.gl-tools b{display:block;font-size:15px}
.gl-tools small{display:block;font-size:12.5px;color:var(--muted);margin-top:3px}
.gl-end{margin:64px 0 24px;padding:28px 0 0;border-top:2px solid var(--ink);display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center}
.gl-end>p{flex:1 1 100%;margin:0;font-family:var(--serif);font-weight:900;font-size:clamp(20px,3vw,26px);line-height:1.4}
.gl-cloud{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:0 0 40px}
.gl-cloud .gl-c{position:relative;font:inherit;background:transparent;cursor:pointer;width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px 10px;border:1px solid var(--line);border-radius:6px;text-decoration:none;color:inherit;
  min-width:0;transition:border-color .2s,transform .2s}
.gl-cloud .gl-c:hover,.gl-cloud .gl-c.open{border-color:var(--gold);transform:translateY(-2px)}
.gl-tip{position:absolute;z-index:40;left:50%;top:calc(100% + 8px);width:max-content;max-width:230px;padding:11px 14px;border-radius:9px;background:var(--ink,#15140f);color:var(--paper,#faf8f3);
  text-align:left;font-size:12.5px;line-height:1.6;box-shadow:0 10px 26px rgba(0,0,0,.2);opacity:0;visibility:hidden;pointer-events:none;
  transform:translate(calc(-50% + var(--dx,0px)),6px);transition:opacity .16s,transform .16s,visibility .16s}
.gl-tip b{display:block;font-size:13.5px;margin-bottom:2px;color:var(--gold,#e0ad3a)}
.gl-c.open .gl-tip,.gl-c:focus-visible .gl-tip{opacity:1;visibility:visible;transform:translate(calc(-50% + var(--dx,0px)),0)}
@media (hover:hover){.gl-c:hover .gl-tip{opacity:1;visibility:visible;transform:translate(calc(-50% + var(--dx,0px)),0)}}
:root[data-theme="dark"] .gl-tip{background:#f3efe6;color:#15140f}:root[data-theme="dark"] .gl-tip b{color:#9a6b00}
.gl-cloud.in .gl-c.open,.gl-cloud.in .gl-c:hover{z-index:41}
.gl-cloud .gl-lg{height:44px;margin:0}.gl-cloud .gl-lg img{max-height:44px;max-width:80px}
.gl-cloud .gl-mono i{width:44px;height:44px;font-size:20px}
.gl-cloud .gl-c>span:not(.gl-lg):not(.gl-tip){font-size:11.5px;line-height:1.3;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-2)}
.gl-cloud.wait .gl-c{opacity:0;transform:translateY(10px) scale(.85)}
.gl-cloud.in .gl-c{opacity:1;transform:none;transition:opacity .45s calc(var(--i)*45ms),transform .55s cubic-bezier(.3,1.5,.5,1) calc(var(--i)*45ms),border-color .2s}
.gl-dt{margin-top:8px}
.gl-orgs li{scroll-margin-top:90px}.gl-orgs li:target{background:rgba(224,173,58,.1)}
@media (max-width:620px){
  .gl-cloud{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .gl-cloud .gl-c{padding:9px 3px 7px;gap:4px}.gl-cloud .gl-lg{height:34px}.gl-cloud .gl-lg img{max-height:34px;max-width:58px}
  .gl-cloud .gl-mono i{width:34px;height:34px;font-size:16px}.gl-cloud .gl-c>span:not(.gl-lg):not(.gl-tip){font-size:10px}
  .gl-orgs{grid-template-columns:1fr 1fr}
  .gl-orgs li{padding:16px 12px 14px;min-height:0}.gl-lg{height:40px;margin-bottom:10px}.gl-lg img{max-height:40px;max-width:100px}
  .gl-mono i{width:40px;height:40px;font-size:18px}.gl-orgs b{font-size:15px}.gl-orgs b .en{font-size:14px}.gl-orgs small{font-size:11px;letter-spacing:.04em}
}
.gl-mq{margin:0 0 44px;--gap:14px}
.gl-row{overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;padding:6px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.gl-row::-webkit-scrollbar{display:none}.gl-row.drag{cursor:grabbing}.gl-row.drag .gl-c{pointer-events:none}
.gl-trk{display:flex;gap:var(--gap);width:max-content;will-change:transform}
.gl-mq .gl-c{flex:none;width:180px;height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:14px 12px;
  font:inherit;color:inherit;background:var(--paper,#fff);border:1px solid var(--line);border-radius:10px;cursor:pointer;transition:border-color .2s,transform .2s,box-shadow .2s}
.gl-mq .gl-c:hover,.gl-mq .gl-c.on{border-color:var(--gold);transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.08)}
.gl-mq .gl-lg{height:64px;margin:0}.gl-mq .gl-lg img{max-height:64px;max-width:140px}
.gl-mq .gl-mono i{width:64px;height:64px;font-size:28px}
.gl-n{font-size:13px;line-height:1.3;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-2)}
.gl-say{margin:14px auto 0;max-width:640px;min-height:3.4em;text-align:center;font-size:14px;line-height:1.6;color:var(--muted)}
.gl-say.on{color:var(--ink)}.gl-say b{display:block;font-family:var(--serif);font-size:17px;color:var(--gold-d,var(--gold))}
@media (prefers-reduced-motion:reduce){.gl-trk>[aria-hidden]{display:none}}
@media (max-width:620px){.gl-mq{--gap:10px}.gl-mq .gl-c{width:128px;height:104px;gap:8px}.gl-mq .gl-lg{height:44px}.gl-mq .gl-lg img{max-height:44px;max-width:100px}
  .gl-mq .gl-mono i{width:44px;height:44px;font-size:20px}.gl-n{font-size:11.5px}.gl-say{font-size:13px}}
.gw-g{margin:0 0 40px}.gw-g h3{display:flex;align-items:baseline;gap:10px;margin:0 0 14px;font-family:var(--serif);font-size:20px;font-weight:900}
.gw-g h3 em{font-style:normal;font-family:"Archivo Black",sans-serif;font-size:13px;color:var(--gold-d,var(--gold))}
.gw{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.gw-c{display:flex;flex-direction:column;color:inherit;text-decoration:none;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card,#fff);transition:border-color .2s,transform .2s,box-shadow .2s}
.gw-c:hover{border-color:var(--gold);transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.08)}
.gw-i{display:block;aspect-ratio:16/10;overflow:hidden;background:#f3efe6;border-bottom:1px solid var(--line)}
.gw-i img{display:block;width:100%;height:100%;object-fit:cover;object-position:top left}
.gw-t{display:flex;flex-direction:column;gap:4px;padding:12px 14px 14px}
.gw-t i{align-self:flex-start;font-style:normal;font-size:11px;letter-spacing:.08em;padding:2px 8px;border-radius:9px;background:rgba(224,173,58,.16);color:var(--gold-d,#9a6b00)}
.gw-t b{font-size:15.5px;line-height:1.35}.gw-t small{font-size:12.5px;line-height:1.55;color:var(--muted)}
.gw-v{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}.gw-v .gw-i{aspect-ratio:4/5}.gw-v .gw-i img{object-position:center}
.gw-open{display:none}
@media (max-width:620px){.gw-fold:not(.gw-on) .gw>:nth-child(n+5){display:none}
  .gw-fold .gw-open{display:flex;align-items:center;justify-content:center;gap:8px;position:relative;overflow:hidden;width:100%;margin:10px 0 0;padding:11px 0;border:1px dashed var(--gold);border-radius:10px;background:none;font:inherit;font-size:13.5px;font-weight:700;color:var(--gold-d,var(--gold));cursor:pointer}
  .gw-open i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--gold);transform:scaleX(0);transform-origin:left}
  .gw-open.wait i{transform:scaleX(1);transition:transform 2.5s linear}
  .gw-fold.gw-on .gw-open{display:none}
  .gw-fold.gw-on .gw>:nth-child(n+5){animation:hxFade .4s both}}
.gw-more{display:flex;align-items:center;justify-content:center;border:1px dashed var(--gold);border-radius:10px;color:var(--gold-d,var(--gold));text-decoration:none;font-weight:700;min-height:120px}
@media (max-width:620px){.gw{grid-template-columns:1fr 1fr;gap:10px}.gw-t{padding:9px 10px 11px}.gw-t b{font-size:13.5px}.gw-t small{font-size:11.5px}.gw-g h3{font-size:17px}}
"""


def org_cloud(up="", private=False, inner=False):
    """單位 LOGO 牆：三排大 logo，自己慢慢跑（中間那排反方向），可以用手指滑、滑鼠拖；她 2026-12-18 嫌兩排太少、要能左右滑。
    點一格（電腦滑鼠移上去）下面那行就換成「在那裡做了什麼」。她 2026-12-18 從五種樣式選了 A。"""
    orgs = GAL_ORGS + (GAL_ORGS_PRIVATE if private else [])
    pre = up + (IMG_UP if not up else "")
    def logo(zh):
        f = GAL_LOGO.get(zh)
        return (f'<span class="gl-lg"><img src="{pre}img/logo/{f}" alt="" loading="lazy"></span>' if f
                else f'<span class="gl-lg gl-mono" aria-hidden="true"><i>{esc(zh[0])}</i></span>')
    def cell(k, o, dup):
        zh, en, rz, re_ = o
        extra = ' tabindex="-1" aria-hidden="true"' if dup else ""
        return (f'<button type="button" class="gl-c" data-k="{k}"{extra}>{logo(zh)}'
                f'<span class="gl-n"><span class="zh">{esc(zh)}</span><span class="en">{esc(en)}</span></span></button>')
    rows = ""
    for r, part in enumerate(list(enumerate(orgs))[i::3] for i in range(3)):
        one = "".join(cell(k, o, False) for k, o in part)
        two = "".join(cell(k, o, True) for k, o in part)
        rows += f'<div class="gl-row{" rev" if r % 2 else ""}"><div class="gl-trk">{one}{two}</div></div>'
    info = "".join(f'<template data-k="{k}"><b><span class="zh">{esc(zh)}</span><span class="en">{esc(en)}</span></b>'
                   f'<span class="zh">{esc(rz)}</span><span class="en">{esc(re_)}</span></template>'
                   for k, (zh, en, rz, re_) in enumerate(orgs))
    cid = "glCloud" if inner else "glCloudTop"
    return (f'<div class="gl-mq" id="{cid}">{rows}<p class="gl-say" aria-live="polite">'
            f'</p>{info}</div>'
            '<script>(function(){var c=document.getElementById("' + cid + '");if(!c)return;var say=c.querySelector(".gl-say");'
            'function show(b){var k=b.getAttribute("data-k"),t=c.querySelector("template[data-k=\'"+k+"\']");if(!t)return;'
            'say.innerHTML=t.innerHTML;say.classList.add("on");[].forEach.call(c.querySelectorAll(".gl-c"),function(x){x.classList.toggle("on",x.getAttribute("data-k")===k);});}'
            'c.addEventListener("click",function(e){var b=e.target.closest(".gl-c");if(!b)return;show(b);c.classList.add("hold");});'
            'if(matchMedia("(hover:hover)").matches)c.addEventListener("mouseover",function(e){var b=e.target.closest(".gl-c");if(b)show(b);});'
            'c.addEventListener("focusin",function(e){var b=e.target.closest(".gl-c");if(b)show(b);});'
            'document.addEventListener("click",function(e){if(!c.contains(e.target))c.classList.remove("hold");});'
            # 三排各自可以左右滑（手指、滑鼠拖、觸控板橫滑）；沒人碰時自己跑。用 transform 移動，小數像素也順，不再用 scrollLeft（會被捨入成整數，慢速時一格停一格走，她 2026-12-18 說會卡）
            'var rows=[].slice.call(c.querySelectorAll(".gl-row")),still=matchMedia("(prefers-reduced-motion: reduce)").matches,until=0,hov=false;'
            'c.addEventListener("mouseenter",function(){hov=true;});c.addEventListener("mouseleave",function(){hov=false;});'
            'function rest(){until=Date.now()+2000;}'
            'function per(r){var k=r.t.children,n=k.length/2;return still?Math.max(0,r.t.scrollWidth-r.clientWidth):k[n].offsetLeft-k[0].offsetLeft;}'
            'function put(r){var p=per(r);if(!p)return;if(still){r._x=Math.min(p,Math.max(0,r._x));}else{r._x=((r._x%p)+p)%p;}r.t.style.transform="translate3d("+(-r._x)+"px,0,0)";}'
            'rows.forEach(function(r){r.t=r.querySelector(".gl-trk");r._x=r.classList.contains("rev")&&!still?per(r)/2:0;put(r);'
            'var dn=null;r.addEventListener("pointerdown",function(e){dn={x:e.clientX,y:e.clientY,l:r._x,m:false,id:e.pointerId};});'
            'r.addEventListener("pointermove",function(e){if(!dn||e.pointerId!==dn.id)return;var d=e.clientX-dn.x;if(!dn.m&&Math.abs(d)>6&&Math.abs(d)>Math.abs(e.clientY-dn.y)){dn.m=true;r.classList.add("drag");try{r.setPointerCapture(e.pointerId);}catch(_){}}if(dn.m){r._x=dn.l-d;put(r);rest();}});'
            'function up(){if(dn&&dn.m){r.addEventListener("click",function k(ev){ev.stopPropagation();ev.preventDefault();r.removeEventListener("click",k,true);},true);rest();}dn=null;r.classList.remove("drag");}'
            'r.addEventListener("pointerup",up);r.addEventListener("pointercancel",up);'
            'r.addEventListener("wheel",function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();r._x+=e.deltaX;put(r);rest();}},{passive:false});});'
            'addEventListener("resize",function(){rows.forEach(put);});'
            'if(still)return;var last=0;function tick(t){var dt=last?Math.min(t-last,50):16;last=t;'
            'if(!hov&&!c.classList.contains("hold")&&Date.now()>until&&!document.hidden){rows.forEach(function(r,i){r._x+=(i===1?-1:1)*(0.038+0.006*i)*dt;put(r);});}'
            'requestAnimationFrame(tick);}requestAnimationFrame(tick);})();</script>')

def gallery_block(d, up="", private=False, extra=""):
    orgs = GAL_ORGS + (GAL_ORGS_PRIVATE if private else [])
    pre = up + (IMG_UP if not up else "")
    def logo(zh):
        f = GAL_LOGO.get(zh)
        return (f'<span class="gl-lg"><img src="{pre}img/logo/{f}" alt="{esc(zh)} logo" loading="lazy"></span>' if f
                else f'<span class="gl-lg gl-mono" aria-hidden="true"><i>{esc(zh[0])}</i></span>')
    lis = "".join(f'<li id="glo-{k}">{logo(zh)}<b><span class="zh">{zh}</span><span class="en">{en}</span></b>'
                  f'<small><span class="zh">{rz}</span><span class="en">{re_}</span></small></li>' for k, (zh, en, rz, re_) in enumerate(orgs))
    cloud = org_cloud(up, private, inner=True)
    def href(h):
        return h if h.startswith("http") else up + h
    figs = "".join(f'<a href="{href(h)}"><img src="{up}{IMG_UP if not up else ""}{esc(im)}" alt="{esc(zh)}" loading="lazy">'
                   f'<span class="c"><span class="zh">{esc(zh)}</span><span class="en">{esc(en)}</span></span></a>'
                   for im, zh, en, h in gallery_covers(d))
    return (f'<p class="gl-h"><span class="zh">做過事的單位 · {len(orgs)} · 點一下看我在那裡做什麼</span><span class="en">Where I have worked and taken part · {len(orgs)} · tap one to see what I did</span></p>'
            f'{cloud}'
''
            f'<p class="gl-h"><span class="zh">作品 · 點一張看那一件</span><span class="en">Work · tap one to open it</span></p>'
            f'{gallery_wall(d, up)}'
            f'<p class="gl-h gl-th"><span class="zh">常用工具</span><span class="en">Tools I use</span></p>'
            f'<ul class="gl-tools">{"".join(f"<li><b>{n}</b><small><span class=\"zh\">{z}</span><span class=\"en\">{e}</span></small></li>" for n, z, e in GAL_TOOLS)}</ul>'
            f'{extra}'
            f'<div class="gl-end gl-mail"><p><span class="zh">想看哪一件的細節，或想聊聊，填這張點單寄給我。</span><span class="en">Want the detail behind any of these, or a chat? Send me this slip.</span></p>'
            f'{slip_side(d["contact"]["email"], up)}</div>'
            f'<div class="gl-end">'
            f'<a class="fc-go zh" href="{up}{IMG_UP if not up else ""}{esc(d["resume"]["zh"])}" target="_blank" rel="noopener">看履歷 →</a>'
            f'<a class="fc-go en" href="{up}{IMG_UP if not up else ""}{esc(d["resume"]["en"])}" target="_blank" rel="noopener">Résumé →</a></div>')


def gallery_page(d, now, featured_all=()):
    import gacha
    body = f"""
<style>{HOME_CSS}{CASE_CSS}{GAL_CSS}{gacha.CSS}</style>
<section class="cx"><div class="cx-in">
  <a class="back" href="index.html"><span class="zh">← 回首頁</span><span class="en">← Home</span></a>
  <p class="cx-k">GALLERY</p>
  <h1 class="cx-h"><span class="zh">單位與作品牆</span><span class="en">Gallery</span></h1>
  <p class="cx-l"><span class="zh">待過的公司、做過事的單位，和做出來的東西，一頁看完。</span>
    <span class="en">The companies and organisations I have worked with, and the things I made, on one page.</span></p>
</div></section>
<main class="wrap case" id="main">{gallery_block(d, extra=gacha.html())}</main>
<script>{HOME_JS}</script>"""
    return shell(title="單位與作品牆｜傅聖嵐", title_en="Gallery | Fu Sheng-Lan",
                 desc="傅聖嵐待過的公司與參與過的單位，以及產品、分析、設計作品一覽。", desc_en="Companies and organisations Fu Sheng-Lan (Celine Fu) has worked with, and the products, analyses and design work she made.", body=body, depth=0, now=now, cases=featured_all)


def marketing_page(d, now, featured_all=()):
    import marketing as mk
    b = f"<style>{HOME_CSS}{CASE_CSS}{mk.CSS}</style>" + mk.body(esc, d["contact"]["email"], IMG_UP, slip=slip_side(d["contact"]["email"]), extra=threads_block({k: v for k, v in json.loads(Path("C:/Users/user/Desktop/工作/9私/履歷/threads.json").read_text(encoding="utf-8")).items() if k != "lab"}, IMG_UP)) + f"<script>{HOME_JS}</script>"
    return shell(title="行銷、公關與社群作品｜傅聖嵐", title_en="Marketing, PR and social | Fu Sheng-Lan",
                 desc="傅聖嵐的社群小編、活動行銷與贊助提案、公關聯繫與成效報表作品，可接案。",
                 desc_en="Social media, event marketing and sponsorship, PR and reporting work by Fu Sheng-Lan (Celine Fu). Available for remote freelance work.",
                 body=b, depth=0, now=now, cases=featured_all)


def design_page(d, now, featured_all=()):
    import uxkit
    ds = d["design"]
    nav = ""
    secs = ""
    for s in []:
        figs = "".join(f'<figure><img src="{IMG_UP}{esc(x["img"])}" alt="{esc(x["zh"])}" loading="lazy">'
                       f'<figcaption>{bi(x)}</figcaption></figure>' for x in s["items"])
        secs += (f'<section class="blk dz-s" id="{s["id"]}"><div class="bh"><h2>{bi(s)}</h2>'
                 f'<p class="bn">{bi(s["note"])}</p></div>'
                 f'<div class="shots dz-g{" dz-g-sq" if s["id"] == "brand" else " dz-m"}">{figs}</div></section>')
    demos = "".join(device(x) for x in d.get("demos", []) if x.get("frame") != "phone")
    chips = "".join(f'<span class="sk">{sk(s)}</span>' for s in ds["skills"])
    def proc(a):
        cards = "".join(f'<div class="up-c"><p class="up-k">{bi(c["k"])}</p><ul>' + "".join(f'<li>{bi(v)}</li>' for v in c["v"]) + '</ul></div>'
                        for c in a.get("process", []))
        ch = a.get("changes", [])
        rows = "".join(f'<li><span class="up-b">{bi(ch[i])}</span><span class="up-ar" aria-hidden="true">→</span><span class="up-a">{bi(ch[i + 1])}</span></li>'
                       for i in range(0, len(ch) - 1, 2))
        out = ""
        if cards:
            out += (f'<details class="up" open><summary><span class="zh">設計之前</span><span class="en">Before the screens</span></summary>'
                    f'<div class="up-g">{cards}</div></details>')
        if rows:
            out += (f'<details class="up"><summary><span class="zh">改版時改了什麼（{len(ch) // 2} 處）</span><span class="en">What changed between versions ({len(ch) // 2})</span></summary>'
                    f'<p class="up-hd"><span><span class="zh">改之前</span><span class="en">Before</span></span><span></span><span><span class="zh">改之後</span><span class="en">After</span></span></p>'
                    f'<ul class="up-ch">{rows}</ul></details>')
        return out
    apps = "".join(
        f'<div class="ua"><div class="ua-h"><h3>{bi(a)}</h3><p>{bi(a["note"])}</p></div>'
        '<div class="shots ua-s">' + "".join(
            f'<figure><img src="{IMG_UP}{esc(x["img"])}" alt="{esc(a["zh"])}：{esc(x["zh"])}" loading="lazy">'
            f'<figcaption>{bi(x)}</figcaption></figure>' for x in a["shots"]) + '</div>' + proc(a) + '</div>'
        for a in ds.get("apps", []))
    think = "".join(f'<li><b>{bi(x["k"])}</b><p>{bi(x["v"])}</p></li>' for x in ds.get("ui_think", []))
    think = (f'<div class="ut"><p class="ut-h"><span class="zh">做畫面前，我先想這三件事</span><span class="en">Three things I settle before drawing a screen</span></p>'
             f'<ol>{think}</ol></div>') if think else ""
    body = f"""
<style>{HOME_CSS}{CASE_CSS}</style>
<section class="cx">
  <div class="cx-in">
    <a class="back" href="index.html#design-teaser"><span class="zh">← 回首頁</span><span class="en">← Home</span></a>
    {dp_tabs("d")}
    <h1 class="cx-h"><span class="zh">我做的畫面</span><span class="en">Things I designed</span></h1>
    <p class="cx-l"><span class="zh">上半是大學時幫系學會、營隊和課堂做的簡報、海報和貼文，下半是我自己兩個 app 和幾個網站的畫面。</span>
      <span class="en">First, decks, posters and posts I made at university for my department, a youth camp and classes. Then the screens of my two apps and a few websites.</span></p>
    <div class="skills"><span class="skills-h"><span class="zh">會的</span><span class="en">Skills</span></span>{chips}</div>
    <p class="dz-nav"><a href="#book"><span class="zh">平面設計</span><span class="en">Graphic design</span></a>{nav}<a href="#ui"><span class="zh">介面設計</span><span class="en">UI design</span></a><a href="#ux"><span class="zh">設計產出物（流程圖到標註）</span><span class="en">Design kit</span></a></p>
  </div>
</section>
<main class="wrap case dz" id="main">
  <section class="blk dz-s" id="book"><div class="bh"><h2><span class="zh">平面設計</span><span class="en">Graphic design, page by page</span></h2>
    <p class="bn"><span class="zh">共 8 頁：簡報、粉專貼文、海報和營隊手冊。點右邊翻下一頁，點左邊翻回去。</span><span class="en">Decks, social posts, posters and a camp handbook, 8 pages. Click the right page to go forward, the left to go back, or use the arrow keys.</span></p></div>
    <div class="fb" id="fb" tabindex="0" role="region" aria-roledescription="翻頁冊子" aria-label="平面設計作品，可以用左右鍵翻頁">
      <div class="fb-book"><button type="button" class="fb-pg fb-l" aria-label="上一頁"></button><button type="button" class="fb-pg fb-r" aria-label="下一頁"></button><div class="fb-leaf" aria-hidden="true"><i class="fb-f"></i><i class="fb-b"></i></div></div>
      <div class="fb-ctl"><button type="button" class="fb-prev" aria-label="上一頁">←</button><span class="fb-no" aria-live="polite"></span><button type="button" class="fb-next" aria-label="下一頁">→</button></div>
    </div></section>
  {secs}
  <section class="blk dz-s" id="ui"><div class="bh"><h2><span class="zh">介面設計</span><span class="en">UI design</span></h2>
    <p class="bn"><span class="zh">畫面、程式、商店截圖都是我自己做的。手機畫面左右滑，網站直接點開。</span><span class="en">I designed and built these, store screenshots included. Swipe the phone screens; the sites open live.</span></p></div>
    {think}
    {apps}
    <h3 class="ua-web"><span class="zh">網站</span><span class="en">Websites</span></h3>
    <div class="dms">{demos}</div></section>
  {uxkit.section(IMG_UP)}
  <p class="dz-f"><span class="zh">作品裡的照片與設計稿版權屬於作者，請勿轉載。</span><span class="en">All photographs and designs © the author.</span></p>
</main>
<style>
.ut{{margin:6px 0 48px;padding:28px 30px;background:#15140f;color:#f3efe6;border-radius:6px}}
.ut-h{{margin:0 0 18px;font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;color:#e0ad3a}}
.ut ol{{list-style:none;counter-reset:u;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}}
.ut li{{counter-increment:u;border-top:1px solid #3a372f;padding-top:16px}}
.ut li::before{{content:"0" counter(u);display:block;font-family:"Archivo Black",sans-serif;font-size:28px;line-height:1;color:transparent;-webkit-text-stroke:1px #e0ad3a;margin-bottom:12px}}
.ut b{{display:block;font-family:var(--serif);font-weight:900;font-size:18px;margin-bottom:8px}}
.ut p{{margin:0;font-size:14px;line-height:1.75;color:#cfc9bb}}
.up{{margin:22px 0 0;border-top:1px solid var(--line)}}
.up>summary{{list-style:none;cursor:pointer;padding:16px 0;font-weight:700;font-size:15px;display:flex;align-items:center;gap:10px}}
.up>summary::-webkit-details-marker{{display:none}}
.up>summary::after{{content:"+";margin-left:auto;width:28px;height:28px;border:1px solid var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:400;transition:transform .3s}}
.up[open]>summary::after{{transform:rotate(45deg);border-color:var(--gold)}}
.up-g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;padding-bottom:10px}}
@media (min-width:700px){{.up-g:has(>:nth-child(4):last-child){{grid-template-columns:repeat(2,minmax(0,1fr))}}}}
@media (min-width:1000px){{.dms:has(>:nth-child(7):last-child){{grid-template-columns:repeat(4,minmax(0,1fr))}}.dms:has(>:nth-child(7):last-child)>:first-child{{grid-column:span 2}}}}
.up-c{{background:var(--card,#fff);border:1px solid var(--line);border-radius:6px;padding:18px 20px}}
.up-k{{margin:0 0 10px;font:500 11.5px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;color:var(--gold-d,var(--gold))}}
.up-c ul{{margin:0;padding:0 0 0 1.1em;display:flex;flex-direction:column;gap:9px}}
.up-c li{{font-size:14px;line-height:1.7}}
.up-hd,.up-ch li{{display:grid;grid-template-columns:1fr 28px 1fr;gap:10px;align-items:start}}
.up-hd{{margin:0 0 6px;font:500 11px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;color:var(--muted)}}
.up-ch{{list-style:none;margin:0;padding:0 0 12px}}
.up-ch li{{padding:12px 0;border-top:1px dashed var(--line);font-size:14px;line-height:1.65}}
.up-b{{color:var(--muted);text-decoration:line-through;text-decoration-color:rgba(160,150,130,.5)}}
.up-ar{{color:var(--gold);text-align:center;font-weight:700}}
.up-a{{font-weight:600}}
@media (max-width:760px){{.ut{{padding:22px 20px}}.ut ol{{grid-template-columns:1fr;gap:18px}}.up-hd{{display:none}}.up-ch li{{grid-template-columns:1fr;gap:4px}}.up-ar{{text-align:left}}}}
.fb{{outline:none}}
.fb-book{{position:relative;margin:0 auto;max-width:960px;aspect-ratio:1224/792;perspective:2200px;display:grid;grid-template-columns:1fr 1fr;
  filter:drop-shadow(0 18px 30px rgba(40,30,10,.22))}}
.fb-pg{{border:0;padding:0;margin:0;background:#f3efe6 center/cover no-repeat;cursor:pointer;position:relative}}
.fb-l{{border-radius:6px 0 0 6px;box-shadow:inset -18px 0 24px -18px rgba(0,0,0,.28)}}
.fb-r{{border-radius:0 6px 6px 0;box-shadow:inset 18px 0 24px -18px rgba(0,0,0,.28)}}
.fb-pg.blank{{background:transparent;box-shadow:none;cursor:default}}
.fb-pg:focus-visible{{outline:2px solid var(--gold);outline-offset:2px}}
.fb-leaf{{position:absolute;top:0;bottom:0;left:50%;width:50%;transform-origin:left center;transform-style:preserve-3d;display:none;pointer-events:none}}
.fb-leaf i{{position:absolute;inset:0;background:#f3efe6 center/cover no-repeat;backface-visibility:hidden;border-radius:0 6px 6px 0}}
.fb-leaf .fb-b{{transform:rotateY(180deg);border-radius:6px 0 0 6px}}
.fb-leaf.go-n{{display:block;animation:fbn .7s cubic-bezier(.4,.1,.3,1) forwards}}
.fb-leaf.go-p{{display:block;animation:fbp .7s cubic-bezier(.4,.1,.3,1) forwards}}
@keyframes fbn{{from{{transform:rotateY(0)}}to{{transform:rotateY(-180deg)}}}}
@keyframes fbp{{from{{transform:rotateY(-180deg)}}to{{transform:rotateY(0)}}}}
.fb-ctl{{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:18px;flex-wrap:wrap}}
.fb-ctl button{{border:1px solid var(--line);background:var(--card,#fff);color:var(--ink);border-radius:999px;height:38px;min-width:38px;padding:0 14px;cursor:pointer;font:inherit;font-size:14px}}
.fb-ctl button:disabled{{opacity:.35;cursor:default}}
.fb-no{{font-size:13px;color:var(--muted);min-width:5.5em;text-align:center;font-variant-numeric:tabular-nums}}
@media (max-width:700px){{.fb-book{{aspect-ratio:612/792;grid-template-columns:1fr;max-width:420px}}.fb-l{{display:none}}.fb-r{{border-radius:6px}}.fb-leaf{{left:0;width:100%}}}}
</style>
<script>
(function () {{
  var root = document.getElementById("fb"); if (!root) return;
  var pages = [];  // 作品集 PDF 第 2–9 頁是平面設計（第 1 頁封面不放，10 頁以後是攝影）
  for (var i = 2; i <= 9; i++) pages.push("img/design/p0" + i + ".jpg");
  var N = pages.length;
  pages.forEach(function (u) {{ var im = new Image(); im.src = u; }});
  var L = root.querySelector(".fb-l"), R = root.querySelector(".fb-r"), leaf = root.querySelector(".fb-leaf"),
      F = leaf.querySelector(".fb-f"), B = leaf.querySelector(".fb-b"), no = root.querySelector(".fb-no"),
      prev = root.querySelector(".fb-prev"), next = root.querySelector(".fb-next");
  var mq = matchMedia("(max-width:700px)"), still = matchMedia("(prefers-reduced-motion: reduce)");
  var busy = false, cur = mq.matches ? 1 : 2; // 雙頁時 cur 是右頁（2、4、6⋯），左頁是 cur-1；單頁時就是那一頁
  function url(n) {{ return n >= 1 && n <= N ? 'url("' + pages[n - 1] + '")' : ""; }}
  function set(el, n) {{ el.style.backgroundImage = url(n); el.classList.toggle("blank", !url(n)); }}
  function step() {{ return mq.matches ? 1 : 2; }}
  function first() {{ return mq.matches ? 1 : 2; }}
  function last() {{ return mq.matches ? N : (N % 2 ? N + 1 : N); }}
  function paint() {{
    if (mq.matches) {{ set(R, cur); no.textContent = cur + " / " + N; }}
    else {{ set(L, cur - 1); set(R, cur); no.textContent = (cur - 1 >= 1 ? (cur - 1) + "–" : "") + Math.min(cur, N) + " / " + N; }}
    prev.disabled = cur <= first(); next.disabled = cur >= last();
  }}
  function go(to, dir) {{
    if (busy || to < first() || to > last() || to === cur) return;
    if (still.matches) {{ cur = to; paint(); return; }}
    busy = true;
    if (dir > 0) {{
      set(F, cur); set(B, mq.matches ? to : to - 1);
      set(R, to);
      leaf.className = "fb-leaf go-n";
    }} else if (mq.matches) {{
      cur = to; paint(); busy = false; return;
    }} else {{
      set(F, to); set(B, cur - 1); set(L, to - 1);
      leaf.className = "fb-leaf go-p";
    }}
    setTimeout(function () {{ cur = to; paint(); leaf.className = "fb-leaf"; busy = false; }}, 700);
  }}
  function fwd() {{ go(cur + step(), 1); }} function back() {{ go(cur - step(), -1); }}
  R.addEventListener("click", fwd); L.addEventListener("click", back);
  next.addEventListener("click", fwd); prev.addEventListener("click", back);
  root.addEventListener("keydown", function (e) {{ if (e.key === "ArrowRight") {{ fwd(); e.preventDefault(); }} if (e.key === "ArrowLeft") {{ back(); e.preventDefault(); }} }});
  mq.addEventListener("change", function () {{ if (!mq.matches && cur % 2) cur += 1; paint(); }});
  paint();
  // 捲到冊子時自己翻一頁，讓人知道這是可以翻的（她 2026-12-18）；只翻一次，使用者先動過就不翻
  var touched = false; root.addEventListener("pointerdown", function () {{ touched = true; }}); root.addEventListener("keydown", function () {{ touched = true; }});
  if (!still.matches) {{
    var bk = root.querySelector(".fb-book"), done = false;
    function chk() {{
      if (done) return; var r = bk.getBoundingClientRect(), vh = innerHeight;
      if (r.top < vh * 0.55 && r.bottom > vh * 0.45) {{ done = true; removeEventListener("scroll", chk);
        setTimeout(function () {{ if (!touched && cur === first()) fwd(); }}, 500); }}
    }}
    addEventListener("scroll", chk, {{ passive: true }}); chk();
  }}
}})();
</script>
<script>{HOME_JS}</script>"""
    return shell(title="設計｜傅聖嵐", title_en="Design | Fu Sheng-Lan", desc="傅聖嵐的平面設計、app 介面與網站。", desc_en="Graphic design, app interfaces and websites by Fu Sheng-Lan (Celine Fu).",
                 body=body, depth=0, now=now, cases=featured_all)


def photo_page(d, now, featured_all=()):
    """攝影：從作品集 PDF 攝影頁取出的照片，只放 PHOTO_CHAPTERS 挑過的，分段排。"""
    ph = {x["img"].rsplit("/", 1)[-1][:-4]: x for x in d.get("photos", [])}
    from PIL import Image
    def ratio(x):
        with Image.open(SITE / x["img"]) as im:
            return im.width / im.height
    def fig(x, lazy=True, row=False):
        # 一列一列由左到右排（不用瀑布流，瀑布流是一欄一欄由上往下，排好的順序會亂掉）：
        # 每張照片的寬度跟它的長寬比成正比，同一列自然等高，不裁圖。
        r = ratio(x)
        st = f' style="flex:{r:.3f} 1 {r * 210:.0f}px"' if row else ""
        return (f'<figure{st}><img src="{IMG_UP}{esc(x["img"])}" alt="{esc(x["zh"])}" width="{round(r * 1000)}" height="1000"'
                + (' loading="lazy"' if lazy else "") + '></figure>')  # 照片下的說明字拿掉（她 2026-12-18），只留在 alt
    secs, total = "", 0
    for n, (cid, zh, en, keys) in enumerate(PHOTO_CHAPTERS):
        xs = [ph[k] for k in keys if k in ph]
        total += len(xs)
        # 第一張是直的就不單獨放大（直圖放大會變成一大條，後面的小圖擠在旁邊），全部排成一列
        solo = xs[1:] if ratio(xs[0]) >= 1 else xs
        lead = fig(xs[0], lazy=n > 0) if solo is not xs else ""
        rest = "".join(fig(x, row=True) for x in solo)
        few = " pg-few" if len(solo) <= 3 else ""
        secs += (f'<section class="pg-ch" id="{cid}"><p class="pg-h"><b>{n + 1:02d}</b>'
                 f'<span class="zh">{zh}</span><span class="en">{en}</span><i>{len(xs)}</i></p>'
                 f'<div class="pg-lead">{lead}</div><div class="shots pg-m{few}">{rest}</div></section>')
    toc = "".join(f'<a href="#{cid}"><span class="zh">{zh}</span><span class="en">{en}</span></a>'
                  for cid, zh, en, _ in PHOTO_CHAPTERS)
    body = f"""
<style>{HOME_CSS}{CASE_CSS}
.dz.pg{{max-width:1120px}}
.pg-toc{{display:flex;gap:18px;flex-wrap:wrap;margin:18px 0 0;font-size:14px}}
.pg-toc a{{color:var(--gold);text-decoration:none;border-bottom:1px solid transparent}}.pg-toc a:hover{{border-bottom-color:var(--gold)}}
.pg-ch{{margin:0 0 64px;scroll-margin-top:80px}}
.pg-h{{display:flex;align-items:baseline;gap:12px;font-size:20px;font-family:var(--serif);font-weight:700;margin:0 0 16px;
  padding-top:14px;border-top:2px solid var(--ink)}}
.pg-h b{{font:15px/1 "Archivo Black",sans-serif;color:var(--gold-d)}}
.pg-h i{{font:12px/1 "IBM Plex Mono",monospace;font-style:normal;color:var(--muted);margin-left:auto}}
.pg-lead figure{{margin:0 0 14px}}
.pg-lead figure{{display:flex;flex-direction:column;align-items:center}}
.pg-lead img{{display:block;width:auto;height:auto;max-width:100%;max-height:76vh;object-fit:contain;border:0;border-radius:4px}}
.pg-ch figcaption{{font-size:12px;color:var(--muted);margin-top:6px}}
.shots.pg-m{{display:flex;flex-wrap:wrap;gap:14px}}
.shots.pg-m::after{{content:"";flex:10 1 0}}
.shots.pg-m.pg-few::after{{display:none}}
.pg-m figure{{margin:0;min-width:0}}
.pg-m img{{display:block;width:100%;height:auto;border:0;border-radius:4px}}
.pg-ch img{{cursor:zoom-in}}
@media (max-width:620px){{.shots.pg-m{{gap:8px}}.pg-ch{{margin-bottom:44px}}}}
</style>
<section class="cx">
  <div class="cx-in">
    <a class="back" href="index.html#design-teaser"><span class="zh">← 回首頁</span><span class="en">← Home</span></a>
    {dp_tabs("p")}
    <h1 class="cx-h"><span class="zh">照片</span><span class="en">Photographs</span></h1>
    <p class="cx-l"><span class="zh">幫社團、活動和朋友拍的，也有自己出門拍的街景跟海。共 {total} 張，點開看大圖。</span>
      <span class="en">Shot for clubs, events and friends, plus streets and the sea on my own time. {total} photos. Tap one to see it bigger.</span></p>
    <nav class="pg-toc" aria-label="段落">{toc}</nav>
  </div>
</section>
<main class="wrap case dz pg" id="main">
  {secs}
  <p class="dz-f"><span class="zh">照片版權屬於作者，請勿轉載。</span><span class="en">All photographs © the author.</span></p>
</main>
<script>{HOME_JS}</script>"""
    return shell(title="攝影｜傅聖嵐", title_en="Photography | Fu Sheng-Lan", desc="傅聖嵐的舞台、人像與風景攝影。", desc_en="Stage, portrait and landscape photography by Fu Sheng-Lan (Celine Fu).",
                 body=body, depth=0, now=now, cases=featured_all)


# 文章區：工務幫手、營運幫手網站上自己寫的六篇實務文章，加上分析筆記。
ARTICLES_SRC = Path("C:/Users/user/Desktop/工作/9私/副業")
ARTICLES = [
    ("guide/material-submittal", "工程實務", "https://engineering-helper-tw.netlify.app/guide/material-submittal/"),
    ("guide/progress-billing", "工程實務", "https://engineering-helper-tw.netlify.app/guide/progress-billing/"),
    ("guide/construction-cash-flow", "工程實務", "https://engineering-helper-tw.netlify.app/guide/construction-cash-flow/"),
    ("營運/guide/cash-flow-forecast", "小公司營運", "https://ops-helper-tw.netlify.app/guide/cash-flow-forecast/"),
    ("營運/guide/quotation-template", "小公司營運", "https://ops-helper-tw.netlify.app/guide/quotation-template/"),
    ("營運/guide/reorder-point", "小公司營運", "https://ops-helper-tw.netlify.app/guide/reorder-point/"),
]
KIND_BI = {"工程實務": '<span class="zh">工程實務</span><span class="en">Construction</span>',
           "小公司營運": '<span class="zh">小公司營運</span><span class="en">Small business</span>'}
BLOG_CSS = """
.nc-dom{display:inline-block;font-size:11.5px;letter-spacing:.08em;font-weight:700;color:var(--gold-d);border:1px solid color-mix(in srgb,var(--gold) 55%,transparent);border-radius:999px;padding:2px 10px;margin:0 0 8px}
.bl-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.bl-list li{border-bottom:1px solid var(--line)}
.bl-list a{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:4px 22px;padding:22px 0;color:inherit;text-decoration:none}
.bl-list a:hover h3{color:var(--gold)}
.bl-k{font-size:12px;letter-spacing:.08em;color:var(--muted);padding-top:4px}
.bl-list h3{margin:0 0 6px;font-family:var(--serif);font-size:19px;line-height:1.5;transition:color .2s}
.bl-list p{margin:0;font-size:14px;line-height:1.8;color:var(--muted)}
.bl-sec{margin:56px 0 18px;font-size:13px;letter-spacing:.16em;color:var(--gold)}
.nc-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.nc-list a{display:grid;grid-template-columns:150px minmax(0,1fr);gap:18px;padding:16px;border:1px solid var(--line);border-radius:4px;
  color:inherit;text-decoration:none;height:100%;box-sizing:border-box;transition:border-color .2s}
.nc-list a:hover{border-color:var(--gold)}.nc-list a:hover h3{color:var(--gold)}
.nc-th{position:relative;display:block;aspect-ratio:1/1;overflow:hidden;border-radius:3px;background:#15140f}
.nc-th img{width:100%;height:100%;object-fit:cover;opacity:.22;filter:grayscale(1)}
.nc-th::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,20,15,.2),rgba(21,20,15,.85))}
.nc-th>span.ncx{position:absolute;left:12px;right:10px;bottom:10px;z-index:1}
.nc-th b{display:block;font-family:"Archivo Black",var(--serif),sans-serif;font-size:24px;line-height:1.1;color:var(--gold);white-space:nowrap}
.nc-th small{display:block;margin-top:5px;font-size:11.5px;line-height:1.35;color:#f3efe6}
.nc-list h3{margin:2px 0 8px;font-family:var(--serif);font-size:17.5px;line-height:1.45;transition:color .2s}
.nc-list p{margin:0 0 10px;font-size:13.5px;line-height:1.75;color:var(--muted)}
.nc-st{display:block;margin:0 0 10px;font:500 11.5px/1.5 "IBM Plex Mono",monospace;color:var(--ink);opacity:.75}
.tb{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.6fr) auto;gap:20px 34px;align-items:center;margin:0 0 10px;padding:24px 28px;background:#15140f;color:#f3efe6;border-radius:6px}
.tb-k{margin:0 0 8px;font:500 11.5px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;color:#e0ad3a}
.tb-t{margin:0;font-size:14px;line-height:1.75;color:#cfc9bb}
.tb-n{list-style:none;margin:0;padding:0;display:flex;gap:26px}
.tb-n li{display:flex;flex-direction:column;gap:4px}.tb-n b{font-family:"Archivo Black",sans-serif;font-size:30px;line-height:1;color:#e0ad3a}
.tb-n span{font-size:12.5px;color:#cfc9bb;line-height:1.4}
.tb-gh{justify-self:end;white-space:nowrap;padding:10px 18px;border:1px solid #e0ad3a;color:#e0ad3a;text-decoration:none;font-weight:700;border-radius:999px}
.tb-gh:hover{background:#e0ad3a;color:#15140f}
@media (max-width:900px){.tb{grid-template-columns:1fr}.tb-gh{justify-self:start}}
@media (max-width:820px){.nc-list{grid-template-columns:1fr}.nc-list a{grid-template-columns:112px minmax(0,1fr)}.nc-th b{font-size:21px}}
@media (max-width:620px){.bl-list a{grid-template-columns:1fr}}
.post{max-width:720px;margin:0 auto}
.post h2{font-family:var(--serif);font-size:24px;margin:46px 0 14px}
.post h3{font-size:18px;margin:30px 0 10px}
.post p,.post li{font-size:16px;line-height:1.95}
.post blockquote{margin:22px 0;padding:14px 20px;border-left:3px solid var(--gold);background:var(--card,#fff)}
.post blockquote p{margin:0}
.post hr{border:0;border-top:1px solid var(--line);margin:40px 0}
.post .tw{overflow-x:auto;margin:20px 0}
.post table{border-collapse:collapse;font-size:14px;min-width:100%}
.post th,.post td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
.post th{background:var(--card,#fff)}
.post-src{margin-top:48px;padding-top:18px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
"""


POST_FIX = [
    ("但真正讓接案者吃虧的，從來不是欄位漏了，而是<b>", "但接案者最常吃虧的，是<b>"),
    ("但真正會讓公司倒下的，是<b>", "但會讓公司倒下的，是<b>"),
]


def blog_pages(now, featured_all=(), d_all=None):
    """產出 blog/index.html 與每篇 blog/<slug>.html；回傳 {檔名: html}。"""
    import re as _re
    posts, out = [], {}
    for rel, kind, url in ARTICLES:
        f = ARTICLES_SRC / rel / "index.html"
        if not f.exists():
            continue
        raw = f.read_text(encoding="utf-8")
        art = _re.search(r"<article>(.*?)</article>", raw, _re.S).group(1)
        for a, b in POST_FIX:  # 作品集這份去掉幾句太像 AI 的句子，原站文章不動
            art = art.replace(a, b)
        title = _re.search(r"<h1>(.*?)</h1>", art, _re.S).group(1).strip()
        desc = _re.search(r'name="description" content="([^"]*)"', raw).group(1)
        date = (_re.search(r'datePublished"\s*:\s*"([^"]+)"', raw) or [None, ""])[1]
        art = _re.sub(r"<h1>.*?</h1>\s*", "", art, count=1, flags=_re.S)
        art = _re.sub(r'<div class="meta">.*?</div>', "", art, count=1, flags=_re.S)
        art = _re.sub(r"<table>", '<div class="tw"><table>', art).replace("</table>", "</table></div>")
        home_url = url.split("/guide/")[0] + "/"   # 文章頁在接案網站上還沒上線，站內連結一律指回網站首頁
        art = _re.sub(r'href="(?!https?:|mailto:|#)([^"]*)"', f'href="{home_url}"', art)
        slug = rel.rsplit("/", 1)[1]
        posts.append((slug, kind, title, desc, date))
        body = f"""
<style>{HOME_CSS}{CASE_CSS}{BLOG_CSS}</style>
<section class="cx"><div class="cx-in">
  <a class="back" href="index.html"><span class="zh">← 所有文章</span><span class="en">← All writing</span></a>
  <p class="cx-k">{KIND_BI.get(kind, esc(kind))} · {esc(date.replace("-", "."))}</p>
  <h1 class="cx-h" style="font-size:clamp(28px,4vw,44px)">{title}</h1>
</div></section>
<main class="wrap case" id="main"><article class="post">{art}
  <p class="post-src">傅聖嵐寫，給自己做的接案網站<a href="{home_url}" target="_blank" rel="noopener">{"工務幫手" if "engineering" in url else "營運幫手"} ↗</a>寫的實務文章。</p>
</article></main>
<script>{HOME_JS}</script>"""
        out[f"{slug}.html"] = shell(title=f"{_re.sub('<[^>]+>', '', title)}｜傅聖嵐", title_en=f"{_re.sub('<[^>]+>', '', title)} (in Chinese) | Fu Sheng-Lan", desc=desc, body=body, depth=1, now=now, cases=featured_all)
    POST_EN = {  # 文章本身是中文，列表上給英文標題和一句說明
        "cash-flow-forecast": ("Cash-flow forecasting for a one-person business: a 13-week sheet with examples",
                               "Freelance income is uneven and clients pay late. A 13-week cash forecast shows which week runs short, with a free tool to try."),
        "construction-cash-flow": ("Construction cash-flow sheets: see the short week three months ahead",
                                   "Contractors pay for materials and labour before valuations come in. How to find the week you run short, and the usual fixes."),
        "material-submittal": ("Material and equipment submittals: process, document checklist, and why they get rejected",
                               "From spec comparison and submittal books to supervisor review, with a document list and eight common reasons for rejection."),
        "progress-billing": ("Progress billing: cumulative, this period and retention, with a worked example",
                             "A NT$10M example of cumulative valuation, retention deductions and what you actually receive, plus five common mistakes."),
        "quotation-template": ("Writing a quote that gets you paid: payment, scope and schedule risks",
                               "Unpaid balances often start with the quote. Seven fields every studio quote needs, with a checklist."),
        "reorder-point": ("When should a small brand reorder? Reorder point and order quantity, simply",
                          "A handmade-soap example of reorder points and order quantities, using nothing beyond basic arithmetic."),
    }
    def pe(sl, i):
        return esc(POST_EN.get(sl, ("", ""))[i])
    lis = "".join(f'<li><a href="{s}.html"><span class="bl-k">{KIND_BI.get(k, esc(k))}<br>{esc(d.replace("-", "."))}</span>'
                  f'<span><h3><span class="zh">{t}</span><span class="en">{pe(s, 0) or t}</span></h3>'
                  f'<p><span class="zh">{esc(ds)}</span><span class="en">{pe(s, 1) or esc(ds)} (Article in Chinese.)</span></p></span></a></li>'
                  for s, k, t, ds, d in posts)
    # 每份筆記一張卡：縮圖＋最重要的那個數字＋一句結果，一眼看得出做了什麼
    NC = {
        "work/birthday-deals.html": ("img/bd-dash.jpg", "30 萬+", "300k+", "累計瀏覽", "page views"),
        "work/sql-report.html": ("img/bd-01.jpg", "11 題", "11", "SQL 查詢", "SQL questions"),
        "work/venue-clusters.html": ("img/tw-map.jpg", "79.7%", "79.7%", "人工商圈被自動找到", "of hand-drawn zones found"),
        "work/ml-autofill.html": ("img/bd-voice.jpg", "92.4%", "92.4%", "自動填的正確率", "accuracy on auto-filled"),
        "work/billing-forecast.html": ("img/jx-billing.jpg", "−51 萬", "−0.51M", "帳上 528 萬的真實現金", "real cash behind NT$5.28M"),
        "work/staffing-model.html": ("img/jx-arch.jpg", "2.5–16 人", "2.5–16", "三種規模的編制", "staff by project size"),
        "work/bandary.html": ("img/bandary-04_stats.jpg", "上架", "Live", "Google Play", "on Google Play"),
        "work/relatestats.html": ("img/ui/rs-03.jpg", "上架", "Live", "Google Play", "on Google Play"),
        "work/bi-dashboards.html": ("work/img/bi/powerbi.jpg", "2 套", "2", "Power BI · Tableau 數字對得起來", "Power BI and Tableau, numbers reconciled"),
    }
    STACK = {"work/sql-report.html": "SQL · SQLite · window functions · Python",
             "work/ml-autofill.html": "Python · scikit-learn · TF-IDF · cross-validation",
             "work/venue-clusters.html": "Python · scikit-learn DBSCAN · BallTree",
             "work/bi-dashboards.html": "Power BI · DAX · Tableau",
             "work/birthday-deals.html": "SQL · PostgreSQL · Python",
             "work/billing-forecast.html": "Excel model · JavaScript calculator",
             "work/staffing-model.html": "Excel model · JavaScript calculator",
             "work/bandary.html": "Kotlin · Jetpack Compose · Firebase",
             "work/relatestats.html": "Kotlin · Jetpack Compose"}
    ORDER = ["work/sql-report.html", "work/ml-autofill.html", "work/venue-clusters.html", "work/bi-dashboards.html",
             "work/birthday-deals.html", "work/billing-forecast.html", "work/staffing-model.html",
             "work/bandary.html", "work/relatestats.html"]
    res = {w["id"]: w["result"] for w in d_all["work"]} if d_all else {}
    OWN = {"work/sql-report.html": {"zh": "十一個營運問題，每題附 SQL 和查出來的結果。", "en": "Eleven operating questions, each with its SQL and the answer it returned."},
           "work/bandary.html": {"zh": "上架之後該看哪幾個數字，為什麼是這幾個。", "en": "Which numbers to watch after launch, and why those."},
           "work/relatestats.html": {"zh": "app 不回傳使用資料，要怎麼知道有沒有人在用。", "en": "How to tell whether people use an app that sends back no usage data."},
           "work/bi-dashboards.html": {"zh": "同一份 581 筆資料，Power BI 用多對多關聯和 DAX，Tableau 用攤平的表，兩邊數字對得起來。", "en": "The same 581 records in Power BI (many-to-many and DAX) and Tableau (a flattened table), with matching numbers."}}
    DOM = {"work/birthday-deals.html": ("產品分析 · 指標設計", "Product analytics · Metrics"),
           "work/sql-report.html": ("資料分析 · SQL", "Data analysis · SQL"),
           "work/venue-clusters.html": ("機器學習 · 空間分群", "Machine learning · Spatial clustering"),
           "work/ml-autofill.html": ("機器學習 · 文字分類", "Machine learning · Text classification"),
           "work/billing-forecast.html": ("財務分析 · 現金流模型", "Finance · Cash-flow model"),
           "work/staffing-model.html": ("營運分析 · 人力試算", "Operations · Staffing model"),
           "work/bandary.html": ("產品分析 · 指標設計", "Product analytics · Metrics"),
           "work/relatestats.html": ("產品分析 · 隱私與衡量", "Product analytics · Privacy"),
           "work/bi-dashboards.html": ("BI · 儀表板", "BI · Dashboards")}

    def ncard(wid, h, zh, en):
        im, bz, be, sz, se = NC.get(h, ("", "", "", "", ""))
        dz, de = DOM.get(h, ("", ""))
        r = OWN.get(h) or res.get(wid, {"zh": "", "en": ""})
        th = (f'<span class="nc-th"><img src="../{IMG_UP}{im}" alt="" loading="lazy">'
              f'<span class="ncx"><b><span class="zh">{bz}</span><span class="en">{be}</span></b>'
              f'<small><span class="zh">{sz}</span><span class="en">{se}</span></small></span></span>') if im else ""
        return (f'<li><a href="../{h}">{th}<span>' + (f'<span class="nc-dom"><span class="zh">{dz}</span><span class="en">{de}</span></span>' if dz else "") + f'<h3><span class="zh">{esc(zh)}</span><span class="en">{esc(en)}</span></h3>'
                f'<p><span class="zh">{esc(t(r, "zh"))}</span><span class="en">{esc(t(r, "en"))}</span></p>'
                + (f'<span class="nc-st">{esc(STACK[h])}</span>' if h in STACK else "")
                + f'<span class="fc-go"><span class="zh">看計算過程 →</span><span class="en">See the work →</span></span></span></a></li>')
    allnotes = {h: (wid, zh, en) for wid, items in NOTES.items() for h, zh, en in items}
    notes = "".join(ncard(allnotes[h][0], h, allnotes[h][1], allnotes[h][2]) for h in ORDER if h in allnotes)
    notes += "".join(ncard(w, h, zh, en) for h, (w, zh, en) in allnotes.items() if h not in ORDER)
    GHR = "https://github.com/afortunadofu-bot/birthday-deals"
    techbar = (f'<div class="tb"><div class="tb-l"><p class="tb-k"><span class="zh">程式碼都公開</span><span class="en">All code is public</span></p>'
               f'<p class="tb-t"><span class="zh">SQL 查詢、Python 分析、機器學習模型和這個網站的產生程式，都在 GitHub 上，可以自己重跑。</span>'
               f'<span class="en">The SQL, the Python analyses, the ML models and the scripts that build this site are on GitHub, ready to rerun.</span></p></div>'
               f'<ul class="tb-n"><li><b>11</b><span><span class="zh">支 SQL 查詢</span><span class="en">SQL queries</span></span></li>'
               f'<li><b>2</b><span><span class="zh">份機器學習：分類、分群</span><span class="en">ML notes: classification, clustering</span></span></li>'
               f'<li><b>2</b><span><span class="zh">套 BI 儀表板</span><span class="en">BI dashboards</span></span></li></ul>'
               f'<a class="tb-gh" href="{GHR}" target="_blank" rel="noopener">GitHub ↗</a></div>')
    body = f"""
<style>{HOME_CSS}{CASE_CSS}{BLOG_CSS}</style>
<section class="cx"><div class="cx-in">
  <a class="back" href="../index.html"><span class="zh">← 回首頁</span><span class="en">← Home</span></a>
  <p class="cx-k"><span class="zh">分析筆記與文章</span><span class="en">Analysis and writing</span></p>
  <h1 class="cx-h"><span class="zh">寫下來的東西</span><span class="en">Things I wrote down</span></h1>
  <p class="cx-l"><span class="zh">先放分析筆記，全部用真實資料。SQL、Python 和機器學習那幾份附程式碼；財務和人力那兩份是可以自己改數字的試算模型。後面是寫給工程和營運同行的實務文章。</span>
    <span class="en">Analysis notes first, all on real data. The SQL, Python and machine-learning ones include the code; the finance and staffing ones are models you can edit. Then practical articles for people in construction and small-business operations (in Chinese).</span></p>
</div></section>
<main class="wrap case" id="main">
  {techbar}
  <p class="bl-sec"><span class="zh">分析筆記 · 附查詢和程式</span><span class="en">Analysis notes · with queries and code</span></p><ul class="nc-list">{notes}</ul>
  <p class="bl-sec"><span class="zh">實務文章 · {len(posts)} 篇</span><span class="en">Articles · {len(posts)} (in Chinese)</span></p><ul class="bl-list">{lis}</ul>
</main>
<script>{HOME_JS}</script>"""
    out["index.html"] = shell(title="分析筆記與文章｜傅聖嵐", title_en="Analysis and writing | Fu Sheng-Lan", desc="傅聖嵐的產品分析筆記（附查詢和程式），以及工程、營運實務文章。", desc_en="Product analysis notes with SQL and code, plus practical articles on construction and operations, by Fu Sheng-Lan (Celine Fu).", body=body, depth=1, now=now, cases=featured_all)
    return out


IMG_SIZE_CSS = "<style>:where(img){height:auto}</style>"
# 她 2026-12-18：重新整理就回到頁面最上面（不停在上次捲到的地方，網址的 #錨點 也拿掉）
RELOAD_TOP = ("<script>(function(){try{var n=performance.getEntriesByType('navigation')[0];"
              "if(!n||n.type!=='reload')return;history.scrollRestoration='manual';"
              "if(location.hash)history.replaceState(null,'',location.pathname+location.search);"
              "scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0)});}catch(e){}})();</script>")


# 她 2026-12-18：每個分頁都要讓人想往下滑。全站共用：頂端閱讀進度條、剛打開沒捲時底部冒出「往下看：下一段標題」、
# 沒有自己進場動畫的頁面，下面的區塊捲到才淡入。
SCROLL_PULL = """<style>
#spBar{position:fixed;top:0;left:0;height:3px;width:100%;background:var(--gold,#e0ad3a);transform-origin:0 50%;transform:scaleX(0);z-index:10000;pointer-events:none}
.sp-cue{position:fixed;left:50%;bottom:22px;z-index:9000;transform:translate(-50%,14px);opacity:0;visibility:hidden;display:flex;align-items:center;gap:8px;max-width:calc(100vw - 40px);
  padding:10px 16px 10px 18px;border:0;border-radius:999px;background:var(--gold,#e0ad3a);color:#15140f;font:700 13px/1.3 var(--sans,system-ui,sans-serif);
  box-shadow:0 10px 26px rgba(0,0,0,.2);cursor:pointer;transition:opacity .35s,transform .35s,visibility .35s}
.sp-cue.on{opacity:1;visibility:visible;transform:translate(-50%,0)}
.sp-cue span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sp-cue i{font-style:normal;display:inline-block;animation:spB 1.4s ease-in-out infinite}
@keyframes spB{50%{transform:translateY(4px)}}
.sp-rv{opacity:0;transform:translateY(14px);transition:opacity .45s,transform .45s cubic-bezier(.2,.8,.2,1)}
.sp-rv.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.sp-cue i{animation:none}.sp-rv{opacity:1;transform:none;transition:none}}
@media print{#spBar,.sp-cue{display:none}.sp-rv{opacity:1;transform:none}}
</style>
<div id="spBar" aria-hidden="true"></div>
<script>(function(){
  var bar=document.getElementById("spBar"),de=document.documentElement;
  function prog(){var m=de.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?Math.min(1,scrollY/m):0)+")";}
  addEventListener("scroll",prog,{passive:true});addEventListener("resize",prog);prog();
  var en=function(){var l=de.getAttribute("data-lang");return l?l==="en":/^en/i.test(de.lang||"");};
  function txt(h){var s=h.querySelector(en()?".en":".zh");return ((s||h).textContent||"").replace(/\\s+/g," ").trim();}
  var cue=null,shown=false;
  function hide(){if(cue)cue.classList.remove("on");}
  function next(){var hs=document.querySelectorAll("main h2, article h2, section h2, main h3");
    for(var i=0;i<hs.length;i++){var h=hs[i],r=h.getBoundingClientRect();if(r.top>innerHeight*.55&&r.height>0&&txt(h))return h;}return null;}
  setTimeout(function(){
    if(scrollY>40||de.scrollHeight<innerHeight*1.5||document.querySelector("dialog[open]"))return;
    var h=next(),t=h?txt(h):"";if(t.length>22)t=t.slice(0,21)+"…";
    cue=document.createElement("button");cue.type="button";cue.className="sp-cue";
    cue.innerHTML="<span></span><i aria-hidden='true'>↓</i>";
    cue.firstChild.textContent=t?(en()?"Next: ":"往下看：")+t:(en()?"More below":"往下還有");
    var pill=document.querySelector("nav.pill");
    if(pill){var pr=pill.getBoundingClientRect();if(pr.height&&getComputedStyle(pill).position==="fixed"&&pr.top>innerHeight/2)cue.style.bottom=(innerHeight-pr.top+12)+"px";}
    cue.onclick=function(){hide();var y=h?h.getBoundingClientRect().top+scrollY-90:innerHeight*.85;scrollTo({top:y,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
    document.body.appendChild(cue);requestAnimationFrame(function(){cue.classList.add("on");shown=true;});
    setTimeout(hide,9000);
  },1400);
  addEventListener("scroll",function(){if(shown&&scrollY>80)hide();},{passive:true});
  if(document.querySelector(".rv")||!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var els=[].slice.call(document.querySelectorAll("main > section, main > article > section, article > section, main > .blk, main > figure, main > div > section"))
    .filter(function(e){return e.getBoundingClientRect().top>innerHeight;});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -8% 0px"});
  els.forEach(function(e){e.classList.add("sp-rv");io.observe(e);});
  addEventListener("scroll",function(){els.forEach(function(e){if(!e.classList.contains("in")&&e.getBoundingClientRect().top<innerHeight){e.classList.add("in");io.unobserve(e);}});},{passive:true});  // 捲很快跳過去的也要出現
})();</script>"""


def img_sizes(root):
    """每個 <img> 補上圖檔原始寬高（測速報告 2026-12-18：沒寫寬高，圖載入時版面會跳）。
    只動 <script> 外面、src 指到本機檔案的；搭配 :where(img){height:auto}，CSS 有指定高度的照舊。"""
    from PIL import Image
    cache = {}
    tag = re.compile(r'<img\b[^>]*>')
    parts = re.compile(r'(<script\b[\s\S]*?</script>)')
    for f in root.rglob("*.html"):
        rel = f.relative_to(root).as_posix()
        if rel.split("/")[0] in ("vault", "files", "draft", "wireframe"):
            continue
        h = f.read_text(encoding="utf-8")

        def fix(m):
            t = m.group(0)
            if " width=" in t and " height=" in t:
                return t
            src = re.search(r'\ssrc="([^"]+)"', t)
            if not src or src.group(1).startswith(("http", "data:", "//")):
                return t
            fp = (f.parent / src.group(1).split("?")[0]).resolve()
            if fp not in cache:
                try:
                    with Image.open(fp) as im:
                        cache[fp] = im.size
                except Exception:
                    cache[fp] = None
            if not cache[fp]:
                return t
            w, hh = cache[fp]
            t = re.sub(r'\s(width|height)="[^"]*"', "", t)
            return t[:4] + f' width="{w}" height="{hh}"' + t[4:]
        h2 = "".join(x if x.startswith("<script") else tag.sub(fix, x) for x in parts.split(h))
        if h2 != h and IMG_SIZE_CSS not in h2 and "</head>" in h2:
            h2 = h2.replace("</head>", IMG_SIZE_CSS + "</head>", 1)
        if "scrollRestoration='manual'" not in h2 and "</head>" in h2:
            h2 = h2.replace("</head>", RELOAD_TOP + "</head>", 1)
        h2 = re.sub(r'<style>\s*#spBar[\s\S]*?\}\)\(\);</script>', "", h2)  # 舊版先拿掉再放新的
        if "</body>" in h2 and rel != "links/index.html":
            i = h2.rfind("</body>")
            h2 = h2[:i] + SCROLL_PULL + h2[i:]
        if h2 != h:
            f.write_text(h2, encoding="utf-8")


def seo_finish(root):
    """正式版：每頁補 canonical、og:url，產 sitemap.xml（要到 Search Console 提交，GitHub 專案頁放不了根目錄 robots.txt）。"""
    urls = []
    for f in sorted(root.rglob("*.html")):
        rel = f.relative_to(root).as_posix()
        if rel.split("/")[0] in ("draft", "vault", "files") or rel.startswith("work/"):
            continue
        h = f.read_text(encoding="utf-8")
        if "<!--canonical-->" not in h or "noindex" in h:
            continue
        u = BASE_URL + ("" if rel == "index.html" else rel.replace("/index.html", "/"))
        f.write_text(h.replace("<!--canonical-->", f'<link rel="canonical" href="{u}"><meta property="og:url" content="{u}">', 1), encoding="utf-8")
        urls.append(u)
    for f in sorted((root / "work").glob("*.html")) + sorted((root / "work" / "en").glob("*.html")):
        # 不是 build_site 產的筆記（請款預估、人力編制）也補上右緣捲動條
        if root.name == "celine.fu":
            h = f.read_text(encoding="utf-8")
            h2 = re.sub(r'<div class="scr" id="scr"[\s\S]*?</style><script>[\s\S]*?</script>', lambda m: SCRUB_HTML, h, count=1)
            if 'id="scr"' not in h2 and "</body>" in h2:
                h2 = h2.replace("</body>", SCRUB_HTML + "\n</body>", 1)
            if h2 != h:
                f.write_text(h2, encoding="utf-8")
        rel = f.relative_to(root).as_posix()
        urls.append(BASE_URL + rel.replace("index.html", ""))
    today = datetime.now(TPE).strftime("%Y-%m-%d")
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
           + "".join(f"  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n" for u in dict.fromkeys(urls)) + "</urlset>\n")
    (root / "sitemap.xml").write_text(xml, encoding="utf-8")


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
    CASE_HREF.update({w["id"]: (f'case/{w["id"]}.html' if w.get("featured") and w.get("s") else f'index.html#r-{w["id"]}')
                      for w in d["work"]})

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
    (root / "design.html").write_text(design_page(d, now, featured), encoding="utf-8")
    (root / "photo.html").write_text(photo_page(d, now, featured), encoding="utf-8")
    (root / "gallery.html").write_text(gallery_page(d, now, featured), encoding="utf-8")
    (root / "marketing.html").write_text(marketing_page(d, now, featured), encoding="utf-8")
    (root / "blog").mkdir(exist_ok=True)
    for name, page in blog_pages(now, featured, d).items():
        (root / "blog" / name).write_text(page, encoding="utf-8")
    if args.live:
        seo_finish(root)
    img_sizes(root)
    where = "celine.fu/" if args.live else "celine.fu/draft/"
    print(f"寫好 {where}index.html 與 {len(featured)} 個案例頁（其餘 {len(rest)} 件在索引）")


if __name__ == "__main__":
    main()
