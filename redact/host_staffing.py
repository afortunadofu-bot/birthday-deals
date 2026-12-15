#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把工務所人力編制的試算頁放進公開作品集。

    python host_staffing.py

輸入 `source/staffing.html`（原稿，不進版控）
輸出 `../../../celine.fu/work/staffing-model.html`

這一份跟 billing 不一樣，裡面沒有業主、廠商或案名，所以不用代號化；
要補的是脈絡：工時是業界經驗值不是官方統計、法規門檻的出處在頁尾。
原稿本來就把法條與縣市公告的連結附在最後，那些一個都不動。
"""

import os
import re
import sys
from pathlib import Path

import mobile_css
import notebook

HERE = Path(__file__).resolve().parent
SRC = HERE / "source" / "staffing.html"
OUT = (Path(os.environ.get("PORTFOLIO_OUT")
       or HERE.parent.parent.parent / "celine.fu") / "work" / "staffing-model.html")

BANNER = notebook.header(
    back="../index.html#r-j-staffing",
    note=("<b>自己做的試算模型，不是官方統計。</b>工時是把職務拆成工項後逐項估的經驗值，"
          "實際可能差到 ±20–30%，用在自己的案子前建議先記兩週工時校正。"
          "法規門檻來自營造業法、職業安全衛生管理辦法、公共工程品質管理作業要點和幾個縣市的公告，"
          "出處連結在頁尾。"),
    skills="人力資源規劃 · 工時分析 · 法規遵循 · 專案成本控管 · 試算模型（可自己改參數）· 職務拆解與尖峰對照")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if not SRC.exists():
        sys.exit(f"找不到原稿 {SRC}")

    html = SRC.read_text(encoding="utf-8")
    html = re.sub(r"<title>.*?</title>",
                  "<title>分析筆記｜工務所人力編制試算</title>\n"
                  '<link rel="icon" href="../img/icon-work.svg" type="image/svg+xml">\n'
                  '<link rel="alternate icon" href="../img/icon-work-32.png" sizes="32x32">',
                  html, count=1, flags=re.S)
    patch, n_sel = mobile_css.mobile_patch(html)
    html = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + "\n" + patch, html, count=1)
    html = notebook.wrap(html, BANNER)
    if "筆記目錄" not in html:
        sys.exit("banner 沒插進去，檢查 <body> 標籤")

    sys.path.insert(0, str(HERE.parent / "analysis"))
    from mascot import mascot  # 每頁都有的熊貓
    from nbar import NBAR  # 上方列：名字、中文·EN、深淺色、選單
    html = html.replace("</body></html>", mascot("../img/mascot/") + "</body></html>", 1)
    html = html.replace("——", "，")  # 破折號讀起來像 AI 稿，改逗號
    html = __import__("re").sub(r"(<body[^>]*>)", lambda m: m.group(1) + NBAR, html, count=1)
    OUT.write_text(html, encoding="utf-8")
    print(f"寫好 {OUT.parent.name}/{OUT.name}（{len(html):,} 字元）")
    print(f"  手機版：{n_sel} 條小字級拉到 12.5px，寬圖表可橫向捲動")


if __name__ == "__main__":
    main()
