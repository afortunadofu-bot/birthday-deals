#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""外部文件頁的手機可讀性補丁。

兩份放進作品集的文件（請款預估、工務所人力編制）是在別的地方做好的，
版型照桌機排。搬到手機上有兩個問題：

  1. 11～12px 的中文在手機上太小。這裡的做法是掃過頁面自己的 CSS，
     把所有字級小於 12.5px 的規則「選擇器」收集起來，再補一條只在
     手機生效的規則把它們拉到 12.5px。不改桌機版，也不用猜 class 名字。
  2. 寬圖表被壓縮成螢幕寬，裡面的文字只剩 4～5px。用一小段 script 在手機上
     把它們包進可橫向捲動的容器，維持原尺寸。

兩段東西都插在 <body> 之後，所以在文件順序上贏過 <head> 裡的原始樣式。
"""

import re

MIN_PX = 12.5
# 列印版與「螢幕夠寬才生效」的區塊不用管，其餘 @media 裡的規則照樣要掃
# （原稿的小字很多就寫在它自己的 max-width 區塊裡）
_SKIP_AT = re.compile(
    r"@(?:media\s+print|media[^{]*min-width|supports)[^{]*\{(?:[^{}]|\{[^{}]*\})*\}", re.S)
_AT_OPEN = re.compile(r"@[a-z-]+[^{]*\{", re.I)
_RULE = re.compile(r"([^{}@]+)\{([^{}]*)\}", re.S)
_FS = re.compile(r"font-size\s*:\s*([\d.]+)px")

SWIPE_JS = """<script>
/* 手機上把寬圖表包進可橫向捲動的容器，維持原尺寸，裡面的字才讀得到。
   不用 CSS :has()，舊一點的 Android 瀏覽器也吃得到。 */
(function () {
  if (!window.matchMedia || !matchMedia('(max-width:760px)').matches) return;
  var run = function () {
    [].forEach.call(document.querySelectorAll('svg'), function (s) {
      var vb = s.viewBox && s.viewBox.baseVal;
      if (!vb || vb.width < 420 || s.parentNode.dataset.swipe) return;
      var box = document.createElement('div');
      box.dataset.swipe = '1';
      box.style.cssText = 'overflow-x:auto;-webkit-overflow-scrolling:touch';
      s.parentNode.insertBefore(box, s);
      box.appendChild(s);
      s.style.minWidth = Math.min(vb.width, 700) + 'px';
    });
  };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', run);
  else run();
})();
</script>
"""

BASE_CSS = """  table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}
  a,td,th,li{overflow-wrap:anywhere}
  a{padding:3px 0}
  /* 表格裡的字級多半寫在 style 屬性上（11～13px），CSS 掃不到，
     只能用 !important 蓋過去。手機上統一 12.5px，表格本來就可以橫向捲。 */
  table,table th,table td{font-size:12.5px !important}"""


def small_selectors(html):
    """回傳頁面自己的 CSS 裡，字級小於 MIN_PX 的那些選擇器。"""
    css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", html, re.S))
    css = _SKIP_AT.sub("", css)
    css = _AT_OPEN.sub("", css)   # 其餘 @media 只拆掉外殼，裡面的規則留著掃
    out = []
    for sel, body in _RULE.findall(css):
        m = _FS.search(body)
        if not m or float(m.group(1)) >= MIN_PX:
            continue
        sel = " ".join(sel.split())
        if sel and sel not in out:
            out.append(sel)
    return out


def mobile_patch(html):
    """產生要插在 <body> 後面的 <style> 與 <script>。"""
    sels = small_selectors(html)
    bump = ""
    if sels:
        # 用 !important 是因為原稿有些小字寫在更specific 的選擇器上，
        # 這裡只針對「已經量到小於 12.5px」的那些選擇器，不會把別的字改掉
        bump = ("\n  /* 這些原本是 11～12px，手機上拉到 %spx */\n  %s{font-size:%spx !important}"
                % (MIN_PX, ",\n  ".join(sels), MIN_PX))
    return ("<style>@media(max-width:760px){\n%s%s\n}</style>\n%s"
            % (BASE_CSS, bump, SWIPE_JS)), len(sels)
