"""案例頁的說明圖。用 HTML＋CSS 排，不是 SVG：

* 手機上自己換成直排，不用左右滑
* 數字用襯線粗體當主角，線條細、只用一個重點色（金），其餘是墨色與灰階
* 長度有意義的地方照實際比例畫；照不了比例的就不畫長度
* 英文版沿用 fig_en.to_en 的字串替換，所以新字串要補進 FIG_EN
"""


def _arrow():
    return '<i class="fx-ar" aria-hidden="true"></i>'


def figure_funnel():
    rows = [("3,303", "全部資料", "四個資料庫合併", 3303, ""),
            ("364", "Tier 1", "投種子輪、開得出 100 萬美元", 364, "留下 11%"),
            ("300", "第一波聯繫", "依分數排序", 300, "留下 82%"),
            ("10+", "進入追蹤", "記下階段和成交機率", 10, "")]
    li = ""
    for i, (n, name, note, v, keep) in enumerate(rows):
        on = i == len(rows) - 1
        w = max(v / 3303 * 100, 0.6)
        li += (f'<li{" class=\"on\"" if on else ""}><span class="fx-num">{n}</span>'
               f'<div class="fx-body"><b>{name}</b><small>{note}</small>'
               f'<span class="fx-track"><span style="width:{w:.2f}%"></span></span></div>'
               f'<em>{keep}</em></li>')
    return (f'<div class="fx fx-fun" role="img" aria-label="投資人名單從 3,303 筆篩到第一波 300 位，再到 10 位以上進入追蹤">'
            f'<p class="fx-t">3,303 筆，一路篩到先找誰</p><ol>{li}</ol>'
            f'<p class="fx-foot">被拒絕也記下理由和卡在哪個階段，下一輪才知道先補哪一塊</p></div>')


def figure_timeline():
    months = "".join(f'<span>{i}</span>' for i in range(1, 5))
    return f"""<div class="fx fx-tl" role="img" aria-label="送審卡了四個月，接手後一個月核准">
<div class="fx-tl-g">
  <div class="fx-tl-a"><b>修改四個月，沒有通過</b><small>退件 → 改 → 再送 → 再退。沒有人去問到底是哪一條不過</small></div>
  <div class="fx-tl-b"><b>一個月內核准</b></div>
  <div class="fx-tl-bar1">{months}</div>
  <div class="fx-tl-bar2"><span>5</span></div>
  <div class="fx-tl-m"><span>接手</span></div>
</div>
<p class="fx-foot">同一份文件、同一批規格。改的是比較表的排法，讓審查委員一眼對得上規範與型錄</p>
<p class="fx-unit">數字＝第幾個月</p>
</div>"""


def figure_tiers():
    rows = [("C-level", "三分鐘看完結論"), ("投資經理", "標準化財務指標"), ("技術盡職調查", "模型細節與附錄")]
    li = "".join(f'<li style="--d:{i}"{" class=\"on\"" if i == 0 else ""}><span class="fx-ix">0{i + 1}</span>'
                 f'<div><b>{n}</b><small>{t}</small></div></li>' for i, (n, t) in enumerate(rows))
    return (f'<div class="fx fx-tier" role="img" aria-label="一份白皮書分三層，給三種讀者看">'
            f'<p class="fx-t">一份白皮書，分三層寫</p><div class="fx-2"><ol>{li}</ol>'
            f'<p class="fx-side">改一次，三種讀者同時更新；不用維護三個版本，也不會互相矛盾</p></div></div>')


def figure_cash():
    seg = [("已發包", "卡住 → 找採購"), ("已計價", "卡住 → 找我們自己"), ("已收款", "卡住 → 找業主")]
    li = "".join(f'<li{" class=\"on\"" if i == 2 else ""}><span class="fx-chev"><span class="fx-ix">0{i + 1}</span>{n}</span>'
                 f'<small>{w}</small></li>' for i, (n, w) in enumerate(seg))
    return (f'<div class="fx fx-cash" role="img" aria-label="金流拆成已發包、已計價、已收款三段">'
            f'<p class="fx-t">同一筆錢，三個狀態</p><ol>{li}</ol>'
            f'<p class="fx-foot">分開記之後，每一筆延遲都有歸屬；20+ 個專案共用一組專案編號，內部期限固定壓在契約里程碑前一週</p></div>')


def figure_risk():
    sq = "".join('<i></i>' for _ in range(21))
    bars = "".join(f'<i style="width:{140 - (k % 4) * 22}px"></i>' for k in range(12))
    return f"""<div class="fx fx-risk" role="img" aria-label="二十多件案子的節點分成我方可控與他方決定，他方決定的收斂成十幾個風險點">
<div class="fx-3">
  <div class="fx-col"><p class="fx-k">20+ 件案子</p><small>每件 5–20 家下包，加上公家審查單位</small><div class="fx-sq">{sq}</div></div>
  {_arrow()}
  <div class="fx-col fx-split">
    <div><p class="fx-k">我方可控</p><small>自己排進度：設計、採購、施工、驗收</small></div>
    <div class="on"><p class="fx-k">他方決定</p><small>送審核准、業主決標、廠商交期</small><small>排不動，只能盯</small></div>
  </div>
  {_arrow()}
  <div class="fx-col"><p class="fx-k fx-on">十幾個風險點</p><div class="fx-bars">{bars}</div>
    <small>二十件案子的「他方決定」加起來就這些，要盯的就是這幾個</small></div>
</div></div>"""


def figure_score():
    items = ["配電盤", "管線與配線", "弱電整合", "測試與試車", "輔料", "介面施工", "保固與教育訓練"]
    have = [[1, 1, 1], [1, 1, 1], [1, 0, 1], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]]
    head = "".join(f"<th>{v}</th>" for v in ["廠商 A", "廠商 B", "廠商 C"])
    body = ""
    for label, row in zip(items, have):
        body += f"<tr><th>{label}</th>" + "".join(
            '<td><i class="fx-y" aria-label="有報"></i></td>' if h else '<td><i class="fx-n">沒報</i></td>'
            for h in row) + "</tr>"
    return (f'<div class="fx fx-score" role="img" aria-label="同一套工項對照三家廠商有沒有報價，空缺標成沒報">'
            f'<p class="fx-t">同一套工項，逐欄對照誰有報</p>'
            f'<p class="fx-s">拆完才看得出來，價差大部分來自範圍認定，不是單價</p>'
            f'<table><thead><tr><th></th>{head}</tr></thead><tbody>{body}</tbody></table>'
            f'<p class="fx-foot">最低價那家常常是漏得最多那家，所以評分要先把範圍補齊再比</p></div>')


def figure_flow():
    bids = [196, 150, 232, 118, 174, 204, 136]
    bars = "".join(f'<i style="margin-left:{(k % 3) * 8}%;width:{w / 260 * 76:.1f}%"></i>' for k, w in enumerate(bids))
    return f"""<div class="fx fx-flow" role="img" aria-label="二十多份長短不一、互相重疊的報價，收斂成一份範圍清楚的契約">
<div class="fx-3">
  <div class="fx-col"><p class="fx-k">20+ 份報價</p><small>長度＝各自認定的範圍。彼此重疊，也彼此漏接</small><div class="fx-bids">{bars}</div></div>
  {_arrow()}
  <div class="fx-col fx-mid"><p class="fx-k">成本 × 範圍</p><small>每個工項逐一對照：誰有報、含不含</small><small>輔料與測試、介面由誰負責</small></div>
  {_arrow()}
  <div class="fx-col"><p class="fx-k fx-on">1 份執行契約</p><div class="fx-one"><i></i></div><small>範圍不重疊、責任有歸屬</small></div>
</div></div>"""


def figure_sheet():
    """跨專案出入帳總表的結構：照真的活頁簿排，金額全部遮掉（公司資料）。"""
    tabs = [("大總表", 0), ("機電", 0), ("軟體", 0), ("停車場", 0), ("自辦案", 0),
            ("金流明細", 1), ("專案清單", 1), ("下包合約", 1), ("客戶廠商", 1)]
    tb = "".join(f'<span class="{"in" if k else "au"}">{n}</span>' for n, k in tabs)
    cols = ["合約總額", "已收", "收款進度", "下包未付", "毛利率"]
    rows = ["機電", "軟體", "停車場", "自辦案", "全公司"]
    m = lambda w: f'<i class="fx-mask" style="width:{w}%"></i>'
    ws = [[78, 52, 34, 70, 28], [56, 44, 40, 22, 30], [38, 38, 46, 34, 24], [22, 20, 20, 30, 20], [86, 60, 34, 74, 28]]
    body = "".join(f'<tr{" class=\"tot\"" if r == "全公司" else ""}><th>{r}</th>' + "".join(f"<td>{m(w)}</td>" for w in ws[i]) + "</tr>"
                   for i, r in enumerate(rows))
    return (f'<div class="fx fx-sheet" role="img" aria-label="跨專案出入帳總表的分頁與大總表，金額已遮住">'
            f'<p class="fx-t">一本活頁簿，四張表輸入，其餘自動算</p>'
            f'<div class="fx-tabs">{tb}</div>'
            f'<p class="fx-lg"><span class="in">要填的表</span><span class="au">自動算的表</span></p>'
            f'<div class="fx-tw"><table><thead><tr><th></th>' + "".join(f"<th>{c}</th>" for c in cols) + f'</tr></thead><tbody>{body}</tbody></table></div>'
            f'<p class="fx-foot">大總表的樣子。金額、比例、客戶和廠商名稱是公司資料，這裡全部遮掉；真正的表裡每一格都連回金流明細，改一筆，總表跟著變</p></div>')


FIGURES = {"flow": figure_flow, "timeline": figure_timeline, "tiers": figure_tiers, "cash": figure_cash,
           "risk": figure_risk, "score": figure_score, "funnel": figure_funnel, "sheet": figure_sheet}

FX_CSS = """
.fx-tabs{display:flex;flex-wrap:wrap;gap:0;margin:12px 0 6px;border-bottom:1px solid var(--line)}
.fx-tabs span,.fx-lg span{font-size:12.5px;padding:6px 11px;border:1px solid var(--line);border-bottom:0;margin:0 -1px -1px 0;color:var(--muted);background:transparent}
.fx-tabs span.in{color:var(--ink);font-weight:700;box-shadow:inset 0 2px 0 var(--gold)}
.fx-lg{display:flex;gap:14px;margin:0 0 12px!important}.fx-lg span{border:0;padding:0 0 0 16px;position:relative}
.fx-lg span::before{content:"";position:absolute;left:0;top:50%;width:10px;height:3px;margin-top:-1px;background:var(--line)}
.fx-lg span.in::before{background:var(--gold)}
.fx-tw{overflow-x:auto}.fx-sheet table{width:100%;border-collapse:collapse;font-size:13px;min-width:460px}
.fx-sheet th,.fx-sheet td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}
.fx-sheet thead th{font-size:12px;color:var(--muted);font-weight:500}
.fx-sheet tr.tot th,.fx-sheet tr.tot td{border-top:1.5px solid var(--ink);font-weight:700}
.fx-mask{display:block;height:10px;border-radius:2px;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink) 28%,transparent) 0 4px,color-mix(in srgb,var(--ink) 14%,transparent) 4px 8px)}
.fx-sheet tr.tot .fx-mask{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--gold) 70%,transparent) 0 4px,color-mix(in srgb,var(--gold) 35%,transparent) 4px 8px)}

.fx{container-type:inline-size;color:var(--ink);font-size:14px;line-height:1.6}
.fx p{margin:0}
.fx small{display:block;font-size:12.5px;color:var(--muted);line-height:1.6}
.fx b{font-weight:700}
.fx p.fx-t,.fx .fx-t{font-family:var(--serif);font-weight:900;font-size:19px;line-height:1.35;margin:0 0 4px!important}
.fx p.fx-s,.fx .fx-s{font-size:13px;color:var(--muted);margin:0 0 6px!important}
.fx p.fx-foot,.fx .fx-foot{font-size:12.5px;color:var(--muted);margin:18px 0 0!important;padding-top:12px;border-top:1px solid var(--line)}
.fx p.fx-k,.fx .fx-k{font-family:var(--serif);font-weight:900;font-size:17px;line-height:1.3;margin:0 0 4px!important}
.fx-on,.fx .on .fx-k{color:var(--gold-d)}
.fx-ix{font-family:var(--serif);font-weight:900;font-size:12px;color:var(--muted);letter-spacing:.04em}
.fx-ar{flex:0 0 28px;align-self:center;height:1px;background:var(--ink);position:relative;margin:0 6px}
.fx-ar::after{content:"";position:absolute;right:-1px;top:-4px;border:4.5px solid transparent;border-left:7px solid var(--ink);border-right:0}
.fx-3{display:flex;align-items:stretch}
.fx-col{flex:1 1 0;min-width:0}
@container (max-width:560px){
  .fx-3{flex-direction:column}
  .fx-ar{flex:0 0 22px;width:1px;height:22px;margin:10px 0 10px 12px;align-self:flex-start}
  .fx-ar::after{right:auto;left:-4px;top:auto;bottom:-1px;border:4.5px solid transparent;border-top:7px solid var(--ink);border-bottom:0}
}
/* 漏斗 */
.fx-fun ol{list-style:none;margin:14px 0 0;padding:0}
.fx-fun li{display:grid;grid-template-columns:5.2em 1fr 5.5em;gap:0 18px;align-items:start;padding:14px 0;border-top:1px solid var(--line)}
.fx-fun li:first-child{border-top:0}
.fx-num{font-family:var(--serif);font-weight:900;font-size:30px;line-height:1;text-align:right;font-variant-numeric:tabular-nums}
.fx-fun li.on .fx-num,.fx-fun li.on b{color:var(--gold-d)}
.fx-fun em{text-align:right;font-style:normal;font-size:12px;color:var(--muted);white-space:nowrap;padding-top:4px}
.fx-track{display:block;height:6px;background:var(--line);margin-top:9px;border-radius:3px;overflow:hidden}
.fx-track span{display:block;height:100%;min-width:3px;background:var(--ink);border-radius:3px}
.fx-fun li.on .fx-track span{background:var(--gold)}
@container (max-width:460px){.fx-fun li{grid-template-columns:4.4em 1fr;gap:0 12px}.fx-num{font-size:22px}.fx-fun em{grid-column:2;padding:4px 0 0}}
/* 時間軸 */
.fx-tl-g{display:grid;grid-template-columns:4fr 1fr;column-gap:3px;position:relative;padding-top:4px}
.fx-tl-a{grid-column:1;padding-right:18px}.fx-tl-b{grid-column:2;color:var(--gold-d);align-self:end;padding-left:12px}
.fx-tl-bar1,.fx-tl-bar2{display:grid;height:34px;margin-top:12px}
.fx-tl-bar1{grid-column:1;grid-template-columns:repeat(4,1fr);gap:3px}
.fx-tl-bar2{grid-column:2}
.fx-tl-bar1 span,.fx-tl-bar2 span{display:flex;align-items:center;padding-left:8px;font:900 12px var(--serif);color:var(--muted)}
.fx-tl-bar1 span{background:repeating-linear-gradient(135deg,var(--line) 0 6px,transparent 6px 10px);border:1px solid var(--rule)}
.fx-tl-bar2 span{background:var(--gold);color:#15140f}
.fx-tl-m{position:absolute;left:80%;top:0;bottom:-8px;border-left:1.5px dashed var(--ink);transform:translateX(-1.5px)}
.fx-tl-m span{position:absolute;bottom:-20px;left:0;transform:translateX(-50%);font-size:12px;font-weight:700;background:var(--card);padding:0 4px;white-space:nowrap}
.fx p.fx-unit,.fx .fx-unit{font-size:11.5px;color:var(--muted);margin-top:6px!important}
.fx-tl .fx-foot{margin-top:30px!important}
@container (max-width:460px){.fx-tl-b{padding-left:6px;font-size:12.5px}.fx-tl-a{padding-right:8px}}
/* 三層 */
.fx-2{display:grid;grid-template-columns:1.5fr 1fr;gap:28px;align-items:center;margin-top:12px}
.fx-tier ol{list-style:none;margin:0;padding:0}
.fx-tier li{display:flex;gap:14px;align-items:baseline;margin-left:calc(var(--d) * 28px);padding:12px 0 12px 14px;border-left:3px solid var(--rule)}
.fx-tier li+li{margin-top:6px}
.fx-tier li.on{border-left-color:var(--gold)}
.fx-tier li b{font-family:var(--serif);font-weight:900;font-size:17px}
.fx-tier li.on b{color:var(--gold-d)}
.fx p.fx-side,.fx .fx-side{font-size:13px;color:var(--ink-2);padding-left:16px;border-left:1px solid var(--line)}
@container (max-width:560px){.fx-2{grid-template-columns:1fr;gap:16px}.fx-tier li{margin-left:calc(var(--d) * 16px)}}
/* 三段金流 */
.fx-cash ol{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:0}
.fx-chev{display:flex;align-items:center;gap:10px;height:46px;padding:0 18px 0 28px;margin-right:-10px;background:var(--line);
  clip-path:polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%,16px 50%);font-family:var(--serif);font-weight:900;font-size:16px}
.fx-cash li:first-child .fx-chev{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%);padding-left:16px}
.fx-cash li.on .fx-chev{background:var(--gold);color:#15140f}.fx-cash li.on .fx-ix{color:#5c4a1c}
.fx-cash li small{padding:10px 14px 0 16px}
.fx-cash li.on small{color:var(--gold-d);font-weight:600}
@container (max-width:520px){.fx-cash ol{grid-template-columns:1fr;gap:8px}.fx-chev,.fx-cash li:first-child .fx-chev{clip-path:none;margin:0;padding-left:16px;height:40px}
  .fx-cash li{display:grid;grid-template-columns:1fr 1fr;align-items:center}.fx-cash li small{padding:0 0 0 12px}}
/* 風險 */
.fx-sq{display:grid;grid-template-columns:repeat(7,14px);gap:5px;margin-top:14px}
.fx-sq i{width:14px;height:14px;background:var(--rule);border-radius:2px}
.fx-split{display:flex;flex-direction:column;gap:10px}
.fx-split>div{padding:12px 14px;border:1px solid var(--rule);border-radius:3px}
.fx-split>div.on{border-color:var(--gold);background:color-mix(in srgb,var(--gold) 12%,transparent)}
.fx-bars{display:flex;flex-direction:column;gap:4px;margin:12px 0}
.fx-bars i{height:4px;background:var(--gold);border-radius:2px;max-width:140px}
/* 對照表 */
.fx-score table{border-collapse:collapse;width:100%;margin-top:14px;font-size:13.5px}
.fx-score th,.fx-score td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:center;font-weight:500}
.fx-score thead th{font-size:12px;color:var(--muted);font-weight:700;letter-spacing:.04em}
.fx-score tbody th{text-align:left;font-weight:600}
.fx-y{display:inline-block;width:38px;height:10px;border-radius:5px;background:var(--ink);opacity:.82;vertical-align:middle}
.fx-n{display:inline-block;font-style:normal;font-size:11.5px;font-weight:700;color:var(--gold-d);border:1px dashed var(--gold);border-radius:999px;padding:1px 10px}
@container (max-width:460px){.fx-score th,.fx-score td{padding:7px 4px}.fx-y{width:22px}}
/* 報價收斂 */
.fx-bids{display:flex;flex-direction:column;gap:5px;margin-top:14px}
.fx-bids i{display:block;height:6px;background:var(--rule);border-radius:3px;opacity:.95}
.fx-mid{padding:0 4px}
.fx-one{margin:12px 0 8px}.fx-one i{display:block;height:12px;background:var(--gold);border-radius:3px}
.fc-fig .fx{font-size:12px}
"""
