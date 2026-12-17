"""私人網站：把做過的每一件事都列出來。

資料來源是傅聖嵐自己維護的「作品總表.xlsx」（9私/履歷/）。
有填「作品集id」的列，標題、成果和連結從 celine.fu/data/profile.json 帶過來，
所以同一件事只要在作品集寫一次。只有「公開＝是」的列會上網站；
「你的註記」欄永遠不會輸出。

產出獨立網站資料夾 9私/celine-archive/（index.html＋用到的圖片），整個資料夾上傳到 Cloudflare Pages。
連回作品集的連結都換成完整網址；加 noindex。作品集公開頁沒有連結過來，
只有首頁照片的隱藏入口（連點照片、輸入暗號）會解出這個網址。

    python build_archive.py
"""
import json
import sys
from datetime import datetime
from pathlib import Path

from openpyxl import load_workbook

import build_profile as bp

XLSX = Path("C:/Users/user/Desktop/工作/9私/履歷/作品總表.xlsx")
THREADS = Path("C:/Users/user/Desktop/工作/9私/履歷/threads.json")  # Threads 流量資料只放本機
PRIV_IMG = Path("C:/Users/user/Desktop/工作/9私/履歷/archive-img")
SITE2 = Path("C:/Users/user/Desktop/工作/9私/celine-archive")
OUT = SITE2 / "index.html"
MAIN = "https://afortunadofu-bot.github.io/celine.fu/"
PERIOD_ORDER = ["工作", "自己做的", "大學", "高中"]
PERIOD_EN = {"工作": "Work", "自己做的": "Things I built", "大學": "University", "高中": "High school"}
# 篩選分類：總表的「類別」很細，網頁上併成四組，卡片上的小標籤仍顯示原本的類別
GROUPS = {"工作": ["工作"],
          "作品": ["做出來的東西", "設計與攝影", "寫作與編輯", "計畫申請"],
          "獲獎與學業": ["獲獎與競賽", "學業"],
          "社團與志工": ["活動與社團", "志工與服務"]}
GROUP_OF = {k: g for g, ks in GROUPS.items() for k in ks}
KINDS = ["工作", "做出來的東西", "獲獎與競賽", "活動與社團", "志工與服務", "寫作與編輯", "設計與攝影", "學業", "計畫申請"]
Z = lambda s: {"zh": s, "en": s}


def rows():
    ws = load_workbook(XLSX, data_only=True)["總表"]
    it = ws.iter_rows(values_only=True)
    head = [str(h).split("（")[0] for h in next(it)]
    out = []
    for r in it:
        x = {h: ("" if v is None else str(v).strip()) for h, v in zip(head, r)}
        if x.get("id") and x.get("公開") == "是":
            out.append(x)
    return out


def when(x):
    a, b = x["開始"], x["結束"]
    if a and b and a != b:
        return f"{a} — {b}"
    return a or b


EN = json.loads((Path("C:/Users/user/Desktop/工作/9私/履歷") / "archive_en.json").read_text(encoding="utf-8"))
_LOGO = {"justxtar.svg": "job-justxtar job-sourcing job-public job-cash job-staffing",
         "airquant.png": "job-airquant job-aq-doc job-aq-crm", "cryptodam.png": "job-ctdam job-ctdam-2 job-ctdam-3",
         "nthu.png": "edu-nthu edu-programs aw-xingjian aw-startup club-pop club-newmedia club-econ club-glass club-lanyang act-toefl act-garage act-camp act-play act-gradsong",
         "esun.png": "comp-esun", "scimonth.png": "aw-atcc", "hccg.svg": "comp-hack proj-eldjobs",
         "meichu.png": "act-meichu act-meichu-sp club-meichu act-meichu-run", "windtop.png": "vol-fengshen",
         "illinois.png": "act-illinois", "birthday.png": "mk-birthday mk-ml", "twdeals.png": "mk-twdeals mk-rag",
         "googleplay.png": "mk-apps", "costline.png": "mk-costline", "smalldata.svg": "mk-brand"}
LOGO_OF = {i: f for f, ids in _LOGO.items() for i in ids.split()}
_G = {  # 沒有 logo 的就用類別的線條小圖
    "工作": '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16"/>',
    "做出來的東西": '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/>',
    "獲獎與競賽": '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
    "活動與社團": '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14 19a4 4 0 0 1 7-2.6"/>',
    "志工與服務": '<path d="M12 19s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 1.8C19 14.7 12 19 12 19z"/>',
    "寫作與編輯": '<path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"/>',
    "設計與攝影": '<rect x="3.5" y="7" width="17" height="12" rx="2"/><circle cx="12" cy="13" r="3.2"/><path d="M9 7l1.2-2h3.6L15 7"/>',
    "學業": '<path d="M2.5 9.5L12 5l9.5 4.5L12 14zM6.5 11.5v4c3 2.4 8 2.4 11 0v-4"/>',
    "計畫申請": '<path d="M7 3.5h7l4 4V20H7zM14 3.5V8h4M9.5 12h6M9.5 15.5h6"/>'}


def icon(x):
    if x["id"] == "mk-site":
        return '<span class="ar-ic"><img src="../img/icon.svg" alt=""></span>'
    f = LOGO_OF.get(x["id"])
    if f:
        return f'<span class="ar-ic"><img src="../img/logo/{"sm/" + f if f.endswith(".png") else f}" alt=""></span>'
    g = _G.get(x["類別"], _G["做出來的東西"])
    return f'<span class="ar-ic ar-gl"><svg viewBox="0 0 24 24" aria-hidden="true">{g}</svg></span>'


def zen(zh, en):
    zh, en = bp.esc(zh), bp.esc(en or zh)
    return zh if zh == en else f'<span class="zh">{zh}</span><span class="en">{en}</span>'


def card(x, works, featured_ids):
    w = works.get(x["作品集id"]) if x["作品集id"] else None
    name = x["名稱"] or (bp.t(w.get("name") or w["title"], "zh") if w else x["id"])
    sub = bp.t(w["title"], "zh") if w and w.get("name") is None and x["名稱"] != bp.t(w["title"], "zh") else ""
    if w and w.get("name"):
        sub = bp.t(w["title"], "zh")
    if x["名稱"]:
        sub = ""  # 表上已經寫了清楚的名稱，就不再重複作品集的標題
    did = x["做了什麼"] or (bp.t(w["s"], "zh") + " " + bp.t(w["a"], "zh") if w and w.get("s") else "")
    res = x["成果"] or (bp.t(w["result"], "zh") if w else "")
    period = when(x) or (bp.when(w, ORGS) if w else "")
    links = []
    if w:
        href = f'../case/{w["id"]}.html' if w["id"] in featured_ids else f'../index.html#r-{w["id"]}'
        links.append(f'<a href="{href}">作品集裡的完整介紹 →</a>')
    srcs = []
    for line in (x["連結"] or "").splitlines():
        line = line.strip()
        if not line:
            continue
        label, _, h = line.rpartition("|") if "|" in line else ("", "", line)
        ext = h.startswith("http")
        if not ext:
            h = "../" + h
        label = label or ("打開" if ext else "看作品")
        lab = zen(label, EN["_links"].get(label))
        a_ = f'<a href="{bp.esc(h)}"' + (' target="_blank" rel="noopener"' if ext else "") + f'>{lab}{" ↗" if ext else " →"}</a>'
        # 自己的作品（打開、看作品）放在主連結列；其他網路上的報導、官網放「參考資料」
        (links if (not ext or label.startswith("打開") or "Google Play" in label) else srcs).append(a_)
    img = ""
    if x["圖片"]:
        img = (f'<div class="shots ar-img"><figure><img src="../img/{bp.esc(x["圖片"])}" alt="{bp.esc(name)}" loading="lazy">'
               f'<figcaption>{zen(name, EN.get(x["id"], {}).get("n"))}</figcaption></figure></div>')
    e = EN.get(x["id"], {})
    name_en = e.get("n") or (bp.t(w.get("name") or w["title"], "en") if w else name)
    did_en = e.get("d") or (bp.t(w["s"], "en") + " " + bp.t(w["a"], "en") if (w and w.get("s") and not x["做了什麼"]) else "")
    res_en = e.get("r") or (bp.t(w["result"], "en") if (w and not x["成果"]) else "")
    sub_en = bp.t(w["title"], "en") if (w and sub) else ""
    kind_en = EN["_kinds"].get(x["類別"], x["類別"])
    role_en = EN["_roles"].get(x["角色"], x["角色"])
    tr = lambda a: (a.replace(">作品集裡的完整介紹 →<", '><span class="zh">作品集裡的完整介紹</span><span class="en">Full write-up</span> →<')
                     if False else
                     a.replace(">作品集裡的完整介紹 →<", '><span class="zh">作品集裡的完整介紹</span><span class="en">Full write-up</span> →<')
                      .replace(">看作品 →<", '><span class="zh">看作品</span><span class="en">See the work</span> →<'))
    links = [tr(a) for a in links]
    return (f'<li class="ar-i" data-k="{bp.esc(GROUP_OF.get(x["類別"], "作品"))}">'
            f'<p class="ar-w">{bp.esc(period)}</p><div class="ar-b"><div class="ar-hd">{icon(x)}<div>'
            f'<p class="ar-k">{zen(x["類別"], kind_en)}' + (f'<span>·</span>{zen(x["角色"], role_en)}' if x["角色"] else "") + "</p>"
            f'<h3>{zen(name, name_en)}</h3></div></div>' + (f'<p class="ar-sub">{zen(sub, sub_en)}</p>' if sub else "")
            + (f'<p>{zen(did, did_en)}</p>' if did else "") + (f'<p class="ar-r">{zen(res, res_en)}</p>' if res else "")
            + (f'<p class="ar-l">{"　".join(links)}</p>' if links else "")
            + (f'<p class="ar-src"><span><span class="zh">參考資料</span><span class="en">Sources</span></span>{"".join(srcs)}</p>' if srcs else "") + f"</div>{img}</li>")


CSS = """
.ar-hd{display:flex;gap:14px;align-items:flex-start}
.ar-ic{flex:0 0 44px;width:44px;height:44px;border-radius:10px;border:1px solid var(--line);background:#fff;display:grid;place-items:center;overflow:hidden;margin-top:2px}
.ar-ic img{width:34px;height:34px;object-fit:contain}
.ar-gl{background:var(--card,#fff);color:var(--gold-d)}.ar-gl svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ar-intro{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border-top:2px solid var(--ink);margin:40px 0 8px}
.ar-intro div{padding:16px 18px 14px 0;border-bottom:1px solid var(--line)}
.ar-intro b{display:block;font-family:var(--serif);font-weight:900;font-size:34px;line-height:1}
.ar-intro span{font-size:13.5px;color:var(--ink-2)}
@media (max-width:640px){.ar-intro{grid-template-columns:1fr 1fr}}
.ar-cert{display:grid;grid-template-columns:auto 1fr;gap:8px 22px;align-items:baseline;margin:14px 0 0;padding:4px 0 14px;font-size:14.5px;border-bottom:1px solid var(--line)}.ar-cert>b{grid-column:1;grid-row:1 / span 9;font-size:12px;letter-spacing:.12em;color:var(--gold-d)}.ar-cc{grid-column:2}@media (max-width:520px){.ar-cert{grid-template-columns:1fr}.ar-cert>b{grid-row:auto}.ar-cc{grid-column:1}}.cx-in{padding-left:24px!important;padding-right:24px!important}.ar-cc small{color:var(--muted);font-size:12px}
.ar-sub{margin:10px 0 0;font-size:14px;color:rgba(244,239,228,.6)}
.cx-l a{color:inherit}
.ar-how{margin:26px 0 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1100px}
.ar-how div{border-top:1px solid #3a372f;padding-top:12px}
.ar-how dt{font-size:12px;letter-spacing:.14em;color:var(--gold);margin:0 0 6px}
.ar-how dd{margin:0;font-size:14px;line-height:1.8;color:rgba(244,239,228,.78)}
.ar-how a{color:#f4efe4}
@media (max-width:980px){.ar-how{grid-template-columns:1fr 1fr}}@media (max-width:600px){.ar-how{grid-template-columns:1fr}}
.ar-th{margin-top:72px}
.ar-bar{position:sticky;top:var(--barh,51px);z-index:12;background:var(--night,#15140f);border-bottom:1px solid #3a372f}
.ar-bar .cx-in{padding-top:14px;padding-bottom:0}
.ar-chips{display:flex;flex-wrap:wrap;gap:4px 26px;margin:0}
.ar-chips button{font:inherit;font-size:14px;letter-spacing:.04em;padding:0 0 12px;margin-bottom:-1px;border:0;border-bottom:2px solid transparent;
  border-radius:0;background:none;color:rgba(244,239,228,.62);cursor:pointer;transition:color .2s,border-color .2s}
.ar-chips button:hover{color:var(--cream)}
.ar-chips button.on{color:var(--gold);border-bottom-color:var(--gold)}
.ar-chips button:focus{outline:none}.ar-chips button:focus-visible{color:var(--cream);border-bottom-color:var(--cream)}
.ar-chips i{font-style:normal;font-size:11px;vertical-align:super;opacity:.7;margin-left:3px;font-variant-numeric:tabular-nums}
.ar-p{margin:56px 0 0}.ar-p h2{font-size:26px;margin:0 0 4px}.ar-p .ar-en{font-size:12px;letter-spacing:.14em;color:var(--gold-d);margin:0 0 18px}
.ar-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.ar-i{display:grid;grid-template-columns:130px 1fr 220px;gap:20px;padding:22px 0;border-bottom:1px solid var(--line)}
.ar-i:not(:has(.ar-img)){grid-template-columns:130px 1fr}
.ar-w{margin:3px 0 0;font-size:13px;opacity:.7;font-variant-numeric:tabular-nums}
.ar-b h3{margin:2px 0 6px;font-size:18px;line-height:1.4}
.ar-b p{margin:0 0 6px;font-size:14.5px;line-height:1.7}
.ar-k{font-size:12px!important;letter-spacing:.06em;color:var(--gold-d)}.ar-k span{margin:0 6px;opacity:.6}
.ar-sub{opacity:.7}.ar-r{font-weight:600}
.ar-l a{font-size:13.5px;color:var(--gold-d)}
.ar-src{font-size:13px!important;margin-top:4px!important;display:flex;flex-wrap:wrap;gap:2px 16px;align-items:baseline}
.ar-src span{font-size:11.5px;letter-spacing:.08em;opacity:.55;margin-right:2px}
.ar-src a{color:var(--ink-2);opacity:.85;text-decoration:none;border-bottom:1px solid var(--line)}
.ar-src a:hover{opacity:1;border-bottom-color:var(--gold)}
.ar-img figure{margin:0}.ar-img img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:3px}
.ar-img figcaption{display:none}
.ar-i[hidden]{display:none}
.ar-foot{font-size:12.5px;opacity:.6;margin:48px 0 0}
@media (max-width:720px){.ar-i,.ar-i:not(:has(.ar-img)){grid-template-columns:1fr;gap:6px}}
"""
JS = """
(function(){var bs=document.querySelectorAll('.ar-chips button');bs.forEach(function(b){b.addEventListener('click',function(){
bs.forEach(function(x){x.classList.toggle('on',x===b)});var k=b.dataset.k;
document.querySelectorAll('.ar-i').forEach(function(li){li.hidden=!(k==='all'||li.dataset.k===k)});
document.querySelectorAll('.ar-p').forEach(function(s){s.hidden=!s.querySelector('.ar-i:not([hidden])')});
var m=document.getElementById('main'),bar=document.querySelector('.ar-bar');if(m&&m.getBoundingClientRect().top<0){window.scrollTo({top:m.getBoundingClientRect().top+scrollY-(bar?bar.offsetHeight:0)-60,behavior:'smooth'});}});});})();
"""


RESUME_DIR = Path("C:/Users/user/Desktop/工作/9私/履歷")
MIME_DOC = {".pdf": "application/pdf", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}


def resume_files():
    """履歷/ 底下用日期命名的資料夾（260401、20260731…）裡的每一份履歷。有 PDF 就用 PDF，只有 Word 才放 Word。"""
    import re
    out = []
    for d in RESUME_DIR.iterdir():
        m = re.fullmatch(r"(?:20)?(\d{2})(\d{2})(\d{2})", d.name)
        if not d.is_dir() or not m:
            continue
        date = f"20{m[1]}.{m[2]}.{m[3]}"
        fs = sorted(f for f in d.iterdir() if f.suffix.lower() in MIME_DOC)
        pdf = {f.stem for f in fs if f.suffix.lower() == ".pdf"}
        fs = [f for f in fs if f.suffix.lower() == ".pdf" or f.stem not in pdf]
        if fs:
            out.append((date, fs))
    return sorted(out, reverse=True)


def resume_label(f):
    import re
    n = re.sub(r"^(Celine_Fu_Resume_|Resume-)", "", f.stem)
    n = re.sub(r"_?\d{6}$", "", n)
    lang = "中文" if re.search(r"_ZH\b|_ZH_", n + "_") else ("英文" if re.search(r"_EN\b|_EN_", n + "_") else "")
    n = re.sub(r"_(ZH|EN)(?=_|$)", "", n).replace("_", " ").replace("傅聖嵐", "")
    n = " ".join(n.split())
    full = n.endswith(" Full")
    n = n.removesuffix(" Full")
    n = {"Celine Fu": "通用版", "104": "104 匯出", "履歷 簡訊設計": "簡訊設計", "": "履歷", "TechPM": "技術專案經理",
         "BizAnalyst": "商業分析", "ProductManager": "產品經理", "PM": "專案經理", "Analyst": "分析師", "Consulting": "顧問"}.get(n, n)
    n += "・完整版" if full else ""
    return n + (f"（{lang}）" if lang else ""), f.suffix.lower()[1:].upper()


# 2026-12-16 她要求：每種職缺只留最新一份，設計、攝影各一份，另外放接案用的履歷。舊檔留在 履歷/，只是不放進 vault。
RESUME_ROLE = {"技術專案經理": ("求職", "產品／技術專案經理"), "產品經理": ("求職", "產品／技術專案經理"),
               "專案經理": ("求職", "專案經理"), "專案管理履歷": ("求職", "專案經理"),
               "商業分析": ("求職", "商業分析"), "分析師": ("求職", "商業分析"), "顧問": ("求職", "顧問"),
               "Freelance Engineering": ("接案", "工程文書：送審、計價、比價"),
               "Freelance Data": ("接案", "資料分析與報表"), "Freelance Marketing": ("接案", "行銷、公關與社群"), "Freelance Web App": ("接案", "網站與 App 開發"),
               "簡訊設計": ("設計與攝影", "設計履歷")}
RESUME_CATS = [("求職", "Jobs"), ("接案", "Freelance"), ("設計與攝影", "Design & photography")]


def resume_pick():
    """每個職缺取最新日期那一批（中英文都留）；通用版、104 匯出這類舊格式不放。"""
    best = {}
    for date, fs in resume_files():
        for f in fs:
            lab, kind = resume_label(f)
            base = lab.split("（")[0].removesuffix("・完整版")
            if base not in RESUME_ROLE:
                continue
            cat, role = RESUME_ROLE[base]
            lang = lab[len(lab.split("（")[0]):]
            if role not in best or date > best[role][0]:
                best[role] = (date, [])
            if best[role][0] == date:
                best[role][1].append(dict(f=f, cat=cat, role=role, lang=lang, date=date, kind=kind))
    port = RESUME_DIR / "傅聖嵐 設計攝影作品集.pdf"
    if port.exists():
        from datetime import datetime as _dt
        best["設計與攝影作品集"] = ("", [dict(f=port, cat="設計與攝影", role="設計與攝影作品集", lang="", kind="PDF",
                                          date=_dt.fromtimestamp(port.stat().st_mtime).strftime("%Y.%m.%d"))])
    return [x for _, xs in best.values() for x in sorted(xs, key=lambda x: x["lang"])]


def write_resumes():
    """每份履歷各自用 AES-GCM 加密成 vault/r/*.bin。金鑰只寫在加密過的頁面裡，所以要先輸對暗號才拿得到。
    金鑰和 iv 由暗號＋檔案內容雜湊導出：檔案沒變，密文就不變，重建時 git 不會多出一堆差異。"""
    import base64, hashlib, hmac
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    pw = (RESUME_DIR / "archive_pass.txt").read_text(encoding="utf-8").strip().encode()
    outdirs = [VAULT.parent / "r", SITE2 / "r"]
    for o in outdirs:
        o.mkdir(parents=True, exist_ok=True)
    keep, items = set(), []
    for x in resume_pick():
        f = x["f"]
        raw = f.read_bytes()
        h = hashlib.sha256(raw).digest()
        key = hmac.new(pw, b"key" + h, "sha256").digest()
        iv = hmac.new(pw, b"iv" + h, "sha256").digest()[:12]
        name = hashlib.sha256(key).hexdigest()[:16] + ".bin"
        ct = AESGCM(key).encrypt(iv, raw, None)
        for o in outdirs:
            t = o / name
            if not t.exists() or t.read_bytes() != ct:
                t.write_bytes(ct)
        keep.add(name)
        items.append(dict(x, href="r/" + name, k=base64.b64encode(key).decode(), iv=base64.b64encode(iv).decode(),
                          mime=MIME_DOC[f.suffix.lower()], fn=f.name, kb=max(1, len(raw) // 1024)))
    for o in outdirs:
        for old in o.glob("*.bin"):
            if old.name not in keep:
                old.unlink()
    import html as _h
    e = _h.escape
    rows_ = ""
    for cat, cat_en in RESUME_CATS:
        xs = [i for i in items if i["cat"] == cat]
        if not xs:
            continue
        rows_ += (f'<div class="rv-g"><p class="rv-d"><span class="zh">{cat}</span><span class="en">{cat_en}</span></p><ul>' + "".join(
            f'<li><a class="rv" href="{i["href"]}" data-k="{i["k"]}" data-iv="{i["iv"]}" data-m="{i["mime"]}" data-fn="{e(i["fn"])}">'
            f'{e(i["role"] + i["lang"])}</a><small>{i["date"]} · {i["kind"]} · {i["kb"]:,} KB</small></li>' for i in xs) + '</ul></div>')
    n = len(items)
    return n, f"""<section class="wrap rv-w"><details><summary><span class="zh">履歷（{n} 份）</span><span class="en">Résumés ({n})</span></summary>
<p class="rv-n"><span class="zh">每種職缺只留最新一版，另外有接案用的履歷和設計攝影作品集。點了在新分頁打開。</span><span class="en">The latest version for each kind of role, plus freelance résumés and the design and photo portfolio. Opens in a new tab.</span></p>
{rows_}</details></section>
<style>.rv-w{{padding:8px 24px 10px}}.rv-w summary{{cursor:pointer;font-size:15px;font-weight:600;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}}
.rv-n{{font-size:13px;color:var(--muted);margin:14px 0 6px}}
.rv-g{{display:grid;grid-template-columns:110px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}}
.rv-d{{margin:0;font-family:"IBM Plex Mono",monospace;font-size:13px;color:var(--muted)}}
.rv-g ul{{list-style:none;margin:0;padding:0;display:grid;gap:6px}}
.rv-g li{{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}}.rv-g small{{font-size:11.5px;color:var(--muted)}}
.rv{{color:var(--ink);text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}}
@media (max-width:620px){{.rv-g{{grid-template-columns:1fr;gap:6px}}}}</style>
<script>(function(){{
  function b64(s){{var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}}
  document.querySelectorAll("a.rv").forEach(function(a){{a.addEventListener("click",function(ev){{
    ev.preventDefault(); var w=window.open("","_blank");
    fetch(a.getAttribute("href")).then(function(r){{if(!r.ok)throw 0;return r.arrayBuffer();}})
      .then(function(ct){{return crypto.subtle.importKey("raw",b64(a.dataset.k),"AES-GCM",false,["decrypt"]).then(function(k){{return crypto.subtle.decrypt({{name:"AES-GCM",iv:b64(a.dataset.iv)}},k,ct);}});}})
      .then(function(buf){{var u=URL.createObjectURL(new Blob([buf],{{type:a.dataset.m}}));
        if(a.dataset.m==="application/pdf"&&w){{w.location.href=u;}}else{{if(w)w.close();var d=document.createElement("a");d.href=u;d.download=a.dataset.fn;document.body.appendChild(d);d.click();d.remove();}}}})
      .catch(function(){{if(w)w.close();alert("打不開這份檔案。");}});
  }});}});
}})();</script>"""


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    global ORGS
    d = json.loads(bp.DATA.read_text(encoding="utf-8"))
    bp.CASE_HREF.update({w["id"]: (f'case/{w["id"]}.html' if w.get("featured") and w.get("s") else f'index.html#r-{w["id"]}')
                         for w in d["work"]})
    ORGS = {o["id"]: o for o in d["orgs"]}
    works = {w["id"]: w for w in d["work"]}
    featured = sorted((w for w in d["work"] if w.get("featured")), key=lambda w: w["featured"])
    fids = {w["id"] for w in featured}
    xs = rows()
    bad = [x["作品集id"] for x in xs if x["作品集id"] and x["作品集id"] not in works]
    assert not bad, f"作品集id 找不到：{bad}"

    def key(x):
        s = x["開始"] or x["結束"] or (bp.when(works[x["作品集id"]], ORGS) if x["作品集id"] else "")
        return s[:7]
    secs = ""
    for p in PERIOD_ORDER:
        items = sorted((x for x in xs if x["時期"] == p), key=key, reverse=True)
        if items:
            secs += (f'<section class="ar-p"><h2>{zen(p, PERIOD_EN[p])}</h2><p class="ar-en">{PERIOD_EN[p].upper()}</p>'
                     f'<ol class="ar-list">{"".join(card(x, works, fids) for x in items)}</ol></section>')
    count = {g: sum(1 for x in xs if GROUP_OF.get(x["類別"], "作品") == g) for g in GROUPS}
    INTRO_ZH = {"工作": "份工作與案子", "作品": "件自己做的東西與作品", "獲獎與學業": "項獲獎與學歷", "社團與志工": "段社團與志工"}
    INTRO_EN = {"工作": "jobs and work projects", "作品": "things I built and made", "獲獎與學業": "awards and education", "社團與志工": "clubs and volunteering"}
    GEN = {"工作": "Work", "作品": "Projects", "獲獎與學業": "Awards & school", "社團與志工": "Clubs & volunteering"}
    chips = (f'<button class="on" data-k="all"><span class="zh">全部</span><span class="en">All</span><i>{len(xs)}</i></button>'
             + "".join(f'<button data-k="{k}"><span class="zh">{k}</span><span class="en">{GEN.get(k, k)}</span><i>{n}</i></button>'
                       for k, n in count.items() if n))
    rv_n, rv_html = write_resumes()
    now = datetime.now(bp.TPE)
    st = json.loads((bp.SITE / "work" / "stats.json").read_text(encoding="utf-8"))
    import re as _r
    cs = (bp.SITE / "case" / "s-birthday.html").read_text(encoding="utf-8")
    num = lambda k: int((_r.search(rf'data-live="{k}"><span data-n="(\d+)"', cs) or [0, 0])[1])
    LV = {"pv": num("pageviews"), "vi": num("visitors"), "wi": st.get("wishes", 0), "re": st.get("reports", 0)}
    body = f"""
<style>{bp.HOME_CSS}{bp.CASE_CSS}{CSS}{bp.GAL_CSS}
.ar-live-w{{padding-top:40px}}.ar-after{{padding-top:64px}}.ar-live-w .nb{{margin-top:14px}}.ar-ct-n{{font-size:13px;color:var(--muted);margin:10px 0 0}}.ar-gal{{padding:8px 24px 30px}}.ar-gal summary{{cursor:pointer;font-size:15px;font-weight:600;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}}
.ar-gal details[open] summary{{margin-bottom:24px}}.ar-cloud{{padding-top:40px}}.ar-cloud .gl-cloud{{margin-bottom:0}}
.wrap,main.wrap.case{{max-width:1180px;margin-left:auto;margin-right:auto;box-sizing:border-box}}</style>
<section class="cx">
  <div class="cx-in">
    <a class="back" href="{MAIN}"><span class="zh">← 回作品集</span><span class="en">← Portfolio</span></a>
    <p class="cx-k">ARCHIVE</p>
    <h1 class="cx-h"><span class="zh">完整經歷</span><span class="en">Full record</span></h1>
    <p class="cx-l"><span class="zh">工作、作品、比賽和社團，從高中到現在共 {len(xs)} 件，新的在前面。</span>
      <span class="en">Work, projects, awards and clubs from high school to now. {len(xs)} entries, newest first.</span></p>
  </div>
</section>
<section class="wrap ar-cloud"><p class="gl-h"><span class="zh">待過、參與過的單位 · {len(bp.GAL_ORGS)}</span><span class="en">Where I have worked and taken part · {len(bp.GAL_ORGS)}</span></p>{bp.org_cloud("../", private=True)}</section>
<section class="wrap"><div class="ar-intro">{"".join(f'<div><b>{n}</b><span>{zen(INTRO_ZH[k], INTRO_EN[k])}</span></div>' for k, n in count.items() if n)}</div></section>
<section class="wrap"><p class="ar-cert"><b><span class="zh">證照</span><span class="en">Certifications</span></b>{"".join(f'<span class="ar-cc">{bp.bi(c)} <small>{c["by"]} · {c["date"].replace("-", ".")}–{c["until"].replace("-", ".")}</small></span>' for c in d.get("certs", []))}</p></section>
<div class="ar-bar"><div class="cx-in"><div class="ar-chips">{chips}</div></div></div>
<main class="wrap case" id="main">
  {secs}
</main>
<section class="wrap ar-live-w ar-after"><p class="gl-h"><span class="zh">這個網站的瀏覽人數</span><span class="en">Visitors to this site</span></p>
<div class="nb ar-live" id="site-ct">
  <div class="nb-c"><span class="nb-v" data-ct="visitors">—</span><span class="nb-l"><span class="zh">位訪客（不重複瀏覽器）</span><span class="en">visitors (unique browsers)</span></span></div>
  <div class="nb-c"><span class="nb-v" data-ct="views">—</span><span class="nb-l"><span class="zh">次瀏覽</span><span class="en">page views</span></span></div>
</div>
<div class="nb ar-live" id="site-tm">
  <div class="nb-c"><span class="nb-v" id="ctAvg">—</span><span class="nb-l"><span class="zh">每頁平均停留（估計）</span><span class="en">avg. time per page (estimate)</span></span></div>
  <div class="nb-c"><span class="nb-v" id="ctLong">—</span><span class="nb-l"><span class="zh">看超過 1 分鐘的比例</span><span class="en">stayed over 1 minute</span></span></div>
</div>
<p class="ar-ct-n"><span class="zh">停留時間分格：</span><span class="en">Time on page:</span> <span id="ctBk">—</span></p>
<p class="ar-ct-n"><span class="zh">最常見的頁面跳轉：</span><span class="en">Most common page jumps:</span></p><ol class="ar-jp" id="ctJp"><li>—</li></ol>
<style>.ar-jp{{margin:4px 0 14px;padding-left:22px;font-size:14px;color:var(--muted)}}.ar-jp b{{color:var(--ink)}}</style>
<p class="ar-ct-n"><span class="zh">2026 年 12 月 16 日開始算，你自己開過這頁的瀏覽器不算在內。更早的流量在 Google Analytics。</span><span class="en">Counted since 16 Dec 2026; browsers that opened this page are excluded. Earlier traffic is in Google Analytics.</span></p>
<script>
(function () {{
  try {{ localStorage.setItem("cf-me", "1"); }} catch (e) {{}}
  var G = function (k) {{ return fetch("https://abacus.jasoncameron.dev/get/celine-fu-site/" + k, {{ referrerPolicy: "no-referrer", cache: "no-store" }})
      .then(function (r) {{ return r.ok ? r.json() : {{ value: 0 }}; }}).then(function (j) {{ return j.value > 0 ? j.value : 0; }}).catch(function () {{ return 0; }}); }};
  var MID = [5, 20, 45, 120, 390, 900], LB = ["<10 秒", "10–30 秒", "30–60 秒", "1–3 分", "3–10 分", "10 分以上"];
  Promise.all([0, 1, 2, 3, 4, 5].map(function (i) {{ return G("t" + i); }})).then(function (v) {{
    var n = v.reduce(function (a, b) {{ return a + b; }}, 0); if (!n) return;
    var avg = v.reduce(function (a, c, i) {{ return a + c * MID[i]; }}, 0) / n;
    document.getElementById("ctAvg").textContent = avg < 60 ? Math.round(avg) + " 秒" : (avg / 60).toFixed(1) + " 分";
    document.getElementById("ctLong").textContent = Math.round((v[3] + v[4] + v[5]) / n * 100) + "%";
    document.getElementById("ctBk").textContent = v.map(function (c, i) {{ return LB[i] + " " + c; }}).join("　·　");
  }});
  var PG = ["home", "design", "gallery", "marketing", "photo", "notes"], NM = {{ home: "首頁", design: "設計", gallery: "單位牆", marketing: "行銷", photo: "攝影", notes: "分析筆記" }}, pairs = [];
  PG.forEach(function (a) {{ PG.concat(["marketing-pop", "photo-pop"]).forEach(function (b) {{ if (a !== b) pairs.push([a, b]); }}); }});
  Promise.all(pairs.map(function (p) {{ return G("j-" + p[0] + "-" + p[1]); }})).then(function (v) {{
    var r = pairs.map(function (p, i) {{ return [p, v[i]]; }}).filter(function (x) {{ return x[1]; }}).sort(function (a, b) {{ return b[1] - a[1]; }}).slice(0, 8);
    if (r.length) document.getElementById("ctJp").innerHTML = r.map(function (x) {{ var b = x[0][1]; return "<li>" + NM[x[0][0]] + " → " + (NM[b] || NM[b.replace("-pop", "")] + "（彈出視窗）") + "　<b>" + x[1] + "</b> 次</li>"; }}).join("");
  }});
  document.querySelectorAll("[data-ct]").forEach(function (el) {{
    fetch("https://abacus.jasoncameron.dev/get/celine-fu-site/" + el.getAttribute("data-ct"), {{ referrerPolicy: "no-referrer", cache: "no-store" }})
      .then(function (r) {{ return r.status === 404 ? {{ value: 0 }} : (r.ok ? r.json() : Promise.reject(0)); }})
      .then(function (j) {{ el.textContent = Number(j.value > 0 ? j.value : 0).toLocaleString("en-US"); }})
      .catch(function () {{}});
  }});
}})();
</script></section>
<section class="wrap ar-live-w"><p class="gl-h"><span class="zh">即時數字 · 壽星日</span><span class="en">Live numbers · Birthday Deals</span></p>
<div class="nb ar-live">
  <div class="nb-c"><span class="nb-v" data-live="pageviews"><span>{LV["pv"]:,}</span></span><span class="nb-l"><span class="zh">累計瀏覽</span><span class="en">page views</span></span></div>
  <div class="nb-c"><span class="nb-v" data-live="visitors"><span>{LV["vi"]:,}</span></span><span class="nb-l"><span class="zh">不重複裝置</span><span class="en">unique devices</span></span></div>
  <div class="nb-c"><span class="nb-v" data-live="wishes"><span>{LV["wi"]:,}</span></span><span class="nb-l"><span class="zh">次收藏</span><span class="en">saves</span></span></div>
  <div class="nb-c"><span class="nb-v" data-live="reports"><span>{LV["re"]:,}</span></span><span class="nb-l"><span class="zh">次回報</span><span class="en">reports</span></span></div>
</div></section>
{rv_html}
<section class="wrap ar-gal"><details><summary><span class="zh">單位與作品牆</span><span class="en">Gallery</span></summary>{bp.gallery_block(d, MAIN, private=True)}</details></section>
<main class="wrap case">
  {bp.threads_block(json.loads(THREADS.read_text(encoding="utf-8")), "../")}
  <p class="ar-foot"><span class="zh">更新於 {now:%Y-%m-%d}。這一頁不會被搜尋引擎收錄。</span><span class="en">Updated {now:%Y-%m-%d}. Not indexed by search engines.</span></p>
</main>
<script>{bp.HOME_JS}{JS}</script>"""
    html = bp.shell(title="完整經歷｜傅聖嵐", title_en="Full record | Fu Sheng-Lan", desc="傅聖嵐的完整經歷紀錄。", body=body,
                    depth=1, now=now, cases=featured)
    html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex, nofollow">', 1)
    assert 'content="noindex' in html
    # 獨立網站：連回作品集的相對連結換成完整網址，圖片複製一份到這個資料夾
    import re
    import shutil
    imgs = sorted(set(re.findall(r'src="\.\./(img/[^"]+)"', html)))
    # 上傳 Cloudflare 時子資料夾會被攤平，所以圖片全部放最上層：img/threads/a.jpg → img-threads-a.jpg
    flat = lambda rel: rel.replace("/", "-")
    for rel in imgs:
        html = html.replace(f'src="../{rel}"', f'src="{flat(rel)}"')
    html = re.sub(r'(href|src)="\.\./', lambda m: f'{m.group(1)}="{MAIN}', html)
    OUT.parent.mkdir(exist_ok=True)
    for rel in imgs:
        dst = SITE2 / flat(rel)
        src = bp.SITE / rel
        old = PRIV_IMG / rel.split("/", 1)[1]   # img/archive/、img/threads/ 已移出公開 repo，原檔放 履歷/archive-img/
        if src.exists():
            shutil.copy2(src, dst)
        elif old.exists():
            shutil.copy2(old, dst)
        assert dst.exists(), rel
    (SITE2 / "_headers").write_text("/*" + chr(10) + "  X-Robots-Tag: noindex, nofollow" + chr(10) + "  Referrer-Policy: no-referrer" + chr(10), encoding="utf-8")
    (SITE2 / "robots.txt").write_text("User-agent: *" + chr(10) + "Disallow: /" + chr(10), encoding="utf-8")
    OUT.write_text(html, encoding="utf-8")
    print(f"寫好 {OUT}（{len(xs)} 件公開，履歷 {rv_n} 份）")
    write_vault(html)


VAULT = bp.SITE / "vault" / "index.html"
VAULT_JS = r"""
(function () {
  var B = __BLOB__, msg = document.getElementById("m"), f = document.getElementById("f"), inp = document.getElementById("p");
  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function open(pw) {
    var raw = b64(B), salt = raw.slice(0, 16), iv = raw.slice(16, 28), ct = raw.slice(28);
    msg.textContent = "解鎖中⋯";
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"])
      .then(function (k) { return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 250000, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); })
      .then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, ct); })
      .then(function (buf) { sessionStorage.setItem("arc", pw); var h = new TextDecoder().decode(buf); document.open(); document.write(h); document.close(); });
  }
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var v = inp.value.trim();
    open(v).catch(function () { return open(v.toLowerCase()); }).catch(function () { return open(v.charAt(0).toLowerCase() + v.slice(1)); })
      .catch(function () { sessionStorage.removeItem("arc"); msg.textContent = "暗號不對。Wrong passphrase."; f.hidden = false; inp.focus(); });
  });
  var saved = sessionStorage.getItem("arc");
  if (saved) { f.hidden = true; open(saved).catch(function () { sessionStorage.removeItem("arc"); msg.textContent = "這一頁要暗號才看得到。"; f.hidden = false; inp.focus(); }); } else { inp.focus(); }
})();
"""


def write_vault(html):
    """把整頁（圖片內嵌）用暗號加密，放進作品集 repo 的 vault/。檔案公開也只是密文，暗號對了才在瀏覽器裡解開。"""
    import base64, hashlib, os, re
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    pw = (Path("C:/Users/user/Desktop/工作/9私/履歷") / "archive_pass.txt").read_text(encoding="utf-8").strip()

    MIME = {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "svg": "image/svg+xml", "webp": "image/webp"}

    def inline(m):
        f = SITE2 / m.group(1)
        return f'src="data:{MIME[m.group(2).lower()]};base64,' + base64.b64encode(f.read_bytes()).decode() + '"'
    full = re.sub(r'src="(img-[^"]+\.(jpg|jpeg|png|svg|webp))"', inline, html)
    salt, iv = os.urandom(16), os.urandom(12)
    key = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, 250000, 32)
    blob = base64.b64encode(salt + iv + AESGCM(key).encrypt(iv, full.encode("utf-8"), None)).decode()
    page = ("<!doctype html><html lang=\"zh-Hant\"><head><meta charset=\"utf-8\">"
            "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
            "<meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"referrer\" content=\"no-referrer\">"
            "<title>Archive | Fu Sheng-Lan</title><link rel=\"icon\" href=\"../img/icon.svg\" type=\"image/svg+xml\"><link rel=\"apple-touch-icon\" href=\"../img/icon-180.png\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#15140f;color:#f4efe4;"
            "font-family:system-ui,'Noto Sans TC',sans-serif}form{display:flex;gap:8px}input{height:42px;border-radius:8px;border:1px solid #3a372f;"
            "background:#211f18;color:#f4efe4;padding:0 12px;font-size:16px}button{height:42px;border-radius:999px;border:0;padding:0 18px;"
            "background:#d9a441;color:#15140f;font-weight:700;font-size:15px}p{text-align:center;color:rgba(244,239,228,.7);font-size:14px}</style></head>"
            "<body><main><p id=\"m\">這一頁要暗號才看得到。<br>Passphrase required.</p><form id=\"f\"><input id=\"p\" type=\"password\" aria-label=\"暗號\" autocomplete=\"off\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\">"
            "<button>進去</button></form></main><script>" + VAULT_JS.replace("__BLOB__", json.dumps(blob)) + "</script></body></html>")
    VAULT.parent.mkdir(exist_ok=True)
    VAULT.write_text(page, encoding="utf-8")
    print(f"寫好 {VAULT}（加密，{len(page) // 1024} KB）")


if __name__ == "__main__":
    main()
