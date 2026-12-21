"""設計頁：一支 app 從需求到交付的整套設計產出物（以 RelateStats 為例）。

2026-12-17 她說設計頁看不出會 UI/UX、Figma 那些，要「完整 app 開發會用到的圖」：
User flow、Wireframe、Mockup、Prototype、Design system、Spec。

同一天第二輪：「設計標註不夠好看」「都要拿真的主視覺去用」「流程圖手機版要好看能看」。
→ 舊版用的是早期的霓虹暗色，跟現在上架的 app 對不起來，整個重做：
  · 顏色、字級、間距全部照 RelateStats 現在的程式碼（MainActivity.kt 的 AppColors、CHART_PALETTES 霧灰藍、T、D）
  · 記號照 res/drawable/ic_launcher_foreground.xml（深藍底三個圓，最大的是 #3B82F6）
  · 主視覺用 Play 商店主題圖片（img/ui/rs-feature.jpg）
  · 流程、畫面名稱、按鈕文案照現在的 app：分享卡片已經拿掉了，分享改走「截圖模式」
  · 設計標註的數字照 RankRow（排行列）的 dp／sp
流程圖改成 HTML 卡片，手機上從上往下讀，不用左右滑。
"""

# ── RelateStats 的真實色票（霧灰藍配色、淺色模式） ─────────────
N = dict(bg="#F4F6F8", surface="#FFFFFF", alt="#F7F9FB", bl="#E4E8ED", bs="#CBD5E1",
         t1="#0F172A", t2="#64748B", t3="#94A3B8")
BRAND, ACCENT, MARK, POS = "#3E4A54", "#4A6373", "#3B82F6", "#059669"
CHART = ["#3E4A54", "#6E8695", "#C08A85", "#D3A45E", "#6E8078", "#DEDEDC"]
TAGS = [("伴侶", "Partner", "#F4E3E1", "#9A554F"), ("家人", "Family", "#E3ECF3", "#3C5B6E"),
        ("朋友", "Friend", "#E7EEEA", "#4A6459"), ("工作", "Work", "#F8EEDB", "#8A6418"),
        ("其他", "Other", "#DFE3E7", "#39454F"), ("系統通知", "System", "#EFEFEE", "#7C8287"),
        ("未分類", "Unsorted", "", "#8C939A")]
PALETTES = [("霧灰藍", "Mist blue", ACCENT, CHART),
            ("酒紅暖調", "Wine", "#A8483C", ["#6B322C", "#C0685C", "#CC7C9C", "#B49B6C", "#6E9A97", "#E6DCD6"]),
            ("抹茶灰綠", "Matcha", "#5F7A2E", ["#46463E", "#84847C", "#C79290", "#92B356", "#93A38F", "#DCDCD4"]),
            ("大地棕調", "Earth", "#A85F14", ["#3A2E2C", "#6E5F5A", "#BC8CA8", "#DD8C34", "#7E8E80", "#E0D6CC"]),
            ("山巒暮色", "Dusk", "#3A554E", ["#22332E", "#4A625C", "#E0AE86", "#92A896", "#6E6A5E", "#DCDAD2"])]


def z(a, b):
    return f'<span class="zh">{a}</span><span class="en">{b}</span>'


def mark(size=28):
    """app 記號：深藍圓角方塊＋三個交疊的圓（照 ic_launcher_foreground.xml）"""
    return (f'<svg class="rs-mark" width="{size}" height="{size}" viewBox="18 18 72 72" aria-hidden="true">'
            '<rect x="18" y="18" width="72" height="72" rx="16" fill="#0F172A"/>'
            '<circle cx="30" cy="54" r="9" fill="#F8FAFC" fill-opacity=".55"/>'
            '<circle cx="48" cy="54" r="13" fill="#F8FAFC" fill-opacity=".85"/>'
            '<circle cx="70" cy="54" r="18" fill="#3B82F6"/></svg>')


def tag(i, extra=""):
    zh, en, bg, fg = TAGS[i]
    st = f"color:{fg};background:{bg}" if bg else f"color:{fg};border:1px dashed {fg}"
    return f'<span class="rs-tg"{extra} style="{st}">{z(zh, en)}</span>'


# ── 1. User flow（HTML 卡片，手機從上往下讀） ─────────────────
FLOW = [
    ("安裝、打開", "Install & open",
     "深藍底的啟動畫面，三個圓的記號＋一句「看見你把時間花在誰身上」。點一下就跳過。",
     "A navy splash with the three-circle mark and the tagline. Tap to skip.", []),
    ("引導三頁", "Three-page intro",
     "看見你把時間花在誰身上 → 資料只存在這支手機 → 五個分頁在做什麼。",
     "What it shows → your data stays on this phone → what the five tabs do.",
     [("alt", "跳過", "Skip", "直接進主畫面", "Straight to the main screen"),
      ("alt", "觀看排版範例", "See a preview", "假資料的範例畫面，關掉就消失，不寫進資料庫", "A fake-data preview that's thrown away on close")]),
    ("權限說明視窗", "Permission explainer",
     "通知存取、無障礙服務各一個視窗：先講讀哪些資料、用來算什麼、怎麼開，再讓人決定。",
     "One dialog each for notification access and accessibility: what is read, what it's for, how to turn it on.",
     [("stuck", "最可能卡住的一步", "Most likely drop-off", "要離開 app 到系統設定開兩個開關，所以前面先講清楚、按鈕寫「同意並前往設定」",
       "People have to leave the app and flip two system switches, so the dialog explains first and the button says where it goes"),
      ("dec", "不同意", "Decline", "照樣進主畫面，但顯示空狀態「這段期間沒有社交紀錄」，提醒確認權限", "Still enters, showing the empty state with a nudge to check permissions")]),
    ("背景記錄", "Records in the background",
     "保持背景執行就會開始記錄，資料只存在手機，app 沒有網路權限。",
     "It records while running in the background. Data stays on the phone; the app has no internet permission.", []),
    ("五個分頁", "Five tabs",
     "概況、排行、分析、聯絡人、設定。排行可以依標籤、平台篩選。",
     "Overview, Ranking, Insights, Contacts, Settings. Ranking filters by tag and app.",
     [("alt", "點一個人", "Tap a person", "聯絡人詳細：24 小時活躍、停留時間、設定標籤", "Contact detail: 24-hour activity, time in chat, set a tag"),
      ("alt", "每晚一則", "Every night", "每日報告：今天跟昨天比", "Daily report: today vs yesterday")]),
    ("分享", "Share",
     "設定 → 截圖模式：所有名字換成假的，再截圖分享。真名的畫面不會流出去。",
     "Settings → Screenshot mode swaps every name for a fake one before you share a screenshot.",
     [("dec", "刪除紀錄", "Delete records", "先跳確認視窗；刪了還能在「最近刪除」復原", "A confirm dialog first, and Recently deleted can undo it")]),
]


def flow_html():
    kinds = {"alt": ("分岔", "Branch"), "dec": ("選擇", "Choice"), "stuck": ("卡點", "Drop-off")}
    out = ['<div class="fl-lg">'
           f'<span><i class="fl-d fl-main"></i>{z("主要路徑", "Main path")}</span>'
           f'<span><i class="fl-d fl-alt"></i>{z("分岔", "Branch")}</span>'
           f'<span><i class="fl-d fl-dec"></i>{z("使用者選擇", "Choice")}</span>'
           f'<span><i class="fl-d fl-stuck"></i>{z("可能卡住", "Drop-off risk")}</span></div><div class="fl-wrap"><ol class="fl">']
    for i, (tz, te, dz, de, br) in enumerate(FLOW):
        last = " fl-end" if i == len(FLOW) - 1 else ""
        bs = "".join(f'<li class="fl-b fl-{k}"><em>{z(*kinds[k])}</em><b>{z(az, ae)}</b><span>{z(bz, be)}</span></li>'
                     for k, az, ae, bz, be in br)
        out.append(f'<li class="fl-s{last}"><div class="fl-c"><i class="fl-n">{i + 1}</i><div><b>{z(tz, te)}</b><p>{z(dz, de)}</p></div></div>'
                   + (f'<ul class="fl-bs">{bs}</ul>' if bs else "") + "</li>")
    out.append("</ol></div>")
    return "".join(out)


# ── 2. Wireframe（低擬真，只排位置） ─────────────────────────
def phone(title, note, body, label):
    return (f'<figure class="ux-wf"><svg viewBox="0 0 180 360" role="img" aria-label="{label}">'
            '<rect x="1" y="1" width="178" height="358" rx="22" class="wf-ph"/>'
            f'{body}</svg><figcaption><b>{title}</b><span>{note}</span></figcaption></figure>')


def wireframes():
    b = lambda x, y, w, h, r=3, c="wf-b": f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" class="{c}"/>'
    t = lambda x, y, s, c="wf-x": f'<text x="{x}" y="{y}" class="{c}">{s}</text>'
    top = b(12, 18, 14, 14, 4, "wf-dk") + b(32, 19, 44, 12, 6, "wf-o") + b(120, 21, 48, 8)
    nav = b(1, 326, 178, 33, 0, "wf-nav") + "".join(b(18 + i * 34, 335, 10, 10, 5, "wf-dk" if i == 1 else "wf-c") for i in range(5))
    onboard = (b(140, 20, 26, 8, 4, "wf-c") + '<circle cx="90" cy="112" r="34" class="wf-c"/>' + b(38, 168, 104, 11)
               + b(26, 190, 128, 6, 3, "wf-c") + b(34, 201, 112, 6, 3, "wf-c") + b(46, 212, 88, 6, 3, "wf-c")
               + "".join(f'<circle cx="{78 + i * 12}" cy="252" r="3" class="{"wf-dk" if i == 0 else "wf-c"}"/>' for i in range(3))
               + b(30, 276, 120, 26, 13, "wf-cta") + t(90, 293, "下一步")
               + b(52, 310, 76, 10, 5, "wf-o"))
    seg = b(12, 42, 156, 18, 6, "wf-o") + b(51, 44, 39, 14, 5, "wf-dk")
    rank = (top + seg + b(66, 68, 48, 8) + "".join(b(12 + i * 32, 84, 28, 13, 6, "wf-dk" if i == 2 else "wf-c") for i in range(5))
            + "".join(b(12, 106 + i * 42, 156, 38, 6, "wf-k") + b(18, 120 + i * 42, 5, 9, 1, "wf-dk" if i < 3 else "wf-c")
                      + b(28, 113 + i * 42, 16, 8, 2, "wf-c") + b(48, 113 + i * 42, 40 - i * 4, 8)
                      + b(28, 127 + i * 42, 104, 4, 2, "wf-c") + b(28, 127 + i * 42, 96 - i * 17, 4, 2, "wf-dk")
                      + b(140, 112 + i * 42, 22, 8) + b(146, 124 + i * 42, 16, 5, 2, "wf-c") for i in range(5))
            + nav)
    detail = (top + seg + "".join(b(12, 68 + i * 30, 156, 26, 6, "wf-k") for i in range(3)) + b(1, 1, 178, 358, 22, "wf-dim")
              + b(12, 92, 156, 226, 12, "wf-k") + b(22, 104, 50, 10) + b(76, 104, 18, 9, 2, "wf-c") + b(144, 102, 16, 14, 7, "wf-c")
              + "".join(b(22 + (i % 2) * 70, 124 + (i // 2) * 30, 66, 26, 6, "wf-o") for i in range(4))
              + b(22, 192, 60, 7) + "".join(b(22 + i * 5.6, 232 - (6 + (i * 37) % 28), 4.2, 6 + (i * 37) % 28, 1, "wf-dk" if i in (12, 21) else "wf-c") for i in range(24))
              + b(22, 244, 50, 7) + "".join(b(22 + i * 34, 258, 30, 13, 6, "wf-dk" if i == 2 else "wf-c") for i in range(4))
              + b(52, 290, 76, 18, 9, "wf-cta") + t(90, 302, "關閉"))
    report = (top + b(12, 42, 156, 70, 10, "wf-dk") + b(22, 52, 44, 6, 3, "wf-c") + b(22, 66, 96, 10, 3, "wf-c") + b(22, 84, 50, 16, 3, "wf-c")
              + b(12, 120, 76, 46, 8, "wf-k") + b(92, 120, 76, 46, 8, "wf-k") + b(20, 130, 30, 6) + b(20, 144, 40, 12, 3, "wf-c")
              + b(100, 130, 30, 6) + b(100, 144, 40, 12, 3, "wf-c")
              + b(12, 174, 60, 7) + "".join(b(12 + i * 6.5, 230 - (4 + (i * 53) % 40), 5, 4 + (i * 53) % 40, 1, "wf-c") for i in range(24))
              + b(12, 242, 40, 7) + b(12, 256, 156, 8, 4, "wf-c") + b(12, 256, 92, 8, 4, "wf-dk")
              + "".join(b(12 + i * 38, 272, 34, 13, 6, "wf-o") for i in range(4)) + nav)
    return (phone(z("引導頁", "Intro"), z("一頁只有一個主要按鈕", "One primary button per page"), onboard, "引導頁線框稿")
            + phone(z("排行", "Ranking"), z("篩選放上面，列表佔滿", "Filters on top, list fills the rest"), rank, "排行線框稿")
            + phone(z("聯絡人詳細", "Contact detail"), z("對話框蓋在列表上，關掉回原處", "A dialog over the list"), detail, "聯絡人詳細線框稿")
            + phone(z("每日報告", "Daily report"), z("先給一句結論，再給數字", "The headline first, then numbers"), report, "每日報告線框稿"))


# ── 4. Design system ────────────────────────────────────────
def design_system():
    neu = [("Background", N["bg"], "底", "Page"), ("Surface", N["surface"], "卡片", "Card"), ("SurfaceAlt", N["alt"], "次層", "Inset"),
           ("BorderLight", N["bl"], "分隔線", "Divider"), ("BorderStrong", N["bs"], "外框", "Outline"),
           ("TextPrimary", N["t1"], "主要文字", "Text"), ("TextSecondary", N["t2"], "次要文字", "Secondary"), ("TextTertiary", N["t3"], "註解", "Hint")]
    acc = [("BrandPrimary", BRAND, "按鈕、選中的分頁", "Buttons, selected tab"), ("ActiveBlue", ACCENT, "連結、本週、游標", "Links, this week"),
           ("記號藍", MARK, "app 圖示、啟動畫面", "Icon & splash"), ("Positive", POS, "上升", "Going up")]
    sw = lambda rows: "".join(f'<li><i style="background:{c}"></i><b>{n}</b><code>{c}</code><small>{z(a, b)}</small></li>' for n, c, a, b in rows)
    tags = "".join(tag(i) for i in range(len(TAGS)))
    chart = "".join(f'<i style="background:{c}"></i>' for c in CHART)
    pals = "".join(f'<li><span class="ds-pc">{"".join(f"<i style=background:{c}></i>" for c in cs[:5])}</span><b>{z(a, b)}</b><i class="ds-ac" style="background:{ac}"></i></li>'
                   for a, b, ac, cs in PALETTES)
    ty = [(22, "Kpi", "KPI 主數字", "Headline number", "1581 則", 800), (17, "KpiSm", "次級數字", "Secondary number", "2h 51m", 800),
          (14, "Title", "區塊標題", "Section title", "平台分佈", 700), (13, "Body", "內文、人名", "Body, names", "明哲", 700),
          (11, "Label", "標籤、按鈕", "Labels", "接收訊息", 600), (9, "Micro", "小標籤", "Tiny tags", "朋友 · 24s", 700)]
    tys = "".join(f'<li><code>{s}sp</code><span style="font-size:{s * 1.2:.0f}px;font-weight:{w}">{ex}</span><small>T.{n} · {z(a, b)}</small></li>'
                  for s, n, a, b, ex, w in ty)
    sp = [("Gutter", 12, "頁面左右內距", "Page side padding"), ("Gap", 8, "區塊間距", "Between blocks"),
          ("CardPad", 12, "卡片內距", "Card padding"), ("Radius", 12, "圓角", "Corner radius"), ("RowH", 40, "表格列高", "Table row")]
    sps = "".join(f'<li><i style="width:{v * 2.4:.0f}px"></i><code>{v}dp</code><small>D.{n} · {z(a, b)}</small></li>' for n, v, a, b in sp)
    comp = (f'<div class="ds-cp">'
            f'<div><span class="rs-seg"><span>{z("單日", "Day")}</span><span class="on">{z("單週", "Week")}</span><span>{z("區間", "Range")}</span><span>{z("全部", "All")}</span></span><small>{z("時間切換", "Period switch")}</small></div>'
            f'<div><span class="rs-kpi"><small><i style="background:{CHART[0]}"></i>{z("接收訊息", "Received")}</small><b>1581 <em>{z("則", "msgs")}</em></b><small>{z("來自 86 位對象", "from 86 people")}</small></span><small>{z("數字卡", "KPI card")}</small></div>'
            f'<div><button type="button" class="rs-btn">{z("同意並前往設定", "Agree and open settings")}</button><small>{z("主要按鈕：一個畫面一顆", "Primary button, one per screen")}</small></div>'
            f'<div><span class="rs-pill">{mark(16)}<span>{z("每日報告", "Daily report")}</span></span><small>{z("頂端列入口", "Top-bar entry")}</small></div>'
            '</div>')
    return (f'<div class="ds"><div>'
            f'<p class="ux-h4">{z("中性色：不跟著配色變，是骨架", "Neutrals: the skeleton, never themed")}</p><ul class="ds-sw">{sw(neu)}</ul>'
            f'<p class="ux-h4">{z("強調色", "Accents")}</p><ul class="ds-sw">{sw(acc)}</ul>'
            f'<p class="ux-h4">{z("標籤：底色和字色分開定，小色塊才分得出來", "Tags: background and text set separately so small chips stay distinct")}</p><p class="ds-tags">{tags}</p>'
            f'<p class="ux-h4">{z("圖表 6 色", "Chart colours")}</p><p class="ds-chart">{chart}</p>'
            f'<p class="ux-h4">{z("使用者可以換的 5 套配色", "Five palettes users can switch")}</p><ul class="ds-pal">{pals}</ul>'
            f'</div><div>'
            f'<p class="ux-h4">{z("字級（object T）", "Type scale (object T)")}</p><ul class="ds-ty">{tys}</ul>'
            f'<p class="ux-h4">{z("間距（object D）", "Spacing (object D)")}</p><ul class="ds-sp">{sps}</ul>'
            f'<p class="ux-h4">{z("元件", "Components")}</p>{comp}</div></div>')


# ── 5. Spec：排行列的設計標註（數字照 RankRow） ───────────────
def spec():
    rows = [(1, "Amy", 2, "73", "24s · 1 通", 1.0), (2, "Leo", 2, "41", "0s", .56), (3, "語彤", 2, "36", "58s", .49)]
    W, X0, Y0, RH = 400, 24, 36, 58
    svg = [f'<svg viewBox="0 0 {W} 250" class="sp-svg" role="img" aria-label="排行列的設計標註">',
           '<defs><marker id="spA" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L4 4L0 7" fill="none" stroke="#E5484D" stroke-width="1.4"/></marker></defs>',
           f'<rect x="{X0}" y="{Y0}" width="{W - 2 * X0}" height="{RH * 3 + 24}" rx="18" fill="#fff" stroke="{N["bl"]}"/>']
    for i, (rk, nm, tg, v, sub, p) in enumerate(rows):
        y = Y0 + 12 + i * RH
        zh, en, bg, fg = TAGS[tg]
        svg.append(f'<text x="{X0 + 30}" y="{y + 30}" text-anchor="middle" font-size="16" font-weight="900" fill="{ACCENT}">{rk}</text>'
                   f'<rect x="{X0 + 46}" y="{y + 12}" width="34" height="18" rx="6" fill="{bg}"/><text x="{X0 + 63}" y="{y + 25}" text-anchor="middle" font-size="11" font-weight="700" fill="{fg}">{zh}</text>'
                   f'<text x="{X0 + 88}" y="{y + 26}" font-size="17" font-weight="700" fill="{N["t1"]}">{nm}</text>'
                   f'<rect x="{X0 + 46}" y="{y + 38}" width="216" height="6" rx="3" fill="{N["bg"]}"/><rect x="{X0 + 46}" y="{y + 38}" width="{216 * p:.0f}" height="6" rx="3" fill="{fg}"/>'
                   f'<text x="{W - X0 - 14}" y="{y + 26}" text-anchor="end" font-size="17" font-weight="900" fill="{N["t1"]}">{v} 則</text>'
                   f'<text x="{W - X0 - 14}" y="{y + 42}" text-anchor="end" font-size="11" fill="{N["t3"]}">{sub}</text>')
        if i < 2:
            svg.append(f'<path d="M{X0 + 12} {y + RH} H{W - X0 - 12}" stroke="{N["bl"]}"/>')
    r = "#E5484D"
    # 標註線（紅）：卡片內距、列上下留白、名次欄、右欄、進度條、標籤
    svg.append(f'<g stroke="{r}" fill="none" stroke-width="1.2">'
               f'<path d="M{X0} 22 H{W - X0}" marker-start="url(#spA)" marker-end="url(#spA)"/>'
               f'<path d="M{X0} {Y0 + 30} H{X0 + 12}" />'
               f'<path d="M{X0 + 16} {Y0 + 12 + RH * 2 + 48} H{X0 + 44}" marker-start="url(#spA)" marker-end="url(#spA)"/>'
               f'<path d="M{W - X0 - 92} {Y0 + 12 + RH * 2 + 54} H{W - X0 - 14}" marker-start="url(#spA)" marker-end="url(#spA)"/>'
               f'<path d="M{X0 + 270} {Y0 + 12 + RH + 37} V{Y0 + 12 + RH + 45}" />'
               f'<rect x="{X0 + 44}" y="{Y0 + 22}" width="38" height="22" rx="7" stroke-dasharray="3 2"/>'
               f'<rect x="{X0 + 44}" y="{Y0 + 12 + RH + 36}" width="220" height="10" rx="4" stroke-dasharray="3 2"/>'
               f'<rect x="{X0 + 86}" y="{Y0 + 12 + RH * 2 + 8}" width="50" height="24" rx="4" stroke-dasharray="3 2"/>'
               '</g>')
    pins = [(W / 2, 14, 1), (X0 + 6, Y0 + 20, 2), (X0 + 30, Y0 + 12 + RH * 2 + 62, 3), (X0 + 63, Y0 + 14, 4),
            (X0 + 150, Y0 + 12 + RH * 2 + 20, 5), (X0 + 276, Y0 + 12 + RH + 42, 6), (W - X0 - 53, Y0 + 12 + RH * 2 + 68, 7)]
    for x, y, n in pins:
        svg.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9" fill="{r}"/><text x="{x:.0f}" y="{y + 4:.0f}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">{n}</text>')
    svg.append("</svg>")
    legend = [("卡片", "Card", "寬度填滿，內距 12dp，圓角 12dp，白底＋1dp 分隔線色外框", "Full width, 12dp padding, 12dp radius, 1dp border"),
              ("每一列", "Row", "上下各 7dp；整列可點，長按另外開選單", "7dp top and bottom; the whole row is tappable, long-press opens a menu"),
              ("名次", "Rank", "最少 18dp 寬（名次會到三位數），11sp Black；前三名用強調色，其他用註解灰", "At least 18dp (ranks reach three digits), 11sp black; top 3 in the accent colour"),
              ("標籤", "Tag", "9sp 粗體，內距 5×1dp，圓角 4dp；底色、字色照標籤配色", "9sp bold, 5×1dp padding, 4dp radius, tag colours"),
              ("名字", "Name", "13sp 粗體，跟標籤隔 5dp；太長就截成「…」，不能把右邊的數字擠掉", "13sp bold, 5dp after the tag; long names truncate so the numbers never get pushed out"),
              ("進度條", "Bar", "高 4dp、圓角 2dp，跟名字隔 4dp；底是 Background，填色跟著標籤走", "4dp high, 2dp radius, 4dp below the name; fill follows the tag"),
              ("右欄", "Value", "最少 58dp 寬、靠右：數字 13sp Black，下面停留時間與通數 9sp 註解灰", "At least 58dp, right-aligned: count 13sp black, time and calls 9sp grey")]
    lg = "".join(f'<li><i>{i + 1}</i><div><b>{z(a, b)}</b><span>{z(c, d)}</span></div></li>' for i, (a, b, c, d) in enumerate(legend))
    return (f'<div class="sp"><div class="sp-cv"><p class="sp-cap">{z("排行頁 · 聯絡人列　放大 1.3 倍", "Ranking · contact row, 1.3× zoom")}</p>{"".join(svg)}</div>'
            f'<ol class="sp-lg">{lg}</ol></div>')


# ── 6. Prototype（可以點的原型，照現在的 app） ────────────────
PT_PEOPLE = [  # 真名風格（截圖模式關）、假名（截圖模式開）、標籤、則數、停留、群組
    ("陳怡君", "Amy", 2, 73, "24s", False), ("林家豪", "Leo", 2, 41, "0s", False), ("媽媽", "家人 A", 1, 38, "6m 12s", False),
    ("張雅婷", "語彤", 2, 36, "58s", False), ("週會小組", "工作群 B", 3, 29, "3m 40s", True), ("羽球揪團", "球友群", 2, 23, "19s", True),
    ("阿哲", "Ryan", 0, 19, "12m 05s", False)]


def prototype():
    rows = "".join(
        f'<button type="button" class="pt-row" data-i="{i}" data-t="{tg}"><b>{i + 1}</b>'
        f'<span><span class="pt-nm"><span class="rs-tg" style="color:{TAGS[tg][3]};background:{TAGS[tg][2]}">{TAGS[tg][0]}</span>'
        f'{"<span class=pt-g>群</span>" if grp else ""}<em data-real="{real}" data-fake="{fake}">{real}</em></span><i><i style="width:{n / 73 * 100:.0f}%;background:{TAGS[tg][3]}"></i></i></span>'
        f'<span class="pt-v"><b>{n} 則</b><small>{dur}</small></span></button>'
        for i, (real, fake, tg, n, dur, grp) in enumerate(PT_PEOPLE))
    chips = "".join(f'<button type="button" class="pt-chip{" on" if k == -1 else ""}" data-f="{k}">{lab}</button>'
                    for k, lab in [(-1, "全部標籤"), (0, "伴侶"), (1, "家人"), (2, "朋友"), (3, "工作")])
    hours = "".join(f'<i style="height:{h}%"></i>' for h in [4, 0, 0, 0, 0, 0, 2, 8, 14, 10, 18, 22, 40, 20, 12, 16, 10, 14, 26, 34, 58, 100, 70, 22])
    tagpick = "".join(f'<button type="button" class="pt-tp" data-tg="{k}" style="color:{TAGS[k][3]};background:{TAGS[k][2]}">{TAGS[k][0]}</button>' for k in range(5))
    nav = lambda act: "".join(f'<button type="button" class="pt-nv{" on" if k == act else ""}" data-go="{k}">{lab}</button>'
                              for k, lab in [("rank0", "概況"), ("rank", "排行"), ("rank1", "分析"), ("rank2", "聯絡人"), ("set", "設定")])
    onb = [("看見你把時間花在誰身上", "把 LINE、Messenger、Instagram 等通訊 App 的互動整理成圖表：跟誰聊最多、在哪個聊天室停留最久、什麼時段在聊。"),
           ("資料只存在這支手機", "需要「通知存取」與「無障礙服務」才能開始記錄。開啟前都會先說明讀取哪些資料、怎麼開。App 沒有網路權限。"),
           ("五個分頁在做什麼", "【概況】聊了多少、什麼時段\n【排行】跟誰互動最多\n【分析】跟上期比\n【聯絡人】合併同一個人\n【設定】權限與配色")]
    onbs = "".join(f'<div class="pt-ob{" on" if i == 0 else ""}" data-p="{i}"><p class="pt-oh">{a}</p><p class="pt-od">{b}</p></div>' for i, (a, b) in enumerate(onb))
    return f'''<div class="pt" id="uxPt">
  <div class="pt-ph"><div class="pt-scr">
    <section class="pt-s pt-splash on" data-s="splash">{mark(84)}<p>看見你把時間花在誰身上</p><span>點一下開始</span></section>
    <section class="pt-s" data-s="onb"><button type="button" class="pt-skip" data-go="perm">跳過</button>
      <div class="pt-obw">{onbs}</div>
      <p class="pt-dots"><i class="on"></i><i></i><i></i></p>
      <button type="button" class="rs-btn pt-wide" data-next>下一步</button>
      <button type="button" class="pt-link" data-toast="範例畫面是假資料，關掉就消失">觀看排版範例</button></section>
    <section class="pt-s pt-dim" data-s="perm"><div class="pt-dlg"><p class="pt-dh">通知存取</p>
      <p class="pt-dk"><b>會讀取</b>LINE、Messenger、Instagram 等通訊 App 的通知：寄件人名稱、App 名稱、時間與訊息文字。</p>
      <p class="pt-dk"><b>用來</b>計算你跟每個人的訊息數、聊天時段與常用詞。訊息只拆成詞並累計次數，不保存原文。</p>
      <p class="pt-bt"><button type="button" class="pt-tx" data-perm="0">不同意</button><button type="button" class="rs-btn" data-perm="1">同意並前往設定</button></p></div></section>
    <section class="pt-s pt-main" data-s="rank">
      <header class="pt-top">{mark(22)}<span class="rs-pill pt-rp"><span>每日報告</span></span><b>RelateStats</b></header>
      <div class="pt-body">
        <p class="rs-seg pt-seg"><span>單日</span><span class="on">單週</span><span>區間</span><span>全部</span></p>
        <p class="pt-wk">本週 9/14 - 9/20</p>
        <p class="pt-chips">{chips}</p>
        <div class="pt-list">{rows}</div>
        <div class="pt-empty"><p class="pt-ei">▦</p><b>這段期間沒有社交紀錄</b><span>換個區間看看，或確認權限是否開啟</span>
          <button type="button" class="rs-btn" data-go="set">去設定開權限</button></div>
      </div>
      <nav class="pt-nav">{nav("rank")}</nav></section>
    <section class="pt-s pt-dim" data-s="detail"><div class="pt-dlg pt-sheet"><p class="pt-dh"><span><em class="pt-dn"></em> <span class="pt-dt"></span></span><button type="button" class="pt-x" data-go="rank" aria-label="關閉">×</button></p>
      <p class="pt-ds"></p><p class="ux-h4 pt-h5">24 小時活躍</p><p class="pt-hr">{hours}</p>
      <p class="ux-h4 pt-h5">設定標籤</p><p class="pt-tps">{tagpick}</p>
      <button type="button" class="rs-btn pt-wide" data-go="rank">關閉</button></div></section>
    <section class="pt-s pt-main" data-s="set">
      <header class="pt-top">{mark(22)}<b class="pt-st">設定</b></header>
      <div class="pt-body">
        <p class="ux-h4 pt-h5">權限</p>
        <div class="pt-card"><p class="pt-sr"><span>通知存取</span><button type="button" class="pt-sw" data-pm aria-label="通知存取"></button></p>
          <p class="pt-sr"><span>無障礙服務</span><button type="button" class="pt-sw" data-pm aria-label="無障礙服務"></button></p></div>
        <p class="ux-h4 pt-h5">偏好</p>
        <div class="pt-card"><p class="pt-sr"><span>截圖模式<small>把所有聯絡人名字換成假名字，方便截圖或錄影分享</small></span><button type="button" class="pt-sw" id="ptShot" aria-label="截圖模式"></button></p></div>
      </div>
      <nav class="pt-nav">{nav("set")}</nav></section>
    <p class="pt-toast" role="status" aria-live="polite"></p>
  </div></div>
  <div class="pt-note"><p class="ux-h4">{z("點點看", "Try it")}</p><ol>
    <li>{z("引導頁可以一頁頁看，也可以按「跳過」。", "Page through the intro, or skip it.")}</li>
    <li>{z("權限視窗按「不同意」：主畫面會是空狀態，按「去設定開權限」補開。", "Decline the permission: you land on the empty state, with a way to Settings.")}</li>
    <li>{z("上面的標籤可以篩選排行；點一個人看詳細、改標籤，回到列表顏色會跟著變。", "Tag chips filter the list. Tap a person to change their tag; the row recolours.")}</li>
    <li>{z("到「設定」打開截圖模式，再回排行：名字全部換成假的，這時才截圖分享。", "Turn on Screenshot mode in Settings: every name becomes fake, ready to share.")}</li></ol>
    <p class="pt-sm">{z("畫面、文案和流程照 app 現在的版本；名字是假的。這是網頁做的示意原型，不是 app 本身。", "Screens, copy and flow follow the current app; names are made up. A web prototype, not the app itself.")}</p>
    <button type="button" class="pt-rs" data-reset>{z("從頭再試一次", "Start over")}</button></div>
</div>'''


PT_JS = r"""(function(){
  var r=document.getElementById("uxPt"); if(!r) return;
  var tst=r.querySelector(".pt-toast"), tm, page=0, perm=null, filt=-1, cur=null, shot=false, splashT;
  var TG=%TAGS%;
  function go(s){ [].forEach.call(r.querySelectorAll(".pt-s"),function(x){ x.classList.toggle("on",x.dataset.s===s); }); if(s==="rank") list(); }
  function toast(t){ tst.textContent=t; tst.classList.add("on"); clearTimeout(tm); tm=setTimeout(function(){ tst.classList.remove("on"); },2200); }
  function list(){
    var any=0;
    [].forEach.call(r.querySelectorAll(".pt-row"),function(b){
      var em=b.querySelector("em"); em.textContent=shot?em.dataset.fake:em.dataset.real;
      var show=perm!==false && (filt<0||+b.dataset.t===filt); b.hidden=!show; if(show) any++;
    });
    r.querySelector(".pt-empty").hidden=any>0;
  }
  function setPage(p){ page=p; [].forEach.call(r.querySelectorAll(".pt-ob"),function(x){ x.classList.toggle("on",+x.dataset.p===p); });
    [].forEach.call(r.querySelectorAll(".pt-dots i"),function(x,i){ x.classList.toggle("on",i===p); });
    r.querySelector("[data-next]").textContent=p===2?"開始使用":"下一步"; }
  function reset(){ page=0; perm=null; filt=-1; cur=null; shot=false; setPage(0);
    [].forEach.call(r.querySelectorAll(".pt-sw"),function(x){ x.classList.remove("on"); });
    [].forEach.call(r.querySelectorAll(".pt-chip"),function(x){ x.classList.toggle("on",x.dataset.f==="-1"); });
    go("splash"); clearTimeout(splashT); splashT=setTimeout(function(){ if(r.querySelector('[data-s="splash"]').classList.contains("on")) go("onb"); },1800); }
  r.addEventListener("click",function(e){
    var sp=e.target.closest('[data-s="splash"]'); if(sp){ go("onb"); return; }
    var b=e.target.closest("button"); if(!b) return;
    if(b.hasAttribute("data-reset")){ reset(); return; }
    if(b.hasAttribute("data-next")){ if(page<2) setPage(page+1); else go("perm"); return; }
    if(b.dataset.toast){ toast(b.dataset.toast); return; }
    if(b.dataset.perm){ perm=b.dataset.perm==="1";
      [].forEach.call(r.querySelectorAll("[data-pm]"),function(x){ x.classList.toggle("on",perm); });
      if(perm) toast("（這裡會跳到系統設定）"); go("rank"); return; }
    if(b.dataset.f){ filt=+b.dataset.f; [].forEach.call(r.querySelectorAll(".pt-chip"),function(x){ x.classList.toggle("on",x===b); }); list(); return; }
    if(b.classList.contains("pt-row")){ cur=b; var em=b.querySelector("em"), t=+b.dataset.t;
      r.querySelector(".pt-dn").textContent=em.textContent; dtag(t);
      r.querySelector(".pt-ds").textContent=b.querySelector(".pt-v b").textContent+"訊息 · 停留 "+b.querySelector(".pt-v small").textContent;
      go("detail"); return; }
    if(b.dataset.tg && cur){ var k=+b.dataset.tg; cur.dataset.t=k; var c=cur.querySelector(".rs-tg"); c.textContent=TG[k][0]; c.style.color=TG[k][2]; c.style.background=TG[k][1];
      cur.querySelector("i i").style.background=TG[k][2]; dtag(k); toast("標籤改成「"+TG[k][0]+"」"); return; }
    if(b.hasAttribute("data-pm")){ b.classList.toggle("on"); var all=r.querySelectorAll("[data-pm].on").length===2; if(all){ perm=true; toast("兩個權限都開了，開始記錄"); } return; }
    if(b.id==="ptShot"){ shot=!shot; b.classList.toggle("on",shot); toast(shot?"名字都換成假的了，可以截圖":"截圖模式已關閉"); return; }
    if(b.dataset.go){ go(b.dataset.go.indexOf("rank")===0?"rank":b.dataset.go); }
  });
  function dtag(k){ var d=r.querySelector(".pt-dt"); d.className="pt-dt rs-tg"; d.textContent=TG[k][0]; d.style.color=TG[k][2]; d.style.background=TG[k][1]; }
  var tab=document.getElementById("uxT-pt"); if(tab) tab.addEventListener("click",reset);
  setPage(0); list();
})();"""


CSS = """
.ux{margin-top:12px}
.rs-hero{display:block;margin:0 0 16px;border-radius:16px;overflow:hidden;background:#0B1020;box-shadow:0 10px 30px rgba(15,23,42,.18)}
.rs-hero img{display:block;width:100%;height:auto}
.ux-tabs{display:flex;gap:6px;margin:0 0 14px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:4px;border-radius:14px;background:#E9EDF1}
.ux-tabs::-webkit-scrollbar{display:none}
.ux-tabs button{flex:1 0 auto;font:600 13px var(--sans);padding:9px 12px;border-radius:10px;border:0;background:transparent;color:#475569;cursor:pointer;white-space:nowrap}
.ux-tabs button[aria-selected="true"]{background:#3E4A54;color:#fff;box-shadow:0 2px 6px rgba(15,23,42,.18)}
.ux-tabs button i{font-style:normal;opacity:.6;margin-right:6px;font:500 11px "IBM Plex Mono",monospace}
.ux-p{border-radius:16px;padding:22px;background:#F4F6F8;color:#0F172A;border:1px solid #E4E8ED}
.ux-p[hidden]{display:none}
.ux-what{margin:0 0 16px;font-size:14.5px;color:#475569;line-height:1.7}
.ux-what b{color:#0F172A}
.ux-p .zh,.ux-p .en{color:inherit}
.ux-h4{font-size:11.5px;letter-spacing:.08em;color:#4A6373;margin:0 0 10px;font-weight:700}
.rs-mark{display:inline-block;flex:none;vertical-align:middle}
.rs-tg{display:inline-block;font:700 11px/1.5 var(--sans);padding:1px 7px;border-radius:5px;white-space:nowrap}
/* flow：2026-12-18 她說原本的圖不夠好看，改成真的流程圖：主線一排深色節點用箭頭連，分岔掛在節點下面 */
.fl-lg{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 18px;font-size:12px;color:#475569}
.fl-lg span{display:inline-flex;align-items:center;gap:7px}
.fl-d{width:14px;height:14px;border-radius:4px;display:inline-block}
.fl-d.fl-main{background:#1E2A3A}.fl-d.fl-alt{background:#fff;border:1.5px dashed #94A3B8}.fl-d.fl-dec{background:#FEF3C7;border:1.5px solid #F59E0B;transform:rotate(45deg) scale(.8);border-radius:2px}.fl-d.fl-stuck{background:#FFE4E6;border:1.5px solid #E11D48}
.fl-wrap{container-type:inline-size}
.fl{list-style:none;margin:0;padding:4px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 24px;align-items:start}
.fl-s:nth-child(3n)::after,.fl-s:nth-child(3n)::before{display:none}
.fl-s{position:relative;display:flex;flex-direction:column;min-width:0}
.fl-c{position:relative;z-index:1;background:#1E2A3A;color:#fff;border-radius:14px;padding:14px 14px 16px;min-height:178px;box-shadow:0 8px 18px rgba(15,23,42,.14)}
.fl-s:first-child .fl-c{border-radius:14px 14px 14px 30px}
.fl-end .fl-c{background:#2563EB;border-radius:14px 30px 14px 14px}
.fl-n{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#fff;color:#1E2A3A;font:800 12px/1 var(--sans);font-style:normal}
.fl-end .fl-n{color:#2563EB}
.fl-c b{display:block;font-size:15px;line-height:1.35;margin:10px 0 6px;color:#fff}
.fl-c p{margin:0;font-size:12.5px;line-height:1.65;color:#C3CEDC}
.fl-end .fl-c p{color:#DBE6FF}
.fl-s:not(.fl-end)::after{content:"";position:absolute;z-index:2;top:88px;right:-19px;width:13px;height:2.5px;background:#1E2A3A;border-radius:2px}
.fl-s:not(.fl-end)::before{content:"";position:absolute;z-index:2;top:83.5px;right:-24px;border:6px solid transparent;border-left:8px solid #1E2A3A;border-right:0}
.fl-bs{list-style:none;margin:22px 0 0;padding:0;position:relative;display:flex;flex-direction:column;gap:10px}
.fl-bs::before{content:"";position:absolute;left:50%;top:-22px;height:22px;border-left:2px dashed #94A3B8}
.fl-b{position:relative;border-radius:11px;padding:10px 11px 11px;font-size:12px;line-height:1.6;color:#475569;background:#fff;border:1.5px dashed #CBD5E1}
.fl-b em{display:inline-flex;align-items:center;gap:4px;font:800 10.5px/1 var(--sans);font-style:normal;letter-spacing:.04em;padding:4px 7px;border-radius:999px;margin-bottom:7px;background:#EEF2F6;color:#334155}
.fl-b b{display:block;color:#0F172A;font-size:13px;margin-bottom:2px}
.fl-b.fl-alt em::before{content:"↳"}
.fl-b.fl-dec{background:#FFFBEB;border:1.5px solid #FCD34D}.fl-b.fl-dec em{background:#FEF3C7;color:#92400E}.fl-b.fl-dec em::before{content:"◆";font-size:9px}
.fl-b.fl-stuck{background:#FFF1F2;border:1.5px solid #FDA4AF;box-shadow:0 0 0 4px rgba(225,29,72,.06)}.fl-b.fl-stuck em{background:#E11D48;color:#fff}.fl-b.fl-stuck em::before{content:"!";font-size:11px}
@container (min-width:1060px){.fl{grid-template-columns:repeat(6,minmax(0,1fr));gap:0 24px}.fl-s:nth-child(3n):not(.fl-end)::after,.fl-s:nth-child(3n):not(.fl-end)::before{display:block}}
@container (max-width:599px){
  .fl{display:block}
  .fl-s{padding:0 0 30px}
  .fl-c{min-height:0;padding:13px 14px 14px}
  .fl-c b{margin:8px 0 4px}
  .fl-s:not(.fl-end)::after{display:block;top:auto;bottom:9px;right:auto;left:calc(50% - 1px);width:2.5px;height:16px}
  .fl-s:not(.fl-end)::before{display:block;top:auto;bottom:2px;right:auto;left:calc(50% - 6px);border:6px solid transparent;border-top:8px solid #1E2A3A;border-bottom:0}
  .fl-bs{margin:14px 0 0 22px}
  .fl-bs::before{left:-12px;top:-14px;height:calc(100% + 6px)}
  .fl-b::after{content:"";position:absolute;left:-13px;top:18px;width:11px;border-top:2px dashed #94A3B8}
}
/* wireframe */
.ux-wfs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.ux-wf{margin:0}.ux-wf svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 14px rgba(15,23,42,.08))}
.ux-wf figcaption{text-align:center;margin-top:10px;line-height:1.45}.ux-wf figcaption b{display:block;font-size:13.5px;color:#0F172A}.ux-wf figcaption span{font-size:12px;color:#64748B}
.wf-ph{fill:#fff;stroke:#CBD5E1;stroke-width:1.5}.wf-b{fill:#CBD5E1}.wf-c{fill:#E4E8ED}.wf-k{fill:#fff;stroke:#E4E8ED}.wf-o{fill:#F7F9FB;stroke:#E4E8ED}
.wf-dk{fill:#64748B}.wf-cta{fill:#3E4A54}.wf-nav{fill:#F7F9FB;stroke:#E4E8ED}.wf-dim{fill:#0F172A;opacity:.28}.wf-x{font:700 8px var(--sans);fill:#fff;text-anchor:middle}
/* mockup */
.ux-mk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.ux-mk img{width:100%;border-radius:14px;border:1px solid #E4E8ED;display:block;box-shadow:0 8px 20px rgba(15,23,42,.08)}
.ux-mk figure{margin:0}.ux-mk figcaption{font-size:12.5px;color:#64748B;margin-top:8px;text-align:center}
/* design system */
.ds{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.ds>div{background:#fff;border:1px solid #E4E8ED;border-radius:14px;padding:16px}
.ds-sw{list-style:none;margin:0 0 18px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px}
.ds-sw li{display:grid;grid-template-columns:30px 1fr;column-gap:10px;align-items:center;font-size:12.5px;min-width:0}
.ds-sw i{grid-row:1/span 3;width:30px;height:30px;border-radius:8px;border:1px solid rgba(15,23,42,.1)}
.ds-sw b{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ds-sw code{font-size:11px;color:#64748B}.ds-sw small{color:#94A3B8;font-size:11px}
.ds-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px}
.ds-chart{display:flex;margin:0 0 18px}.ds-chart i{flex:1;height:22px}.ds-chart i:first-child{border-radius:6px 0 0 6px}.ds-chart i:last-child{border-radius:0 6px 6px 0}
.ds-pal{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.ds-pal li{display:flex;align-items:center;gap:10px;font-size:12.5px}.ds-pal b{flex:1;font-weight:600}
.ds-pc{display:flex;border-radius:6px;overflow:hidden;width:110px;flex:none}.ds-pc i{flex:1;height:16px}
.ds-ac{width:16px;height:16px;border-radius:50%;flex:none}
.ds-ty{list-style:none;margin:0 0 18px;padding:0}
.ds-ty li{display:grid;grid-template-columns:44px 1fr;align-items:baseline;gap:2px 12px;padding:7px 0;border-bottom:1px solid #E4E8ED}
.ds-ty li:last-child{border:0}.ds-ty code{font:11px "IBM Plex Mono",monospace;color:#64748B;grid-row:1/span 2}.ds-ty small{color:#94A3B8;font-size:11px}
.ds-sp{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:6px}
.ds-sp li{display:grid;grid-template-columns:100px 44px 1fr;align-items:center;gap:10px;font-size:12px}
.ds-sp i{height:12px;border-radius:3px;background:repeating-linear-gradient(45deg,#C08A85 0 3px,#F4E3E1 3px 6px)}.ds-sp code{font:11px "IBM Plex Mono",monospace}.ds-sp small{color:#64748B}
.ds-cp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.ds-cp>div{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}.ds-cp>div>small{color:#94A3B8;font-size:11px}
.rs-btn{font:700 13px var(--sans);padding:9px 14px;border:0;border-radius:10px;background:#3E4A54;color:#fff;cursor:pointer}
.rs-seg{display:inline-flex;background:#fff;border:1px solid #E4E8ED;border-radius:10px;padding:2px;margin:0}
.rs-seg span{font-size:11.5px;padding:5px 9px;border-radius:8px;color:#64748B}.rs-seg span.on{background:#3E4A54;color:#fff;font-weight:700}
.rs-kpi{display:flex;flex-direction:column;gap:2px;background:#fff;border:1px solid #E4E8ED;border-radius:12px;padding:10px 12px;min-width:130px}
.rs-kpi small{font-size:11px;color:#64748B;display:flex;align-items:center;gap:5px}.rs-kpi small i{width:6px;height:6px;border-radius:50%}
.rs-kpi b{font-size:22px;font-weight:800;color:#0F172A;line-height:1.2}.rs-kpi b em{font-style:normal;font-size:12px;font-weight:600;color:#64748B}
.rs-pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#0F172A;border:1px solid #E4E8ED;background:#fff;border-radius:999px;padding:4px 10px 4px 5px}
/* spec */
.sp{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;align-items:start}
.sp-cv{background:#fff;border:1px solid #E4E8ED;border-radius:14px;padding:14px;background-image:linear-gradient(#EEF1F4 1px,transparent 1px),linear-gradient(90deg,#EEF1F4 1px,transparent 1px);background-size:12px 12px}
.sp-cap{margin:0 0 6px;font:600 11px "IBM Plex Mono",monospace;color:#64748B}
.sp-svg{display:block;width:100%;height:auto;font-family:var(--sans)}
.sp-lg{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.sp-lg li{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:start;font-size:13px;line-height:1.55}
.sp-lg li>i{width:20px;height:20px;border-radius:50%;background:#E5484D;color:#fff;font:700 11px/20px var(--sans);text-align:center;font-style:normal;margin-top:1px}
.sp-lg b{display:block;color:#0F172A}.sp-lg span{color:#64748B}
/* prototype */
.pt{display:grid;grid-template-columns:300px 1fr;gap:30px;align-items:start}
.pt-ph{border-radius:38px;padding:10px;background:#0F172A;box-shadow:0 20px 40px rgba(15,23,42,.25)}
.pt-scr{position:relative;height:560px;border-radius:30px;background:#F4F6F8;color:#0F172A;overflow:hidden;font-family:var(--sans)}
.pt-s{position:absolute;inset:0;display:none;flex-direction:column}.pt-s.on{display:flex;animation:ptIn .28s ease}
@keyframes ptIn{from{opacity:0;transform:translateY(6px)}}
.pt-splash{background:#0F172A;color:#fff;align-items:center;justify-content:center;gap:16px;cursor:pointer}
.pt-splash p{margin:0;font-size:12.5px;letter-spacing:.12em;opacity:.65}.pt-splash span{position:absolute;bottom:28px;font-size:11px;opacity:.4}
.pt-s[data-s="onb"]{background:#fff;padding:22px 22px 18px;align-items:center}
.pt-skip{align-self:flex-end;border:0;background:none;color:#64748B;font:700 13px var(--sans);cursor:pointer;padding:4px}
.pt-obw{flex:1;display:flex;align-items:center;width:100%}
.pt-ob{display:none;text-align:center}.pt-ob.on{display:block;animation:ptIn .28s ease}
.pt-oh{font-size:21px;font-weight:800;margin:0 0 14px;line-height:1.35}.pt-od{font-size:13.5px;line-height:1.75;color:#64748B;margin:0;white-space:pre-line}
.pt-dots{display:flex;gap:6px;margin:0 0 14px}.pt-dots i{width:6px;height:6px;border-radius:3px;background:#CBD5E1;transition:.2s}.pt-dots i.on{width:18px;background:#3E4A54}
.pt-wide{width:100%;padding:12px;border-radius:12px}
.pt-link{border:0;background:none;color:#4A6373;font:700 12.5px var(--sans);margin-top:8px;cursor:pointer;padding:6px}
.pt-dim{background:rgba(15,23,42,.42);justify-content:center;padding:16px}
.pt-dlg{background:#fff;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 30px rgba(15,23,42,.2)}
.pt-dh{margin:0;font-size:17px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:8px}
.pt-dk{margin:0;font-size:12.5px;line-height:1.65;color:#475569;background:#F7F9FB;border-radius:10px;padding:9px 11px}.pt-dk b{display:block;color:#0F172A;font-size:12px}
.pt-bt{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin:4px 0 0}
.pt-tx{border:0;background:none;color:#64748B;font:700 13px var(--sans);padding:9px 10px;cursor:pointer}
.pt-main{background:#F4F6F8}
.pt-top{display:flex;align-items:center;gap:8px;padding:14px 12px 10px;background:#fff;border-bottom:1px solid #E4E8ED}
.pt-top b{margin-left:auto;font-size:15px;font-weight:800;letter-spacing:-.02em}.pt-top .pt-st{margin-left:0}
.pt-rp{padding:3px 9px;font-size:11px}
.pt-body{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px;scrollbar-width:none}.pt-body::-webkit-scrollbar{display:none}
.pt-seg{display:flex}.pt-seg span{flex:1;text-align:center}
.pt-wk{margin:0;text-align:center;font-size:12px;font-weight:700;color:#334155}
.pt-chips{display:flex;gap:5px;margin:0;overflow-x:auto;scrollbar-width:none}
.pt-chip{flex:none;font:600 11.5px var(--sans);padding:5px 10px;border-radius:999px;border:1px solid #E4E8ED;background:#fff;color:#475569;cursor:pointer}
.pt-chip.on{background:#4A6459;border-color:#4A6459;color:#fff}
.pt-list{background:#fff;border:1px solid #E4E8ED;border-radius:12px;padding:2px 10px}
.pt-row{display:flex;align-items:center;gap:6px;width:100%;padding:8px 0;border:0;border-bottom:1px solid #EEF1F4;background:none;text-align:left;cursor:pointer;font-family:var(--sans);color:#0F172A}
.pt-row:last-child{border:0}.pt-row[hidden]{display:none}
.pt-row>b{width:18px;text-align:center;font-size:11px;font-weight:900;color:#94A3B8;flex:none}.pt-row:nth-child(-n+3)>b{color:#4A6373}
.pt-row>span:first-of-type{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.pt-nm{display:flex;align-items:center;gap:4px;min-width:0}.pt-nm .rs-tg{font-size:9.5px;padding:0 5px;border-radius:4px}
.pt-nm em{font-style:normal;font-weight:700;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pt-g{font-size:9.5px;font-weight:700;color:#B45309;background:#FEF3C7;border-radius:3px;padding:0 3px}
.pt-row i{display:block;height:4px;border-radius:2px;background:#F4F6F8}.pt-row i i{height:100%}
.pt-v{display:flex;flex-direction:column;align-items:flex-end;min-width:58px}.pt-v b{font-size:13px;font-weight:900}.pt-v small{font-size:9.5px;color:#94A3B8}
.pt-empty{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;padding:30px 10px}.pt-empty[hidden]{display:none}
.pt-ei{font-size:34px;color:#CBD5E1;margin:0}.pt-empty b{font-size:14px}.pt-empty span{font-size:11.5px;color:#64748B;margin-bottom:12px}
.pt-nav{display:flex;background:#fff;border-top:1px solid #E4E8ED;padding:6px 4px 10px}
.pt-nv{flex:1;border:0;background:none;font:600 10.5px var(--sans);color:#94A3B8;padding:6px 0;border-radius:999px;cursor:pointer}
.pt-nv.on{color:#3E4A54;background:#E8EDF0}
.pt-sheet{margin-top:auto}
.pt-x{width:28px;height:28px;border-radius:50%;border:0;background:#F4F6F8;color:#334155;font-size:16px;cursor:pointer;flex:none}
.pt-dn{font-style:normal}.pt-dt{font-size:10px;vertical-align:middle}
.pt-ds{margin:0;font-size:12px;color:#64748B}.pt-h5{margin:4px 0 0;font-size:10.5px}
.pt-hr{display:flex;align-items:flex-end;gap:2px;height:54px;margin:0;border-bottom:1px solid #E4E8ED}.pt-hr i{flex:1;background:#6E8695;border-radius:2px 2px 0 0;min-height:1px}
.pt-tps{display:flex;flex-wrap:wrap;gap:6px;margin:0}
.pt-tp{border:0;font:700 11.5px var(--sans);padding:5px 11px;border-radius:999px;cursor:pointer}
.pt-card{background:#fff;border:1px solid #E4E8ED;border-radius:12px;padding:2px 12px}
.pt-sr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0;padding:11px 0;font-size:13px;font-weight:600;border-bottom:1px solid #EEF1F4}.pt-sr:last-child{border:0}
.pt-sr small{display:block;font-size:10.5px;font-weight:400;color:#64748B;margin-top:2px;line-height:1.45}
.pt-sw{flex:none;width:38px;height:22px;border-radius:11px;border:0;background:#CBD5E1;position:relative;cursor:pointer;transition:.2s}
.pt-sw::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.2s}
.pt-sw.on{background:#3E4A54}.pt-sw.on::after{left:19px}
.pt-toast{position:absolute;left:50%;bottom:64px;transform:translate(-50%,16px);opacity:0;margin:0;padding:9px 14px;border-radius:12px;background:#0F172A;color:#fff;font-size:12px;font-weight:600;transition:.25s;width:max-content;max-width:86%;text-align:center;pointer-events:none}
.pt-toast.on{opacity:1;transform:translate(-50%,0)}
.pt-note{background:#fff;border:1px solid #E4E8ED;border-radius:14px;padding:16px 18px}
.pt-note ol{margin:0;padding-left:20px;font-size:14px;line-height:1.8;color:#334155}.pt-sm{font-size:12.5px;color:#64748B;margin:14px 0 10px}
.pt-rs{font:700 12.5px var(--sans);border:1px solid #CBD5E1;background:#fff;color:#334155;border-radius:999px;padding:7px 14px;cursor:pointer}
@media (max-width:820px){
  .ux-p{padding:14px;border-radius:14px}
  .ux-tabs{margin-left:-2px;margin-right:-2px}
  .ux-wfs,.ux-mk{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
  .ds,.pt,.sp{grid-template-columns:1fr}
  .ds>div{padding:14px}
  .ds-sw{grid-template-columns:1fr 1fr;gap:10px}
  .ds-sp li{grid-template-columns:70px 40px 1fr}
  .pt-ph{width:100%;max-width:310px;margin:0 auto;box-sizing:border-box}
}
:root[data-theme="dark"] .ux-tabs{background:#1E2633}
:root[data-theme="dark"] .ux-tabs button{color:#A9B4C6}
"""


OPEN = "wf"  # 預設打開線框稿（她 2026-12-18）


def section(img_up=""):
    shots = [("img/ui/rs-01.jpg", "一週總覽", "Weekly overview"), ("img/ui/rs-02.jpg", "每日報告", "Daily report"),
             ("img/ui/rs-03.jpg", "排行", "Ranking"), ("img/ui/rs-05.jpg", "聯絡人", "Contacts")]
    mk = "".join(f'<figure><img src="{img_up}{p}" alt="RelateStats {a}" loading="lazy"><figcaption>{z(a, b)}</figcaption></figure>' for p, a, b in shots)
    tabs = [("flow", "使用者流程", "User flow", "從安裝到分享會走哪幾條路，哪裡分岔、哪裡可能卡住。<b>先畫這張，才知道要做幾個畫面。</b>",
             "Every path from install to share, where it branches and where people might drop off. <b>This comes first: it tells me how many screens to make.</b>", flow_html()),
            ("wf", "線框稿", "Wireframe", "只排位置不上色：每個畫面放什麼、主要按鈕在哪。",
             "Layout only: what goes on each screen and where the main button sits.", f'<div class="ux-wfs">{wireframes()}</div>'),
            ("mk", "視覺設計稿", "Mockup", "上色、套字級後的完成畫面，也是 Google Play 上的商店截圖（截圖模式拍的，名字是假的）。",
             "Finished screens. These are also the Google Play screenshots, taken in Screenshot mode with fake names.", f'<div class="ux-mk">{mk}</div>'),
            ("pt", "可以點的原型", "Prototype", "把流程做成可以點的樣子，拿給朋友試，看他們會不會卡在權限那一步。",
             "The flow made clickable, to hand to friends and see if they stall at the permission step.", prototype()),
            ("ds", "設計系統", "Design system", "顏色、字級、間距、元件定義一次，五個分頁共用；使用者換配色時，只有圖表和標籤跟著換。",
             "Colours, type, spacing and components defined once for all five tabs. Switching palettes only changes charts and tags.", design_system()),
            ("sp", "設計標註", "Spec", "交給工程的標註：排行頁的聯絡人列。數字跟程式碼裡的 dp、sp 一樣。",
             "Hand-off notes for the ranking row. The numbers match the dp and sp in the code.", spec())]
    btns = "".join(f'<button type="button" role="tab" id="uxT-{k}" aria-controls="uxP-{k}" aria-selected="{"true" if k == OPEN else "false"}"><i>0{i + 1}</i>{z(zh, en)}</button>'
                   for i, (k, zh, en, *_r) in enumerate(tabs))
    pans = "".join(f'<div class="ux-p" role="tabpanel" id="uxP-{k}" aria-labelledby="uxT-{k}"{"" if k == OPEN else " hidden"}>'
                   f'<p class="ux-what">{z(wz, we)}</p>{body}</div>'
                   for i, (k, zh, en, wz, we, body) in enumerate(tabs))
    tabs_js = ("(function(){var t=[].slice.call(document.querySelectorAll('#ux [role=\"tab\"]'));"
               "t.forEach(function(b,i){b.addEventListener('click',function(){t.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);"
               "document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});"
               "b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var n=t[(i+d+t.length)%t.length];n.focus();n.click();});});})();")
    tg_js = "[" + ",".join(f'["{a}","{bg or "transparent"}","{fg}"]' for a, _e, bg, fg in TAGS) + "]"
    return (f'\n<section class="blk dz-s" id="ux"><div class="bh"><h2>{z("一支 app 從流程圖到交付：RelateStats 的設計產出物", "One app, flow chart to hand-off: the RelateStats design kit")}</h2>'
            f'<p class="bn">{z("做一支 app 會產出的六樣東西，照我實際做的順序排。顏色、字級、文案都照上架的版本。", "Six design deliverables in the order I made them, using the shipped app's colours, type and copy.")}</p></div>'
            f'<div class="ux"><figure class="rs-hero"><img src="{img_up}img/ui/rs-feature.jpg" alt="RelateStats：看見你把時間花在誰身上（Google Play 主題圖片）" width="1024" height="500" loading="lazy"></figure>'
            f'<div class="ux-tabs" role="tablist">{btns}</div>{pans}</div>\n</section>\n'
            f'<style>{CSS}</style>\n<script>{tabs_js}</script>\n<script>{PT_JS.replace("%TAGS%", tg_js)}</script>')
