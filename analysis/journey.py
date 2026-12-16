"""首頁「大學四年」時間軸＋「寄張明信片給我」。

時間軸的資料來源跟私人作品庫一樣是 履歷/作品總表.xlsx：
只取「時期＝大學」「公開＝是」的列，照年份由新到舊排，上面一排分類可以篩。
英文從 履歷/archive_en.json 來（跟作品庫共用）。

明信片沒有後端：按「投進郵筒」會開寄信程式，主旨和內文已經填好。
以後要改成不離開網頁就送出，把 FORM_ENDPOINT 設成 Formspree 之類的網址即可。
"""
import json
from pathlib import Path

PRIV = Path("C:/Users/user/Desktop/工作/9私/履歷")
XLSX = PRIV / "作品總表.xlsx"
FORM_ENDPOINT = ""  # 空字串＝用 mailto

KINDS = [  # 類別、英文、點的顏色
    ("學業", "Education", "#8a5a2b"),
    ("獲獎與競賽", "Awards", "#e0ad3a"),
    ("活動與社團", "Clubs and events", "#5b8def"),
    ("志工與服務", "Volunteering", "#4caf7a"),
    ("寫作與編輯", "Writing", "#c46ad6"),
    ("設計與攝影", "Design and photo", "#e0714f"),
]
KIND_EN = {k: e for k, e, _ in KINDS}
KIND_C = {k: c for k, _, c in KINDS}

# Canva 畢業紀念冊「我的四年」那頁，挑不會誤會的幾條
YEARBOOK = [
    ("諾貝爾文學獎讀者", "Reader of Nobel laureates"),
    ("現任 Spotify 訂閱制會員", "Current Spotify Premium member"),
    ("熬夜協會榮譽會員", "Honorary member, Society of Staying Up Late"),
    ("111–114 年共中 11 次統一發票", "Won the receipt lottery 11 times, 2022–2025"),
    ("Threads 海巡協會常任理事", "Standing director, Threads Coast Guard"),
    ("曾參與傳說對決、雀魂麻將等戰役", "Veteran of Arena of Valor and Mahjong Soul"),
    ("蝦皮銀蝦資深免運獵人", "Senior free-shipping hunter, Shopee Silver tier"),
    ("社群演算法迷因傳播數據分析師", "Analyst of meme spread through social algorithms"),
]


def _rows():
    from openpyxl import load_workbook
    ws = load_workbook(XLSX, data_only=True, read_only=True)["總表"]
    it = ws.iter_rows(values_only=True)
    head = [str(h).split("（")[0] for h in next(it)]
    for r in it:
        x = {h: ("" if v is None else str(v).strip()) for h, v in zip(head, r)}
        if x.get("id") and x.get("公開") == "是" and x.get("時期") == "大學" and x.get("類別") in KIND_C:
            yield x


def journey_html(bi, esc):
    en = json.loads((PRIV / "archive_en.json").read_text(encoding="utf-8"))
    roles = en.get("_roles", {})
    items = []
    for x in _rows():
        e = en.get(x["id"], {})
        a, b = x["開始"], x["結束"]
        yr = (a or b)[:4]
        per = f"{a[:4]} — {b[:4]}" if a and b and a[:4] != b[:4] else yr
        if x["id"] == "edu-nthu":
            yr, per = "2025", "2021 — 2025"
        items.append(dict(id=x["id"], k=x["類別"], yr=yr or "", per=per or "",
                          n={"zh": x["名稱"], "en": e.get("n") or x["名稱"]},
                          r={"zh": x["角色"], "en": roles.get(x["角色"], x["角色"])} if x["角色"] else None,
                          d={"zh": x["做了什麼"], "en": e.get("d", "")} if x["做了什麼"] else None,
                          res={"zh": x["成果"], "en": e.get("r", "")} if x["成果"] else None))
    years = sorted({i["yr"] for i in items if i["yr"]}, reverse=True)
    groups = [(y, [i for i in items if i["yr"] == y]) for y in years]
    undated = [i for i in items if not i["yr"]]
    if undated:
        groups.append(("", undated))

    chips = [f'<button type="button" class="jy-c on" data-k="all"><span class="zh">全部</span><span class="en">All</span><i>{len(items)}</i></button>']
    for k, ke, c in KINDS:
        n = sum(1 for i in items if i["k"] == k)
        if n:
            chips.append(f'<button type="button" class="jy-c" data-k="{k}" style="--c:{c}">'
                         f'<span class="zh">{k}</span><span class="en">{ke}</span><i>{n}</i></button>')

    def li(i):
        sub = (f'<span class="jy-r"> — {bi(i["r"])}</span>' if i["r"] else "")
        more = ""
        if i["d"] or i["res"]:
            more = '<small class="jy-d">' + (bi(i["d"]) if i["d"] else "") + (
                (" " if i["d"] else "") + f'<b>{bi(i["res"])}</b>' if i["res"] else "") + "</small>"
        return (f'<li data-k="{i["k"]}" style="--c:{KIND_C[i["k"]]}"><span class="jy-dot" aria-hidden="true"></span>'
                f'<div><p class="jy-n">{bi(i["n"])}{sub}</p>'
                f'<p class="jy-m">{esc(i["per"])}<span class="jy-k"><span class="zh">{i["k"]}</span><span class="en">{KIND_EN[i["k"]]}</span></span></p>'
                f'{more}</div></li>')

    body = "".join(
        f'<div class="jy-g"><p class="jy-y">{y if y else "<span class=zh>大學期間</span><span class=en>Undated</span>"}</p>'
        f'<ul>{"".join(li(i) for i in g)}</ul></div>' for y, g in groups)

    yb = "".join(f'<li>{bi({"zh": z, "en": e})}</li>' for z, e in YEARBOOK)
    return f"""
    <h3 class="exs-h"><span class="zh">大學四年，一路走來</span><span class="en">University years</span></h3>
    <div class="jy-cs" role="group" aria-label="篩選">{"".join(chips)}</div>
    <div class="jy">{body}</div>
    <details class="yb"><summary><span class="zh">另一份履歷：畢業紀念冊版 →</span><span class="en">The other résumé: yearbook edition →</span></summary>
      <div class="yb-c"><p class="yb-k">NTHU · 2021—2025 · <span class="zh">我的四年</span><span class="en">My four years</span></p><ul>{yb}</ul>
      <p class="yb-n"><span class="zh">畢業紀念冊上自己寫的，請不要當真。</span><span class="en">From my yearbook page. Not to be taken seriously.</span></p></div></details>
<style>
.jy-cs{{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}}
.jy-c{{font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:999px;
  border:1px solid #4a463c;background:transparent;color:var(--cream);cursor:pointer}}
.jy-c::before{{content:"";width:7px;height:7px;border-radius:50%;background:var(--c,var(--gold))}}
.jy-c[data-k=all]::before{{display:none}}
.jy-c i{{font-style:normal;font-size:11px;color:var(--dim)}}
.jy-c.on{{background:var(--cream);color:#15140f;border-color:var(--cream)}}.jy-c.on i{{color:#6b665a}}
.jy-g{{display:grid;grid-template-columns:110px 1fr;gap:18px;padding:18px 0;border-top:1px solid #3a372f}}
.jy-g[hidden]{{display:none}}
.jy-y{{margin:0;font-family:var(--serif);font-size:34px;font-weight:700;line-height:1;color:var(--cream)}}
.jy-y .zh,.jy-y .en{{font-size:16px}}
.jy ul{{list-style:none;margin:0;padding:0;display:grid;gap:14px}}
.jy li{{display:grid;grid-template-columns:10px 1fr;gap:12px}}.jy li[hidden]{{display:none}}
.jy-dot{{width:8px;height:8px;border-radius:50%;background:var(--c);margin-top:8px}}
.jy-n{{margin:0;font-weight:600;color:var(--cream);line-height:1.5}}.jy-r{{font-weight:400;color:var(--dim)}}
.jy-m{{margin:2px 0 0;font-size:12.5px;color:var(--dim);display:flex;gap:10px}}.jy-k{{color:var(--c)}}
.jy-d{{display:block;margin-top:4px;font-size:13px;line-height:1.65;color:#cfc9bb}}.jy-d b{{color:var(--gold);font-weight:500}}
.yb{{margin-top:26px}}.yb summary{{cursor:pointer;color:var(--gold);font-size:14px;list-style:none}}.yb summary::-webkit-details-marker{{display:none}}
.yb-c{{margin-top:14px;max-width:520px;padding:22px 24px;background:var(--cream);color:#15140f;border-radius:4px;transform:rotate(-1deg);box-shadow:0 10px 30px rgba(0,0,0,.35)}}
.yb-k{{margin:0 0 10px;font-size:12px;letter-spacing:.12em;color:#8a5a2b}}
.yb-c ul{{margin:0;padding-left:1.1em;display:grid;gap:4px;font-family:var(--serif);font-size:15px}}
.yb-n{{margin:12px 0 0;font-size:12px;color:#6b665a}}
@media (max-width:620px){{.jy-g{{grid-template-columns:1fr;gap:10px}}.jy-y{{font-size:28px}}}}
</style>
<script>(function(){{
  var cs=document.querySelectorAll(".jy-c");
  cs.forEach(function(b){{b.addEventListener("click",function(){{
    cs.forEach(function(x){{x.classList.toggle("on",x===b);}});
    var k=b.dataset.k;
    document.querySelectorAll(".jy-g").forEach(function(g){{
      var n=0; g.querySelectorAll("li").forEach(function(li){{var s=k==="all"||li.dataset.k===k; li.hidden=!s; if(s)n++;}});
      g.hidden=!n;
    }});
  }});}});
}})();</script>"""


TOPICS = [("工作機會", "A job opportunity"), ("約咖啡聊聊", "A coffee chat"),
          ("合作或接案", "A project together"), ("其他想法", "Something else")]


def postcard_html(email, esc, up=""):
    tp = "".join(f'<label class="pc-t"><input type="checkbox" name="t" value="{z}"><span><span class="zh">{z}</span><span class="en">{e}</span></span></label>'
                 for z, e in TOPICS)
    return f"""
  <section class="blk" id="postcard">
    <div class="bh"><h2><span class="zh">寄張明信片給我</span><span class="en">Send me a postcard</span></h2></div>
    <form class="pc" id="pcForm" data-to="{esc(email)}" data-ep="{esc(FORM_ENDPOINT)}">
      <div class="pc-l">
        <p class="pc-msg"><span class="zh">想聊工作機會、約杯咖啡，或只是想認識一下，都歡迎寫給我，我會回信。</span>
          <span class="en">A job, a coffee, or just saying hello. Write me a line and I'll write back.</span></p>
        <p class="pc-sig">— Celine</p>
      </div>
      <div class="pc-r">
        <div class="pc-stamp" aria-hidden="true"><img src="{up}img/icon-180.png" alt="" width="54" height="54"><span>TAIWAN</span></div>
        <div class="pc-pm" aria-hidden="true"><b>2026</b><span>CELINE.FU</span></div>
        <p class="pc-q"><span class="zh">想找我聊什麼？（可以複選）</span><span class="en">What would you like to talk about?</span></p>
        <div class="pc-ts">{tp}</div>
        <label class="pc-f"><span class="zh">寫幾句話給我</span><span class="en">A few lines</span><textarea name="m" rows="3" required></textarea></label>
        <label class="pc-f"><span>From</span><input name="n" autocomplete="name" required></label>
        <label class="pc-f"><span class="zh">回信地址（Email）</span><span class="en">Reply-to email</span><input name="e" type="email" autocomplete="email"></label>
        <button class="pc-go" type="submit"><span class="zh">✉ 投進郵筒</span><span class="en">✉ Drop it in the mailbox</span></button>
        <p class="pc-ok" id="pcOk" aria-live="polite"></p>
      </div>
    </form>
  </section>
<style>
.pc{{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0;padding:26px;background:var(--card);border-radius:6px;
  border:10px solid transparent;border-image:repeating-linear-gradient(-45deg,#d9534f 0 12px,transparent 12px 20px,#3d6fd6 20px 32px,transparent 32px 40px) 10;
  box-shadow:0 1px 0 var(--line)}}
.pc-l{{padding:6px 26px 6px 6px;border-right:1px dashed var(--rule);display:flex;flex-direction:column;justify-content:center}}
.pc-msg{{margin:0;font-family:var(--serif);font-size:19px;line-height:1.9;color:var(--ink)}}
.pc-sig{{margin:18px 0 0;align-self:flex-end;font-family:var(--serif);font-style:italic;color:#d9534f;font-size:20px}}
.pc-r{{position:relative;padding:6px 6px 6px 26px;display:flex;flex-direction:column;gap:12px}}
.pc-stamp{{position:absolute;top:0;right:0;width:74px;padding:8px 8px 4px;background:#f6d54a;display:flex;flex-direction:column;align-items:center;gap:2px;
  outline:2px dotted #f6d54a;outline-offset:2px;transform:rotate(3deg)}}
.pc-stamp img{{border-radius:50%}}.pc-stamp span{{font:600 9px/1 monospace;letter-spacing:.1em;color:#15140f}}
.pc-pm{{position:absolute;top:22px;right:62px;width:70px;height:70px;border:2px solid var(--muted);border-radius:50%;display:flex;flex-direction:column;
  align-items:center;justify-content:center;color:var(--muted);transform:rotate(-12deg);opacity:.75;pointer-events:none}}
.pc-pm b{{font-size:16px}}.pc-pm span{{font:9px monospace;letter-spacing:.08em}}
.pc-q{{margin:84px 0 0;font-size:14px;font-weight:600}}
.pc-ts{{display:flex;flex-wrap:wrap;gap:8px}}
.pc-t input{{position:absolute;opacity:0;pointer-events:none}}
.pc-t>span{{display:inline-block;padding:6px 13px;border:1px solid var(--rule);border-radius:999px;font-size:13px;cursor:pointer;user-select:none}}
.pc-t input:checked+span{{background:var(--ink);color:var(--page);border-color:var(--ink)}}
.pc-t input:focus-visible+span{{outline:2px solid var(--gold)}}
.pc-f{{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}}
.pc-f input,.pc-f textarea{{font:inherit;font-size:15px;color:var(--ink);background:transparent;border:0;border-bottom:1px solid var(--rule);padding:6px 2px;resize:vertical}}
.pc-f input:focus,.pc-f textarea:focus{{outline:0;border-bottom-color:var(--gold)}}
.pc-go{{align-self:flex-start;font:inherit;font-size:14px;font-weight:600;height:42px;padding:0 20px;border:0;border-radius:999px;background:#d9534f;color:#fff;cursor:pointer}}
.pc-go:hover{{filter:brightness(1.07)}}
.pc-ok{{margin:0;min-height:1.3em;font-size:13px;color:var(--good)}}
@media (max-width:760px){{.pc{{grid-template-columns:1fr;padding:18px}}.pc-l{{border-right:0;border-bottom:1px dashed var(--rule);padding:0 0 18px}}.pc-r{{padding:18px 0 0}}
  .pc-msg{{font-size:17px}}.pc-stamp{{top:14px}}.pc-pm{{top:34px}}}}
</style>
<script>(function(){{
  var f=document.getElementById("pcForm"); if(!f) return;
  f.addEventListener("submit",function(ev){{
    ev.preventDefault();
    var zh=document.documentElement.dataset.lang!=="en";
    var t=[].map.call(f.querySelectorAll("input[name=t]:checked"),function(x){{return x.value;}});
    var n=f.n.value.trim(), m=f.m.value.trim(), e=f.e.value.trim();
    var subj="[明信片] "+(t.length?t.join("、"):"打聲招呼")+" — "+n;
    var body=m+"\\n\\n— "+n+(e?"\\n回信地址："+e:"")+"\\n（從 celine.fu 的明信片寄出）";
    var ok=document.getElementById("pcOk");
    if(f.dataset.ep){{
      fetch(f.dataset.ep,{{method:"POST",headers:{{"Accept":"application/json"}},body:new FormData(f)}})
        .then(function(r){{ if(!r.ok) throw 0; ok.textContent=zh?"寄出去了，謝謝你！":"Sent. Thank you!"; f.reset(); }})
        .catch(function(){{ location.href="mailto:"+f.dataset.to+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body); }});
      return;
    }}
    location.href="mailto:"+f.dataset.to+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
    ok.textContent=zh?"已經幫你開好寄信視窗，按送出就寄到了。":"Your mail app should open with the card filled in. Just hit send.";
  }});
}})();</script>"""
