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
.tsc{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
.tsc>table{margin-bottom:0}
.dg{margin:22px 0 26px}
.dg figcaption{font-size:12.5px;color:var(--muted);margin-top:10px;line-height:1.6}
.dg-flow{display:flex;align-items:stretch;gap:0;counter-reset:dg}
.dg-s{flex:1 1 0;min-width:0;border:0;border-top:2px solid var(--ink);padding:12px 4px 0 0;background:none;
  display:flex;flex-direction:column;gap:4px;counter-increment:dg}
.dg-s::before{content:counter(dg,decimal-leading-zero);font:700 11.5px var(--serif);color:var(--muted);letter-spacing:.06em}
.dg-split .dg-s::before{content:none}
.dg-s b{font-family:var(--serif);font-weight:700;font-size:15px;line-height:1.4}
.dg-s small{font-size:12.5px;line-height:1.6;color:var(--muted)}
.dg-s.dg-hi{border-top:4px solid var(--gold,#e0ad3a);padding-top:10px}
.dg-s.dg-hi b{color:var(--accent)}
.dg-s.dg-mute{border-top-style:dashed;border-top-color:var(--muted)}
.dg-s.dg-mute b{color:var(--ink-2)}
.dg-a{flex:0 0 30px;position:relative;align-self:flex-start;margin:1px 6px 0;height:0;font-style:normal}
.dg-a::after{content:"";position:absolute;left:50%;top:22px;width:7px;height:7px;border-top:1.5px solid var(--muted);border-right:1.5px solid var(--muted);transform:translateX(-60%) rotate(45deg)}
.dg-a:has(span){flex-basis:64px}
.dg-a span{position:absolute;top:38px;left:50%;transform:translateX(-50%);font-size:10.5px;white-space:nowrap;color:var(--muted)}
.dg-split{flex:1.2 1 0;display:flex;flex-direction:column;gap:16px;min-width:0}
.dg-split .dg-s{flex:0 0 auto}
.dg-cmp{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.dg-col{border:0;border-top:2px solid var(--ink);padding:12px 4px 0 0;background:none}
.dg-col b{display:block;font-family:var(--serif);font-size:15px;margin-bottom:6px}
.dg-col ul{margin:0;padding-left:18px;font-size:13px;line-height:1.8;color:var(--ink-2)}
.dg-col.dg-ok b::before{content:"✓ ";color:var(--good)}
.dg-col.dg-no{border-top:2px dashed var(--muted)}.dg-col.dg-no ul{color:var(--muted)}
.dg-col.dg-no b::before{content:"✕ ";color:var(--critical)}
.dg-tl{display:flex;flex-direction:column;gap:10px}
.dg-tl-r{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:12px}
.dg-tl-r>b{font-size:13px}
.dg-tl-c{display:grid;grid-template-columns:repeat(var(--n),1fr);border-left:1px solid var(--axis);border-bottom:1px solid var(--axis);height:26px;align-items:center}
.dg-tl-c span{height:12px;width:12px;border-radius:50%;justify-self:center}
.dg-tl-c span.on{background:var(--gold,#e0ad3a)}
.dg-tl-x{display:flex;justify-content:space-between;font-size:11px;color:var(--muted)}
@media (max-width:700px){
  .dg-flow{flex-direction:column;gap:14px}
  .dg-a{display:none}
  .dg-s{border-top:0;border-left:2px solid var(--ink);padding:2px 0 2px 14px}
  .dg-s.dg-hi{border-left:4px solid var(--gold,#e0ad3a);padding-left:12px}
  .dg-s.dg-mute{border-left-style:dashed;border-left-color:var(--muted)}
  .dg-split{margin-left:18px}
  .dg-cmp{grid-template-columns:1fr}
  .dg-tl-r{grid-template-columns:70px 1fr}
}
"""
