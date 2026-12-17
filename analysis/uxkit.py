"""設計頁：一支 app 從需求到交付的整套設計產出物（以 RelateStats 為例）。

2026-12-17 她說設計頁看不出會 UI/UX、Figma 那些，要「完整 app 開發會用到的圖」：
User flow、Wireframe、Mockup、Prototype、Design system、Spec。
顏色、字級、間距、畫面名稱和文案都從 RelateStats 的原始碼（Theme.kt、DashboardScreen.kt…）抄來，不是編的。
"""

C = dict(cyan="#00F5FF", pink="#FF2D78", green="#39FF14", yellow="#FFE600", purple="#BF00FF",
         deep="#080C14", card="#111827", surface="#1A2233", text="#F0F4FF", text2="#8A9BBE", line="#1E2D42")
HEAT = ["#0D2137", "#1A4B6E", "#0077B6", "#00B4D8", "#00F5FF", "#FFE600", "#FF6B35", "#FF2D78"]


def z(a, b):
    return f'<span class="zh">{a}</span><span class="en">{b}</span>'


# ── 1. User flow ─────────────────────────────────────────────
def flow_svg():
    W, H = 1100, 340
    nodes = [  # id, x, y, w, 中文, 英文, kind
        ("a", 20, 40, 120, "安裝打開", "Install & open", "s"),
        ("b", 180, 40, 150, "權限引導頁", "Permission onboarding", "p"),
        ("q", 370, 40, 120, "兩項都授權？", "Both granted?", "d"),
        ("c", 540, 40, 150, "總覽排行", "Ranking overview", "p"),
        ("e", 540, 180, 150, "空狀態：等待訊號中", "Empty: waiting for signal", "p"),
        ("d", 740, 40, 150, "聯絡人詳細", "Contact detail", "p"),
        ("f", 740, 180, 150, "分享卡片（3 種風格）", "Share card (3 styles)", "p"),
        ("g", 930, 180, 150, "刪除前確認視窗", "Delete confirmation", "m"),
        ("h", 540, 270, 150, "分享到 LINE／IG／相簿", "Share to LINE / IG / photos", "s"),
    ]
    N = {n[0]: n for n in nodes}
    def cx(k): n = N[k]; return n[1] + n[3] / 2
    def mid(k): n = N[k]; return n[2] + 22
    edges = [("a", "b", ""), ("b", "q", ""), ("q", "c", "是 yes"), ("q", "b", "否 no"), ("c", "e", "還沒資料"),
             ("c", "d", "點一張卡"), ("d", "f", "分享"), ("d", "g", "刪除"), ("f", "h", "")]
    out = [f'<svg viewBox="0 0 {W} {H}" class="ux-svg" role="img" aria-label="RelateStats 使用者流程圖">',
           '<defs><marker id="uxA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>']
    for a, b, lab in edges:
        na, nb = N[a], N[b]
        if a == "q" and b == "b":
            d = f"M{cx('q')} {na[2]} C {cx('q')} 4, {cx('b')} 4, {cx('b')} {nb[2]}"
            lx, ly = (cx('q') + cx('b')) / 2, 12
        elif na[2] == nb[2]:
            d = f"M{na[1] + na[3]} {mid(a)} L{nb[1] - 4} {mid(b)}"
            lx, ly = (na[1] + na[3] + nb[1]) / 2, mid(a) - 8
        elif na[1] == nb[1]:
            d = f"M{cx(a)} {na[2] + 44} L{cx(b)} {nb[2] - 4}"
            lx, ly = cx(a) + 36, (na[2] + 44 + nb[2]) / 2
        else:
            d = f"M{cx(a)} {na[2] + 44} L{cx(b)} {nb[2] - 4}"
            lx, ly = (cx(a) + cx(b)) / 2 + 22, (na[2] + 44 + nb[2]) / 2
        out.append(f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#uxA)" opacity=".7"/>')
        if lab:
            out.append(f'<text x="{lx:.0f}" y="{ly:.0f}" class="ux-el" text-anchor="middle">{lab}</text>')
    for k, x, y, w, zh, en, kind in nodes:
        if kind == "d":
            out.append(f'<path d="M{x + w / 2} {y - 4} L{x + w + 6} {y + 22} L{x + w / 2} {y + 48} L{x - 6} {y + 22}z" class="ux-nd"/>')
        else:
            rx = 22 if kind == "s" else 8
            cls = "ux-nm" if kind == "m" else "ux-n"
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="44" rx="{rx}" class="{cls}"/>')
        out.append(f'<text x="{x + w / 2}" y="{y + 27}" text-anchor="middle" class="ux-t"><tspan class="zh">{zh}</tspan><tspan class="en">{en}</tspan></text>')
    out.append('</svg>')
    return "".join(out)


# ── 2. Wireframe（低擬真，灰框） ─────────────────────────────
def phone(title, body, label="wireframe"):
    return (f'<figure class="ux-wf"><svg viewBox="0 0 180 340" role="img" aria-label="{label}">'
            '<rect x="1" y="1" width="178" height="338" rx="22" class="wf-ph"/><rect x="66" y="10" width="48" height="6" rx="3" class="wf-b"/>'
            f'{body}</svg><figcaption>{title}</figcaption></figure>')


def wireframes():
    b = lambda x, y, w, h, r=4, c="wf-b": f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" class="{c}"/>'
    t = lambda x, y, s, c="wf-l": f'<text x="{x}" y="{y}" class="{c}">{s}</text>'
    onboard = (t(90, 70, "📡", "wf-ic") + b(40, 84, 100, 8) + b(28, 98, 124, 5, 2, "wf-c") + b(36, 108, 108, 5, 2, "wf-c")
               + b(16, 134, 148, 64, 10, "wf-k") + b(26, 146, 70, 7) + b(26, 160, 100, 5, 2, "wf-c") + b(104, 176, 50, 14, 7, "wf-cta") + t(129, 186, "CTA", "wf-x")
               + b(16, 206, 148, 64, 10, "wf-k") + b(26, 218, 70, 7) + b(26, 232, 100, 5, 2, "wf-c") + b(104, 248, 50, 14, 7, "wf-cta") + t(129, 258, "CTA", "wf-x")
               + b(40, 292, 100, 12, 6, "wf-c"))
    rows = "".join(b(16, 128 + i * 44, 148, 38, 10, "wf-k") + b(24, 136 + i * 44, 20, 20, 10) + b(52, 136 + i * 44, 60, 6)
                   + b(52, 148 + i * 44, 96 - i * 14, 5, 2, "wf-heat") for i in range(5))
    dash = (b(16, 30, 70, 9) + b(16, 44, 90, 5, 2, "wf-c") + b(16, 58, 148, 34, 10, "wf-k") + "".join(b(24 + i * 48, 66, 36, 18, 3) for i in range(3))
            + "".join(b(16 + i * 50, 98, 46, 14, 7, "wf-cta" if i == 0 else "wf-c") for i in range(3)) + b(16, 116, 148, 8, 4, "wf-c") + rows)
    detail = (b(0, 0, 180, 340, 22, "wf-dim") + b(10, 40, 160, 290, 16, "wf-k") + b(20, 52, 70, 9) + b(144, 50, 16, 16, 8, "wf-c")
              + b(20, 76, 140, 40, 8, "wf-c") + "".join(b(20 + (i % 2) * 72, 124 + (i // 2) * 30, 68, 26, 6, "wf-b2") for i in range(4))
              + b(20, 190, 60, 7) + "".join(b(20 + i * 5.6, 204, 4.6, 30, 1, "wf-heat") for i in range(24))
              + b(20, 246, 70, 7) + b(20, 260, 140, 6, 3, "wf-c") + b(20, 272, 110, 6, 3, "wf-c")
              + b(20, 298, 66, 18, 9, "wf-cta") + b(94, 298, 66, 18, 9, "wf-c"))
    share = (b(0, 0, 180, 340, 22, "wf-dim") + b(22, 46, 136, 200, 14, "wf-k") + b(40, 64, 60, 8) + b(40, 84, 100, 60, 8, "wf-b2")
             + b(40, 154, 40, 18) + b(96, 154, 40, 18) + b(40, 196, 100, 16, 8, "wf-cta") + t(90, 207, "下載 CTA", "wf-x")
             + "".join(b(22 + i * 47, 258, 42, 18, 9, "wf-cta" if i == 0 else "wf-c") for i in range(3))
             + "".join(b(30 + i * 44, 290, 32, 32, 16, "wf-b2") for i in range(3)))
    return (phone(z("權限引導", "Onboarding"), onboard, "權限引導線框稿") + phone(z("總覽排行", "Ranking"), dash, "總覽排行線框稿")
            + phone(z("聯絡人詳細（對話框）", "Detail (dialog)"), detail, "聯絡人詳細線框稿") + phone(z("分享卡片", "Share card"), share, "分享卡片線框稿"))


# ── 4. Design system ────────────────────────────────────────
def design_system():
    sw = [("cyan", "NeonCyan", "主色 · 按鈕、選中", "Primary"), ("pink", "NeonPink", "次色 · 刪除、警示", "Secondary / danger"),
          ("green", "NeonGreen", "成功 · 已授權", "Success"), ("yellow", "NeonYellow", "強調", "Highlight"), ("purple", "NeonPurple", "群組標籤", "Group tag"),
          ("deep", "BgDeep", "背景", "Background"), ("card", "BgCard", "卡片", "Card"), ("surface", "BgSurface", "次層", "Surface"),
          ("text", "TextPrimary", "主要文字", "Text"), ("text2", "TextSecond", "次要文字", "Secondary text"), ("line", "Divider", "分隔線", "Divider")]
    sws = "".join(f'<li><i style="background:{C[k]}"></i><b>{n}</b><code>{C[k]}</code><small>{z(a, b)}</small></li>' for k, n, a, b in sw)
    heat = "".join(f'<i style="background:{c}" title="{c}"></i>' for c in HEAT)
    ty = [(18, "SemiBold", "空狀態標題", "Empty-state title", "等待訊號中..."), (16, "Bold", "卡片名稱", "Card name", "小明"),
          (14, "SemiBold", "區塊標題", "Section title", "24小時活躍分佈"), (13, "Bold", "按鈕", "Button", "前往授權"),
          (11, "Regular", "數據標籤", "Metric label", "訊息 128"), (9, "Regular", "小標籤", "Tag", "群組")]
    tys = "".join(f'<li><span class="ds-sz">{s}sp · {w}</span><span class="ds-sm" style="font-size:{s * 1.15:.0f}px;font-weight:{700 if "Bold" in w else 600 if "Semi" in w else 400}">{ex}</span><small>{z(a, b)}</small></li>'
                  for s, w, a, b, ex in ty)
    comp = (f'<div class="ds-cp">'
            f'<div><button type="button" class="rs-btn">前往授權</button><small>Button · CTA</small></div>'
            f'<div><span class="rs-ok">✅ 已授權</span><small>Status</small></div>'
            f'<div><span><span class="rs-tab on">今天</span><span class="rs-tab">本週</span><span class="rs-tab">全部</span></span><small>Tabs · {z("時間篩選", "Time filter")}</small></div>'
            f'<div><span class="rs-chip">群組</span><small>Chip / Tag</small></div>'
            f'<div><span class="rs-search">🔍 搜尋聯絡人...</span><small>Search field</small></div>'
            f'<div><span class="rs-heat"><i style="width:72%"></i></span><small>{z("熱度條", "Heat bar")}</small></div>'
            '</div>')
    return (f'<div class="ds"><div><p class="ux-h4">{z("色票（Theme.kt）", "Colour tokens (Theme.kt)")}</p><ul class="ds-sw">{sws}</ul>'
            f'<p class="ux-h4">{z("熱度色階：互動越多越暖", "Heat scale, cold to hot")}</p><p class="ds-heat">{heat}</p></div>'
            f'<div><p class="ux-h4">{z("字級", "Type scale")}</p><ul class="ds-ty">{tys}</ul>'
            f'<p class="ux-h4">{z("元件", "Components")}</p>{comp}</div></div>')


# ── 5. Spec（標註間距，交給工程） ─────────────────────────────
def spec_svg():
    return f'''<svg viewBox="0 0 560 210" class="ux-svg ux-spec" role="img" aria-label="聯絡人卡片的設計標註">
<rect x="60" y="40" width="380" height="110" rx="16" fill="{C['card']}"/>
<circle cx="102" cy="78" r="16" fill="{C['surface']}" stroke="{C['cyan']}"/><text x="102" y="83" text-anchor="middle" fill="{C['cyan']}" font-size="13" font-weight="700">1</text>
<rect x="132" y="66" width="90" height="12" rx="3" fill="{C['text']}" opacity=".9"/>
<rect x="236" y="66" width="34" height="12" rx="6" fill="none" stroke="{C['purple']}"/><text x="253" y="75.5" text-anchor="middle" fill="{C['purple']}" font-size="8">群組</text>
<rect x="132" y="88" width="230" height="8" rx="4" fill="{C['line']}"/><rect x="132" y="88" width="160" height="8" rx="4" fill="url(#hg)"/>
<defs><linearGradient id="hg"><stop offset="0" stop-color="{HEAT[2]}"/><stop offset="1" stop-color="{HEAT[7]}"/></linearGradient></defs>
<rect x="132" y="106" width="60" height="22" rx="6" fill="{C['surface']}"/><rect x="200" y="106" width="60" height="22" rx="6" fill="{C['surface']}"/><rect x="268" y="106" width="60" height="22" rx="6" fill="{C['surface']}"/>
<g class="sp" stroke="{C['pink']}" fill="{C['pink']}" font-size="11">
<path d="M60 30 H440" /><path d="M60 26v8M440 26v8"/><text x="250" y="24" text-anchor="middle" stroke="none">width: fill · radius 16dp</text>
<path d="M60 160 H74" /><path d="M60 156v8M74 156v8"/><text x="67" y="178" text-anchor="middle" stroke="none">14dp</text>
<path d="M450 40 V150"/><path d="M446 40h8M446 150h8"/><text x="460" y="99" stroke="none">padding 14dp</text>
<path d="M86 104 h32"/><text x="102" y="120" text-anchor="middle" stroke="none">32dp</text>
<path d="M132 92 h-8"/><text x="20" y="94" stroke="none">HeatBar 8dp</text>
<path d="M118 78 h14"/><text x="125" y="58" text-anchor="middle" stroke="none">10dp</text>
</g></svg>'''


# ── 6. Prototype（可以點的原型） ─────────────────────────────
def prototype():
    rows = "".join(f'<button type="button" class="pt-row" data-go="detail"><b>{i + 1}</b><span>{n}<i style="width:{w}%"></i></span></button>'
                   for i, (n, w) in enumerate([("小明", 92), ("讀書會群組", 74), ("媽媽", 61), ("阿哲", 40)]))
    return f'''<div class="pt" id="uxPt">
  <div class="pt-ph">
    <section class="pt-s on" data-s="onboard"><p class="pt-ic">📡</p><p class="pt-h">開啟兩個權限</p>
      <div class="pt-k"><b>通知監聽</b><button type="button" class="rs-btn pt-g" data-ok>前往授權</button></div>
      <div class="pt-k"><b>無障礙服務</b><button type="button" class="rs-btn pt-g" data-ok>前往授權</button></div>
      <button type="button" class="pt-next" data-go="dash" disabled>開始看排行 →</button></section>
    <section class="pt-s" data-s="dash"><p class="pt-h">你的社交熱力圖</p>
      <p class="pt-tabs"><span class="rs-tab on">今天</span><span class="rs-tab">本週</span><span class="rs-tab">全部</span></p>{rows}</section>
    <section class="pt-s" data-s="detail"><div class="pt-modal"><p class="pt-h">小明 <button type="button" class="pt-x" data-go="dash" aria-label="關閉">×</button></p>
      <p class="pt-hm">{"".join(f'<i style="background:{HEAT[min(7, (h * 7 + 3) % 8)]}"></i>' for h in range(24))}</p>
      <button type="button" class="rs-btn" data-toast>產生分享卡片</button>
      <button type="button" class="pt-del" data-go="confirm">刪除此人紀錄</button></div></section>
    <section class="pt-s" data-s="confirm"><div class="pt-modal pt-c"><p class="pt-h" style="color:{C['pink']}">確定刪除？</p>
      <p class="pt-n">將刪除「小明」的所有互動紀錄，此操作無法復原。</p>
      <p class="pt-bt"><button type="button" class="pt-cn" data-go="detail">取消</button><button type="button" class="pt-dl" data-go="dash">刪除</button></p></div></section>
    <p class="pt-toast" role="status" aria-live="polite"></p>
  </div>
  <div class="pt-note"><p class="ux-h4">{z("點點看", "Try it")}</p><ol>
    <li>{z("按兩個「前往授權」，下一步才會亮（權限沒開就沒有資料）。", "Grant both permissions; the next step lights up only then.")}</li>
    <li>{z("點任一位聯絡人，詳細頁用對話框（Modal）蓋在排行上，關掉就回原處。", "Tap a contact. Detail opens as a modal over the list, so closing returns you to where you were.")}</li>
    <li>{z("「產生分享卡片」會跳出 Toast，幾秒後自己消失。", "Share shows a toast that fades on its own.")}</li>
    <li>{z("刪除是不能復原的動作，所以多一個確認視窗，按鈕用粉紅色。", "Delete can't be undone, so it gets a confirmation dialog and the pink danger colour.")}</li></ol>
    <p class="pt-sm">{z("文案和流程照 app 原始碼；這是網頁做的示意原型，不是 app 本身。", "Copy and flow follow the app's source code. This is a web prototype, not the app itself.")}</p></div>
</div>
<script>(function(){{
  var r=document.getElementById("uxPt"); if(!r) return; var ph=r.querySelector(".pt-ph"), tst=r.querySelector(".pt-toast"), tm;
  function go(s){{ [].forEach.call(r.querySelectorAll(".pt-s"),function(x){{ x.classList.toggle("on",x.dataset.s===s); }}); }}
  r.addEventListener("click",function(e){{
    var b=e.target.closest("button"); if(!b) return;
    if(b.hasAttribute("data-ok")){{ b.textContent="✅ 已授權"; b.className="rs-ok"; b.disabled=true;
      if(r.querySelectorAll("[data-ok]:not(:disabled)").length===0) r.querySelector(".pt-next").disabled=false; return; }}
    if(b.hasAttribute("data-toast")){{ tst.textContent="分享卡片已產生"; tst.classList.add("on"); clearTimeout(tm); tm=setTimeout(function(){{ tst.classList.remove("on"); }},2200); return; }}
    if(b.dataset.go) go(b.dataset.go);
  }});
}})();</script>'''


CSS = f"""
.ux{{margin-top:12px}}
.ux-tabs{{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 18px}}
.ux-tabs button{{font:600 13px var(--sans);padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer}}
.ux-tabs button[aria-selected="true"]{{background:var(--ink);color:var(--page);border-color:var(--ink)}}
.ux-tabs button i{{font-style:normal;opacity:.55;margin-right:6px;font-family:"IBM Plex Mono",monospace;font-size:11px}}
.ux-p{{border:1px solid var(--line);border-radius:14px;padding:22px;background:var(--card)}}
.ux-p[hidden]{{display:none}}
.ux-what{{margin:0 0 14px;font-size:14.5px;color:var(--ink-2);line-height:1.7}}
.ux-what b{{color:var(--ink)}}
.ux-svg{{width:100%;height:auto;color:var(--ink);display:block}}
.ux-n{{fill:var(--page);stroke:var(--ink);stroke-width:1.3}}.ux-nm{{fill:var(--page);stroke:{C['pink']};stroke-width:1.6;stroke-dasharray:4 3}}
.ux-nd{{fill:#fff6dc;stroke:var(--gold-d);stroke-width:1.3}}
:root[data-theme="dark"] .ux-nd{{fill:#3a3020}}
.ux-t{{font:600 12.5px var(--sans);fill:var(--ink)}}.ux-el{{font:500 10.5px var(--sans);fill:var(--muted)}}
.ux-flow-h{{display:none;margin:6px 0 0;text-align:center;font:500 11.5px "IBM Plex Mono",monospace;color:var(--muted)}}
.ux-wfs{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}}
.ux-wf{{margin:0}}.ux-wf svg{{width:100%;height:auto;display:block}}.ux-wf figcaption{{text-align:center;font-size:13px;margin-top:8px;color:var(--muted)}}
.wf-ph{{fill:#fafafa;stroke:#8a8a8a;stroke-width:1.5}}.wf-b{{fill:#b9b9b9}}.wf-c{{fill:#e2e2e2}}.wf-k{{fill:#fff;stroke:#c9c9c9}}.wf-b2{{fill:#ececec;stroke:#d2d2d2}}
.wf-cta{{fill:#7d7d7d}}.wf-heat{{fill:#a5a5a5}}.wf-dim{{fill:#000;opacity:.18}}.wf-x{{font:700 7px var(--sans);fill:#fff;text-anchor:middle}}.wf-ic{{font-size:22px;text-anchor:middle}}.wf-l{{font-size:9px;fill:#777}}
.ux-mk{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}}.ux-mk img{{width:100%;border-radius:12px;border:1px solid var(--line)}}
.ux-mk figure{{margin:0}}.ux-mk figcaption{{font-size:12.5px;color:var(--muted);margin-top:6px;text-align:center}}
.ds{{display:grid;grid-template-columns:1fr 1fr;gap:30px}}
.ux-h4{{font-size:12px;letter-spacing:.1em;color:var(--gold-d);margin:0 0 10px;text-transform:uppercase;font-weight:700}}
.ds-sw{{list-style:none;margin:0 0 20px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px}}
.ds-sw li{{display:grid;grid-template-columns:30px 1fr;column-gap:10px;align-items:center;font-size:12.5px}}
.ds-sw i{{grid-row:1/span 3;width:30px;height:30px;border-radius:8px;border:1px solid rgba(127,127,127,.35)}}
.ds-sw code{{font-size:11px;color:var(--muted)}}.ds-sw small{{color:var(--muted);font-size:11.5px}}
.ds-heat{{display:flex;margin:0}}.ds-heat i{{flex:1;height:22px}}.ds-heat i:first-child{{border-radius:6px 0 0 6px}}.ds-heat i:last-child{{border-radius:0 6px 6px 0}}
.ds-ty{{list-style:none;margin:0 0 20px;padding:12px 14px;border-radius:10px;background:{C['deep']};color:{C['text']}}}
.ds-ty li{{display:grid;grid-template-columns:110px 1fr auto;align-items:baseline;gap:10px;padding:5px 0;border-bottom:1px solid {C['line']}}}
.ds-ty li:last-child{{border:0}}.ds-sz{{font:11px "IBM Plex Mono",monospace;color:{C['text2']}}}.ds-ty small{{color:{C['text2']};font-size:11px}}
.ds-cp{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px;border-radius:10px;background:{C['deep']}}}
.ds-cp>div{{display:flex;flex-direction:column;align-items:flex-start;gap:6px}}.ds-cp small{{color:{C['text2']};font-size:11px}}
.rs-btn{{font:700 13px var(--sans);padding:8px 14px;border:0;border-radius:10px;background:{C['cyan']};color:{C['deep']};cursor:pointer}}
.rs-ok{{font-size:12px;color:{C['green']};background:none;border:0;padding:8px 0}}
.rs-tab{{display:inline-block;font-size:12px;padding:5px 11px;border-radius:999px;color:{C['text2']};border:1px solid {C['line']};margin-right:4px}}
.rs-tab.on{{background:{C['cyan']};color:{C['deep']};border-color:{C['cyan']};font-weight:700}}
.rs-chip{{font-size:10px;color:{C['purple']};border:1px solid {C['purple']};padding:2px 8px;border-radius:999px}}
.rs-search{{font-size:12px;color:{C['text2']};background:{C['surface']};padding:8px 12px;border-radius:10px;min-width:150px}}
.rs-heat{{display:block;width:150px;height:8px;border-radius:4px;background:{C['line']}}}.rs-heat i{{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,{HEAT[2]},{HEAT[7]})}}
.ux-spec{{background:{C['deep']};border-radius:12px;padding:10px}}
.pt{{display:grid;grid-template-columns:300px 1fr;gap:30px;align-items:start}}
.pt-ph{{position:relative;height:540px;border-radius:30px;border:8px solid #222;background:{C['deep']};color:{C['text']};overflow:hidden;font-family:var(--sans)}}
.pt-s{{position:absolute;inset:0;padding:30px 16px 16px;display:none;flex-direction:column;gap:10px}}.pt-s.on{{display:flex;animation:ptIn .3s ease}}
@keyframes ptIn{{from{{opacity:0;transform:translateY(8px)}}}}
.pt-ic{{font-size:42px;text-align:center;margin:10px 0 0}}.pt-h{{font-weight:700;font-size:16px;margin:0;display:flex;justify-content:space-between;align-items:center}}
.pt-k{{background:{C['card']};border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center;font-size:13px}}
.pt-next{{margin-top:auto;padding:12px;border-radius:12px;border:0;background:{C['cyan']};color:{C['deep']};font-weight:700;cursor:pointer}}
.pt-next:disabled{{background:{C['surface']};color:{C['text2']};cursor:not-allowed}}
.pt-tabs{{margin:0}}
.pt-row{{display:flex;gap:10px;align-items:center;width:100%;padding:11px 12px;border-radius:14px;border:0;background:{C['card']};color:{C['text']};text-align:left;cursor:pointer;font:600 13px var(--sans)}}
.pt-row b{{width:24px;height:24px;border-radius:50%;background:{C['surface']};color:{C['cyan']};display:grid;place-items:center;font-size:11px;flex:none}}
.pt-row span{{flex:1;display:flex;flex-direction:column;gap:6px}}.pt-row i{{height:6px;border-radius:3px;background:linear-gradient(90deg,{HEAT[2]},{HEAT[7]})}}
.pt-s[data-s="detail"],.pt-s[data-s="confirm"]{{background:rgba(0,0,0,.55);justify-content:flex-end}}
.pt-modal{{background:{C['card']};border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px}}
.pt-c{{margin:auto 0}}
.pt-x{{width:28px;height:28px;border-radius:50%;border:0;background:{C['surface']};color:{C['text']};font-size:16px;cursor:pointer}}
.pt-hm{{display:flex;gap:2px;margin:0}}.pt-hm i{{flex:1;height:34px;border-radius:2px}}
.pt-del{{background:none;border:1px solid {C['pink']};color:{C['pink']};border-radius:10px;padding:8px;font:600 12.5px var(--sans);cursor:pointer}}
.pt-n{{margin:0;font-size:13px;color:{C['text2']};line-height:1.6}}.pt-bt{{display:flex;justify-content:flex-end;gap:10px;margin:0}}
.pt-cn{{background:none;border:0;color:{C['cyan']};font-weight:700;cursor:pointer;padding:8px}}.pt-dl{{background:{C['pink']};border:0;color:#fff;border-radius:10px;padding:8px 16px;font-weight:700;cursor:pointer}}
.pt-toast{{position:absolute;left:50%;bottom:18px;transform:translate(-50%,20px);opacity:0;margin:0;padding:9px 16px;border-radius:999px;background:{C['text']};color:{C['deep']};font-size:12.5px;font-weight:700;transition:.25s;white-space:nowrap}}
.pt-toast.on{{opacity:1;transform:translate(-50%,0)}}
.pt-note ol{{margin:0;padding-left:20px;font-size:14px;line-height:1.75;color:var(--ink-2)}}.pt-sm{{font-size:12.5px;color:var(--muted);margin-top:14px}}
@media (max-width:820px){{.ux-wfs,.ux-mk{{grid-template-columns:repeat(2,minmax(0,1fr))}}.ds,.pt{{grid-template-columns:1fr}}.pt-ph{{width:100%;max-width:300px;margin:0 auto;box-sizing:border-box}}
  .ux-p{{padding:14px}}.ux-flow-w{{overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}}.ux-flow-w .ux-svg{{min-width:720px}}.ux-flow-h{{display:block!important}}.ds-ty li{{grid-template-columns:90px 1fr}}.ds-ty small{{display:none}}}}
"""


def section(img_up=""):
    shots = [("img/ui/rs-01.jpg", "一週總覽", "Weekly overview"), ("img/ui/rs-02.jpg", "每日報告", "Daily report"),
             ("img/ui/rs-03.jpg", "排行", "Ranking"), ("img/ui/rs-05.jpg", "聯絡人", "Contacts")]
    mk = "".join(f'<figure><img src="{img_up}{p}" alt="RelateStats {a}" loading="lazy"><figcaption>{z(a, b)}</figcaption></figure>' for p, a, b in shots)
    tabs = [("flow", "User flow", "使用者流程", "使用者從安裝到分享，會走哪幾條路；哪裡要分岔、哪裡會卡住。<b>先畫這張，才知道要做幾個畫面。</b>",
             "Every path from install to share, where it branches and where people get stuck. <b>This comes first: it tells me how many screens to make.</b>",
             f'<div class="ux-flow-w">{flow_svg()}</div><p class="ux-flow-h"><span class="zh">← 圖比較寬，左右滑看完整流程 →</span><span class="en">← Swipe to see the whole flow →</span></p>'),
            ("wf", "Wireframe", "線框稿", "只排位置不上色：每個畫面放什麼、按鈕在哪、主要按鈕（CTA）只有一個。",
             "Layout only, no colour: what goes on each screen, where the buttons sit, and one primary CTA per screen.", f'<div class="ux-wfs">{wireframes()}</div>'),
            ("mk", "Mockup", "視覺設計稿", "套上暗底霓虹的品牌色和字體後的完成畫面，也是上架 Google Play 的商店截圖。",
             "Final screens with the dark neon palette and type. These are also the Google Play store screenshots.", f'<div class="ux-mk">{mk}</div>'),
            ("pt", "Prototype", "可以點的原型", "把流程做成可以點的樣子，拿給朋友試，看他們會不會卡在授權那一步。",
             "The flow made clickable, to hand to friends and see if they stall at the permission step.", prototype()),
            ("ds", "Design system", "設計系統", "顏色、字級、元件統一定義一次，七個分頁都用同一套，改一個地方全部跟著變。",
             "Colours, type and components defined once and shared by all seven screens.", design_system()),
            ("sp", "Spec", "設計標註", "交給工程時要標清楚的間距、圓角、尺寸。這張是排行頁的聯絡人卡片，數字跟程式碼裡的 dp 一致。",
             "Spacing, radius and sizes annotated for build. This is the contact card; the numbers match the dp values in the code.", spec_svg())]
    btns = "".join(f'<button type="button" role="tab" id="uxT-{k}" aria-controls="uxP-{k}" aria-selected="{"true" if i == 0 else "false"}"><i>0{i + 1}</i>{en} · <span class="zh">{zh}</span></button>'
                   for i, (k, en, zh, *_r) in enumerate(tabs))
    pans = "".join(f'<div class="ux-p" role="tabpanel" id="uxP-{k}" aria-labelledby="uxT-{k}"{"" if i == 0 else " hidden"}>'
                   f'<p class="ux-what">{z(wz, we)}</p>{body}</div>'
                   for i, (k, en, zh, wz, we, body) in enumerate(tabs))
    return f'''
<section class="blk dz-s" id="ux"><div class="bh"><h2>{z("一支 app 從流程圖到交付：RelateStats 的設計產出物", "One app, flow chart to hand-off: the RelateStats design kit")}</h2>
  <p class="bn">{z("做一支 app 會產出的六樣東西，照我實際做的順序排。", "Six design deliverables in the order I actually made them. Switch with the tabs.")}</p></div>
  <div class="ux"><div class="ux-tabs" role="tablist">{btns}</div>{pans}</div>
</section>
<style>{CSS}</style>
<script>(function(){{
  var t=[].slice.call(document.querySelectorAll('#ux [role="tab"]'));
  t.forEach(function(b,i){{
    b.addEventListener("click",function(){{ t.forEach(function(x){{ var on=x===b; x.setAttribute("aria-selected",on); document.getElementById(x.getAttribute("aria-controls")).hidden=!on; }}); }});
    b.addEventListener("keydown",function(e){{ var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0; if(!d) return; var n=t[(i+d+t.length)%t.length]; n.focus(); n.click(); }});
  }});
}})();</script>'''
