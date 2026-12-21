#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""請款預估、工務所人力這兩頁的「分析筆記」外框。

這兩頁是另外做好的 HTML，不經過 analysis/theme.py，所以版面要自己套：
最上面一條筆記頁頭（連回筆記目錄、連到個人網頁的背景與結果），
再在頁尾蓋一層 CSS 變數，把底色換成方格紙、主色換成金色。
圖表的系列色（--s1…、--c1…）不動，不然圖例會對不上。
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "analysis"))
from theme import BACK_JS, GA_SNIPPET  # noqa: E402

MONO = 'ui-monospace,SFMono-Regular,Consolas,"Noto Sans Mono","Noto Sans TC",monospace'

# 原稿的 <style> 在 <body> 裡面，所以這段要插在 </body> 前面，排在後面才蓋得過去
CSS = """<style>
:root{--nb-page:#f4f1e8;--nb-card:#fffdf8;--nb-gold:#a87b22;--nb-line:rgba(168,123,34,.09);
  --ground:var(--nb-page);--surface:var(--nb-card);--accent:var(--nb-gold)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --nb-page:#12110e;--nb-card:#1a1915;--nb-gold:#e0ad3a;--nb-line:rgba(224,173,58,.055)}}
:root[data-theme="dark"]{--nb-page:#12110e;--nb-card:#1a1915;--nb-gold:#e0ad3a;--nb-line:rgba(224,173,58,.055)}
body{background-color:var(--nb-page)!important;
  background-image:linear-gradient(var(--nb-line) 1px,transparent 1px),
    linear-gradient(90deg,var(--nb-line) 1px,transparent 1px)!important;
  background-size:22px 22px!important}
h1,h2,h3{font-family:%(mono)s!important;letter-spacing:-.01em}
.nbh{max-width:1100px;margin:0 auto;padding:30px 18px 6px;
  font:15px/1.7 system-ui,-apple-system,"Segoe UI","Noto Sans TC",sans-serif;color:inherit}
.nbh a{color:inherit}
.nbh-b{font-size:13px;letter-spacing:.06em;opacity:.65;text-decoration:none}
.nbh-k{margin:10px 0 0;font:600 12px/1.4 %(mono)s;letter-spacing:.12em;color:var(--nb-gold)}
.nbh-k span{margin:0 8px;opacity:.6}
.nbh-x{margin:12px 0 0;padding:10px 14px;border:1px dashed rgba(138,134,124,.6);
  background:var(--nb-card);font-size:14px}
.nbh-x a{color:var(--nb-gold);font-weight:600;text-underline-offset:3px}
.nbh-n{margin:10px 0 0;padding:12px 14px;border-left:3px solid var(--nb-gold);
  background:var(--nb-card);font-size:13.5px;line-height:1.75;opacity:.92}
.nbh-n b{font-weight:600}
.nbh-nav{margin:12px 0 0;font-size:13px}
.nbh-nav a{color:var(--nb-gold);text-decoration:none;margin-right:18px}
</style>
""" % {"mono": MONO}


def header(*, back, note, skills):
    """back：個人網頁上這個案子的位置；note：這份資料的性質（去識別化、試算等）。"""
    return f"""<header class="nbh">
  <a class="nbh-b" href="../">← 傅聖嵐 Fu Sheng-Lan</a>
  <p class="nbh-k">ANALYSIS NOTES<span>·</span>分析筆記</p>
  <p class="nbh-x">這頁是計算過程。<a href="{back}">這個案子的背景與結果 →</a></p>
  <div class="nbh-n">{note}<br><b>用到的：</b>{skills}</div>
  <p class="nbh-nav"><a href="index.html">← 筆記目錄</a><a href="../">個人網頁</a></p>
</header>
"""


def wrap(html, head_html):
    """插頁頭（<body> 後）、樣式（</body> 前）、GA（</head> 前或 <body> 前）。"""
    import re
    html = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + "\n" + head_html, html, count=1)
    html = (html.replace("</body>", CSS + BACK_JS + "</body>", 1) if "</body>" in html
            else html + CSS + BACK_JS)
    if "</head>" in html:
        html = html.replace("</head>", GA_SNIPPET + "\n</head>", 1)
    else:
        html = re.sub(r"(<body[^>]*>)", lambda m: GA_SNIPPET + "\n" + m.group(1), html, count=1)
    return html
