#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""AirQuant 簡報與白皮書的頁面圖，直接把浮水印壓進圖裡。

網頁沒辦法真的擋住截圖，所以浮水印要在圖本身：右鍵另存、截圖、轉傳，
出去的都是帶著「作品節錄・請勿轉載」的版本。

    python watermark_aq.py

只處理還沒壓過的圖（同資料夾的 _wm.json 記著做過哪些），重跑不會疊兩層。
"""

import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
AQ = HERE.parent.parent.parent / "celine.fu" / "img" / "aq"
DONE = AQ / "_wm.json"
TEXT = "傅聖嵐 作品節錄 · 請勿轉載 · 非投資邀約"
FONT = "C:/Windows/Fonts/msjh.ttc"


def stamp(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    size = max(14, w // 34)
    font = ImageFont.truetype(FONT, size)
    # 先在一張比原圖大的透明圖上排好斜的字，再轉 30 度貼回去
    diag = int(math.hypot(w, h))
    layer = Image.new("RGBA", (diag, diag), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    tw = d.textlength(TEXT, font=font)
    step_x, step_y = int(tw + size * 4), int(size * 5)
    for row, y in enumerate(range(0, diag, step_y)):
        off = (row % 2) * step_x // 2
        for x in range(-step_x + off, diag, step_x):
            d.text((x, y), TEXT, font=font, fill=(128, 128, 128, 70))
    layer = layer.rotate(30, resample=Image.BICUBIC)
    left, top = (diag - w) // 2, (diag - h) // 2
    layer = layer.crop((left, top, left + w, top + h))
    out = Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB")
    out.save(path, quality=82, optimize=True)


def main():
    done = set(json.loads(DONE.read_text(encoding="utf-8"))) if DONE.exists() else set()
    n = 0
    for p in sorted(AQ.glob("*.jpg")):
        if p.name in done or p.name.startswith("mini-"):
            continue
        stamp(p)
        done.add(p.name)
        n += 1
    DONE.write_text(json.dumps(sorted(done), ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"壓好 {n} 張浮水印（累計 {len(done)} 張）")


if __name__ == "__main__":
    main()
