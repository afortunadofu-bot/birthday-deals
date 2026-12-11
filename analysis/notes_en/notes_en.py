"""分析筆記英文版：把 celine.fu/work/*.html（中文，由 build_site.py 產生）翻成 celine.fu/work/en/*.html。

不改 build_site.py：直接讀產生好的中文頁，以「段落」為單位（p、li、h1–h4、td、th、figcaption、
SVG 的 text 等，保留裡面的 <b>、<a>、<code>）換成英文，再寫到 work/en/。
翻譯放在 notes_en/<頁名>.json：{"中文原段落 HTML": "英文 HTML"}。

  python notes_en.py extract   找出還沒翻的段落，寫到 notes_en/_todo/<頁名>.json
  python notes_en.py build     產生 work/en/*.html；還有沒翻的段落會列出來（那段保留中文）

中文筆記重新產生後再跑一次 extract，只會列出新出現或改過的段落。
"""
import json
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup, NavigableString

HERE = Path(__file__).parent
WORK = Path("C:/Users/user/Desktop/工作/9私/celine.fu/work")
OUT = WORK / "en"
TODO = HERE / "_todo"
CJK = re.compile(r"[\u4e00-\u9fff]")
BLOCKS = ["p", "li", "h1", "h2", "h3", "h4", "td", "th", "figcaption", "caption", "dt", "dd",
          "summary", "label", "button", "option", "text", "tspan", "title", "span", "a", "div", "b", "small", "em", "strong", "i"]
SKIP = {"script", "style", "pre", "code"}
ATTRS = ["aria-label", "title", "alt", "placeholder", "content"]
PAGES = sorted(p.stem for p in WORK.glob("*.html"))


def units(soup):
    """回傳 [(元素, 原 HTML)]：最內層、含中文、沒有包住其他區塊的元素。"""
    out = []
    for el in soup.find_all(BLOCKS):
        if any(p.name in SKIP for p in el.parents) or el.name in SKIP:
            continue
        inner = el.decode_contents().strip()
        if not CJK.search(inner):
            continue
        # 裡面還有別的區塊元素含中文：交給更內層處理
        kids = [c for c in el.find_all(BLOCKS) if CJK.search(c.decode_contents())]
        direct_text = "".join(str(c) for c in el.contents if isinstance(c, NavigableString))
        inline_only = all(c.name in ("b", "a", "code", "i", "em", "strong", "small", "span", "br", "sup", "sub", "kbd", "mark")
                          for c in el.find_all(True))
        if kids and not (inline_only and CJK.search(direct_text)):
            continue
        if any(u is p for u, _ in out for p in el.parents):
            continue
        out.append((el, inner))
    return out


def attrs(soup):
    out = []
    for el in soup.find_all(True):
        if el.name in SKIP:
            continue
        for a in ATTRS:
            v = el.get(a)
            if isinstance(v, str) and CJK.search(v):
                out.append((el, a, v))
    return out


def load(page):
    out = {}
    for name in ("_common", page):
        f = HERE / f"{name}.json"
        if f.exists():
            out.update(json.loads(f.read_text(encoding="utf-8")))
    return out


def jload(name, default):
    f = HERE / name
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else default


def glossary():
    f = HERE / "glossary.json"
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}


def lookup(tr, g, zh):
    """先查對照表；沒有的話，「縣市名」「縣市名：數字」這種用詞表自動翻。"""
    k = zh.strip()
    if tr.get(zh) and not (CJK.search(tr[zh]) and k in g):  # 舊對照表留著中文原名的，改用詞表的英文名
        return tr[zh]
    if k in g:
        return g[k]
    m = re.fullmatch(r"(.+?)：(.+)", k)
    if m and m.group(1) in g and not CJK.search(m.group(2)):
        return f"{g[m.group(1)]}: {m.group(2)}"
    # 圖表上重複的格式：品牌散佈點、類別（筆數）、金額
    m = re.fullmatch(r"(.+)：([\d,]+) 家店、面額 ([\d,]+) 元", k)
    if m:
        return f"{g.get(m.group(1), m.group(1))}: {m.group(2)} {'store' if m.group(2) == '1' else 'stores'}, NT${m.group(3)}"
    m = re.fullmatch(r"(.+?)（(\d+)）(?:：([\d,]+) 元)?", k)
    if m and m.group(1) in g:
        return f"{g[m.group(1)]} ({m.group(2)})" + (f": NT${m.group(3)}" if m.group(3) else "")
    m = re.fullmatch(r"第 (\d) 組(?:：([\d,]+) 元)?", k)
    if m:
        return f"Group {m.group(1)}" + (f": NT${m.group(2)}" if m.group(2) else "")
    m = re.fullmatch(r"([\d,]+) 元", k)
    if m:
        return f"NT${m.group(1)}"
    m = re.fullmatch(r"([\d,]+)–([\d,]+) 家", k)
    if m:
        return f"{m.group(1)}–{m.group(2)} stores"
    # 只差數字（每次重建都會換「更新 YYYY-MM-DD」、天數、筆數）：找數字以外都一樣的舊翻譯，
    # 舊數字照順序在英文裡找到、換成新的；有任何一個找不到就不用這筆
    N = r"\d+"
    nums = re.findall(N, zh)
    if nums:
        pat = re.sub(N, "#", zh)
        for key, en in reversed(list(tr.items())):
            if not en or re.sub(N, "#", key) != pat:
                continue
            old, out, pos, ok = re.findall(N, key), "", 0, True
            for o, n in zip(old, nums):
                m = re.compile(rf"(?<!\d){o}(?!\d)").search(en, pos)
                if not m:
                    ok = False
                    break
                out += en[pos:m.start()] + n
                pos = m.end()
            if ok:
                return out + en[pos:]
            # 英文語序不同：只換有變的數字，而且每個舊數字在英文裡只出現一次才換
            ch = {o: n for o, n in zip(old, nums) if o != n}
            if ch and all(len(re.findall(rf"(?<!\d){o}(?!\d)", en)) == 1 for o in ch):
                for o, n in ch.items():
                    en = re.sub(rf"(?<!\d){o}(?!\d)", n, en)
                return en
    return None


def extract():
    TODO.mkdir(exist_ok=True)
    for page in PAGES:
        soup = BeautifulSoup((WORK / f"{page}.html").read_text(encoding="utf-8"), "html.parser")
        have, g = load(page), glossary()
        todo = {}
        for _, inner in units(soup):
            if not lookup(have, g, inner):
                todo[inner] = ""
        for _, _, v in attrs(soup):
            if not lookup(have, g, v):
                todo[v] = ""
        f = TODO / f"{page}.json"
        if todo:
            f.write_text(json.dumps(todo, ensure_ascii=False, indent=0), encoding="utf-8")
        elif f.exists():
            f.unlink()
        print(f"{page}: 還有 {len(todo)} 段沒翻")


SWITCH = ('<a class="lang-sw" href="../{page}.html" lang="zh-Hant" '
          'style="position:fixed;top:14px;right:64px;z-index:50;font:600 13px/1 system-ui;'
          'padding:8px 12px;border-radius:999px;background:#15140f;color:#f0ede5;text-decoration:none">中文</a>')


NOTE = {}  # 請款預估的互動資料也已翻成英文（billing-forecast.js.json），不用再加說明


def build():
    OUT.mkdir(exist_ok=True)
    missing = 0
    for page in PAGES:
        raw = (WORK / f"{page}.html").read_text(encoding="utf-8")
        soup = BeautifulSoup(raw, "html.parser")
        tr, g = load(page), glossary()
        for el, inner in units(soup):
            en = lookup(tr, g, inner)
            if not en:
                missing += 1
                continue
            el.clear()
            el.append(BeautifulSoup(en, "html.parser"))
        for el, a, v in attrs(soup):
            en = lookup(tr, g, v)
            if en:
                el[a] = en
        # 圖表與試算是 JS 畫的，程式碼區塊（SQL、DAX）也是中文註解：
        #   <page>.re.json   [[規則, 換成]]：項次編號這類有規律的先換（乙.壹.三.14 → B.1.3.14）
        #   <page>.js.json   字串常值整段相同才換
        #   <page>.runs.json 模板字串和程式碼註解裡的中文片段，長的先換
        rx = jload(f"{page}.re.json", [])
        jt = jload(f"{page}.js.json", {})
        runs = sorted(jload(f"{page}.runs.json", {}).items(), key=lambda kv: -len(kv[0]))
        def sub_all(text):
            for pat, rp in rx:
                text = re.sub(pat, rp, text)
            return text
        def sub_runs(text):
            for k, v in runs:
                if v is not None:
                    text = text.replace(k, v)
            return text
        for sc in soup.find_all("script"):
            if sc.get("src") or not sc.string or not CJK.search(sc.string):
                continue
            def rep(m):
                q, body = m.group(1), m.group(2)
                return q + jt[body].replace(q, "\\" + q) + q if jt.get(body) else m.group(0)
            t_ = sub_all(sc.string)
            t_ = re.sub(r"(['\"])((?:(?!\1)[^\\\n]|\\.)*?)\1", rep, t_)
            # 模板字串裡的 HTML 屬性用雙引號，上面那一輪會把裡面的單引號常值吃掉；單引號再掃一次
            t_ = re.sub(r"'([^'\\\n]*)'", lambda m: "'" + jt[m.group(1)].replace("'", "\\'") + "'" if jt.get(m.group(1)) else m.group(0), t_)
            sc.string = sub_runs(t_)
        for el in soup.find_all(["pre", "code"]):
            if el.find_parent(["pre"]) and el.name == "code":
                continue
            txt = el.decode_contents()
            if CJK.search(txt):
                new = sub_runs(sub_all(txt))
                if new != txt:
                    el.clear()
                    el.append(BeautifulSoup(new, "html.parser"))
        note = NOTE.get(page)
        if note and soup.body:
            first = soup.find("header") or soup.find("h1")
            if first:
                first.insert_after(BeautifulSoup(note, "html.parser"))
        if soup.html:
            soup.html["lang"] = "en"
        # 連結：同層的筆記頁留在英文版；其他相對路徑往上一層
        for el in soup.find_all(["a", "link", "img", "script", "source", "iframe"]):
            for k in ("href", "src"):
                v = el.get(k)
                if not v or re.match(r"^(https?:|mailto:|tel:|#|data:|javascript:)", v):
                    continue
                path = v.split("#")[0].split("?")[0]
                if el.name == "a" and re.fullmatch(r"[\w-]+\.html", path) and (WORK / path).exists():
                    continue
                el[k] = "../" + v
        for old in soup.select("a.lang-sw"):  # 中文頁上已經有一顆 English，英文頁不要帶過來
            old.decompose()
        body = soup.body
        if body:
            body.insert(0, BeautifulSoup(SWITCH.format(page=page), "html.parser"))
        (OUT / f"{page}.html").write_text(str(soup), encoding="utf-8")
    # 中文頁也補一顆「English」切換（build_site.py 重新產生中文頁後要再跑一次 build）
    for page in PAGES:
        f = WORK / f"{page}.html"
        raw = f.read_text(encoding="utf-8")
        if 'class="lang-sw"' in raw:
            continue
        btn = SWITCH.replace('href="../{page}.html" lang="zh-Hant"', f'href="en/{page}.html" lang="en"').replace(">中文<", ">English<")
        raw = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + btn, raw, count=1)
        f.write_text(raw, encoding="utf-8")
    print(f"寫好 {OUT}，沒翻到的段落 {missing} 段")


if __name__ == "__main__":
    {"extract": extract, "build": build}[sys.argv[1]]()
