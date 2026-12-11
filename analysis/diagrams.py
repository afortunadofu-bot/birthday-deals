"""分析筆記用的示意圖：流程、對照、時間軸。用 HTML＋CSS 畫，不是圖片：
手機會自動改成直排，英文版的翻譯流程也翻得到裡面的字。樣式在 theme.py 的 DG_CSS。"""
from html import escape as _e


def _step(s):
    if isinstance(s, str):
        s = (s, "")
    t, sub = s[0], s[1] if len(s) > 1 else ""
    tone = s[2] if len(s) > 2 else ""
    return (f'<div class="dg-s{" dg-" + tone if tone else ""}"><b>{t}</b>'
            + (f"<small>{sub}</small>" if sub else "") + "</div>")


def flow(steps, caption="", arrows=None, end=None):
    """steps：[(標題, 說明, 色調)]，色調 ""／"hi"（重點）／"mute"。
    arrows：每個箭頭上的小字（長度 = len(steps) - 1，可放 ""）。
    end：最後一步之後分岔成兩個結果 [(標題, 說明, 色調), (…)]。"""
    arrows = arrows or [""] * (len(steps) - 1)
    out = ""
    for i, s in enumerate(steps):
        out += _step(s)
        if i < len(steps) - 1:
            out += f'<i class="dg-a" aria-hidden="true">{f"<span>{arrows[i]}</span>" if arrows[i] else ""}</i>'
    if end:
        out += '<i class="dg-a" aria-hidden="true"></i><div class="dg-split">' + "".join(_step(x) for x in end) + "</div>"
    cap = f"<figcaption>{caption}</figcaption>" if caption else ""
    return f'<figure class="dg"><div class="dg-flow">{out}</div>{cap}</figure>'


def compare(left, right, caption=""):
    """left/right：(標題, [項目…], 色調 "ok"／"no")"""
    def col(c):
        t, items, tone = c
        return (f'<div class="dg-col dg-{tone}"><b>{t}</b><ul>'
                + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>")
    cap = f"<figcaption>{caption}</figcaption>" if caption else ""
    return f'<figure class="dg"><div class="dg-cmp">{col(left)}{col(right)}</div>{cap}</figure>'


def dots(rows, n, labels, caption=""):
    """示意時間軸：rows = [(名字, [第幾格有點…])]，n 格，labels 是格子下面的字（可以比 n 少，平均放）。"""
    body = ""
    for name, hits in rows:
        cells = "".join(f'<span class="{"on" if i in hits else ""}"></span>' for i in range(n))
        body += f'<div class="dg-tl-r"><b>{name}</b><div class="dg-tl-c" style="--n:{n}">{cells}</div></div>'
    lab = "".join(f"<span>{x}</span>" for x in labels)
    body += f'<div class="dg-tl-r dg-tl-l"><b></b><div class="dg-tl-x">{lab}</div></div>'
    cap = f"<figcaption>{caption}</figcaption>" if caption else ""
    return f'<figure class="dg"><div class="dg-tl">{body}</div>{cap}</figure>'


DG_CSS = """
.dg{margin:22px 0 26px}
.dg figcaption{font-size:12.5px;color:var(--muted);margin-top:10px;line-height:1.6}
.dg-flow{display:flex;align-items:stretch;gap:0}
.dg-s{flex:1 1 0;min-width:0;border:1.5px solid var(--ink);border-radius:4px;padding:12px 12px 11px;background:var(--card);
  display:flex;flex-direction:column;gap:5px}
.dg-s b{font-size:14px;line-height:1.4}
.dg-s small{font-size:12px;line-height:1.55;color:var(--ink-2)}
.dg-s.dg-hi{background:var(--gold,#e8b92e);border-color:var(--gold,#e8b92e);color:#15140f}
.dg-s.dg-hi b{color:#15140f!important}.dg-s.dg-hi small{color:#2e2a20!important}
.dg-s.dg-mute{border-style:dashed;border-color:var(--muted)}
.dg-a{flex:0 0 34px;position:relative;align-self:center;height:2px;background:var(--ink);margin:0 4px 0 2px;font-style:normal}
.dg-a::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:7px solid var(--ink);border-right:0}
.dg-a:has(span){flex-basis:78px}
.dg-a span{position:absolute;bottom:6px;left:50%;transform:translateX(-50%);font-size:10.5px;white-space:nowrap;color:var(--muted)}
.dg-split{flex:1.2 1 0;display:flex;flex-direction:column;gap:10px;min-width:0}
.dg-split .dg-s{flex:1 1 auto}
.dg-cmp{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.dg-col{border:1.5px solid var(--ink);border-radius:4px;padding:14px 16px;background:var(--card)}
.dg-col b{display:block;font-size:14px;margin-bottom:8px}
.dg-col ul{margin:0;padding-left:18px;font-size:13px;line-height:1.75}
.dg-col.dg-ok b::before{content:"✓ ";color:var(--good)}
.dg-col.dg-no{border-style:dashed;border-color:var(--muted)}
.dg-col.dg-no b::before{content:"✕ ";color:var(--critical)}
.dg-tl{display:flex;flex-direction:column;gap:10px}
.dg-tl-r{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:12px}
.dg-tl-r>b{font-size:13px}
.dg-tl-c{display:grid;grid-template-columns:repeat(var(--n),1fr);border-left:1px solid var(--axis);border-bottom:1px solid var(--axis);height:26px;align-items:center}
.dg-tl-c span{height:12px;width:12px;border-radius:50%;justify-self:center}
.dg-tl-c span.on{background:var(--gold,#e8b92e);border:1.5px solid var(--ink)}
.dg-tl-x{display:flex;justify-content:space-between;font-size:11px;color:var(--muted)}
@media (max-width:700px){
  .dg-flow{flex-direction:column}
  .dg-a{flex:0 0 26px;width:2px;height:26px;align-self:center;margin:2px 0}
  .dg-a::after{right:auto;left:-4px;top:auto;bottom:-1px;border:5px solid transparent;border-top:7px solid var(--ink);border-bottom:0}
  .dg-a span{bottom:auto;left:12px;top:50%;transform:translateY(-50%)}
  .dg-cmp{grid-template-columns:1fr}
  .dg-tl-r{grid-template-columns:70px 1fr}
}
"""
