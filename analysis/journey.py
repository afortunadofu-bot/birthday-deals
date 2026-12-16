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


# ── 關於我：一堆可以抓起來的貼紙 ───────────────────────────────
# 每一張都有出處：補充資料 PDF 的「專長與能力」、作品集、畢冊那頁
TRAITS = [
    ("活動企劃", "Event planning", "#f6d54a", "pill"), ("拉贊助", "Sponsorship", "#f3c9b6", "dot"),
    ("專案管理", "Project management", "#8fd3a8", "pill"), ("比價議價", "Negotiation", "#b9c8f5", "dot"),
    ("寫程式", "Coding", "#c9b6f3", "pill"), ("做網站", "Building sites", "#8fd3a8", "pill"),
    ("數據分析", "Data analysis", "#9fb8f0", "pill"), ("攝影", "Photography", "#f3c9b6", "dot"),
    ("平面設計", "Graphic design", "#f6d54a", "dot"), ("行銷文案", "Copywriting", "#f2a0b8", "pill"),
    ("跨領域", "Cross-disciplinary", "#f3c9b6", "dot"), ("AI 應用", "Applied AI", "#f2a0b8", "pill"),
    ("音樂祭", "Music festivals", "#9fb8f0", "dot"), ("玻璃工藝", "Glass craft", "#d9f0e2", "dot"),
    ("夜貓子", "Night owl", "#efe9f9", "dot"), ("免運獵人", "Free-shipping hunter", "#f6d54a", "dot"),
    ("Threads 海巡", "Threads lurker", "#e8eef9", "dot"), ("經濟系", "Economics", "#f08a5d", "pill"),
]


def traits_html(bi):
    tags = "".join(
        f'<span class="tr tr-{s}" style="--b:{c}">{bi({"zh": z, "en": e})}</span>' for z, e, c, s in TRAITS)
    return f"""
    <div class="trs-w"><div class="trs" id="trs" aria-label="特質貼紙">{tags}</div>
      <p class="trs-n"><button type="button" id="trsShake"><span class="zh">搖一搖</span><span class="en">Shake</span></button>
      <span class="zh">貼紙可以抓起來丟。</span><span class="en">Grab a sticker and toss it.</span></p></div>
<style>
.trs-w{{grid-column:1/-1;margin-top:8px}}
.trs{{position:relative;height:340px;border:1.5px solid var(--ink);border-radius:18px;overflow:hidden;touch-action:none;
  background:var(--card) radial-gradient(circle,var(--rule) 1px,transparent 1.5px) 0 0/22px 22px}}
.tr{{position:absolute;left:0;top:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;color:#15140f;
  background:var(--b);cursor:grab;user-select:none;-webkit-user-select:none;box-shadow:0 2px 0 rgba(0,0,0,.18);will-change:transform;
  transition:transform .7s cubic-bezier(.3,1.25,.5,1)}}
.tr.drag{{cursor:grabbing;transition:none;z-index:9;box-shadow:0 10px 22px rgba(0,0,0,.25)}}
.tr-pill{{height:56px;padding:0 24px;border-radius:999px;font-size:18px;border:2px solid rgba(0,0,0,.55)}}
.tr-dot{{width:104px;height:104px;padding:10px;border-radius:50%;font-size:16px;line-height:1.25;border:2px dashed rgba(0,0,0,.5)}}
.trs-n{{display:flex;gap:12px;align-items:center;margin:10px 0 0;font-size:12.5px;color:var(--muted)}}
.trs-n button{{font:inherit;font-size:12.5px;padding:4px 12px;border:1px solid var(--rule);border-radius:999px;background:transparent;color:var(--ink);cursor:pointer}}
@media (max-width:620px){{.trs{{height:400px}}.tr-pill{{height:40px;font-size:14px;padding:0 15px}}.tr-dot{{width:70px;height:70px;font-size:12.5px}}}}
html[data-lang=en] .tr-dot{{font-size:13px;line-height:1.15}}
@media (prefers-reduced-motion:reduce){{.tr{{transition:none}}}}
</style>
<script>(function(){{
  var box=document.getElementById("trs"); if(!box) return;
  var els=[].slice.call(box.querySelectorAll(".tr")), st=[];
  function place(anim){{
    var W=box.clientWidth, H=box.clientHeight, put=[];
    els.slice().sort(function(){{return Math.random()-.5;}}).forEach(function(el){{
      var w=el.offsetWidth, h=el.offsetHeight, best=null;
      for(var k=0;k<14;k++){{
        var x=Math.random()*(W-w), y=H-h;
        for(var g=0;g<60;g++){{ var hit=put.some(function(p){{return x<p.x+p.w-12&&x+w-12>p.x&&y<p.y+p.h-12&&y+h-12>p.y;}}); if(!hit) break; y-=10; }}
        if(!best||y>best.y) best={{x:x,y:Math.max(0,y)}};
      }}
      var r=(Math.random()-.5)*(el.classList.contains("tr-pill")?70:40);
      put.push({{x:best.x,y:best.y,w:w,h:h}});
      var s={{el:el,x:best.x,y:best.y,r:r}}; st[els.indexOf(el)]=s;
      if(anim){{ el.style.transition="none"; el.style.transform="translate("+best.x+"px,"+(-h-40-Math.random()*200)+"px) rotate("+r+"deg)"; el.offsetWidth; el.style.transition=""; }}
      el.style.transform="translate("+best.x+"px,"+best.y+"px) rotate("+r+"deg)";
    }});
  }}
  var seen=false;
  new IntersectionObserver(function(es,o){{ if(es[0].isIntersecting&&!seen){{ seen=true; place(true); o.disconnect(); }} }},{{threshold:.25}}).observe(box);
  place(false);
  document.getElementById("trsShake").addEventListener("click",function(){{place(true);}});
  var cur=null, ox=0, oy=0, lx=0, ly=0, vx=0, vy=0;
  box.addEventListener("pointerdown",function(e){{
    var el=e.target.closest(".tr"); if(!el) return;
    cur=st[els.indexOf(el)]; el.classList.add("drag"); el.setPointerCapture(e.pointerId);
    var b=box.getBoundingClientRect(); ox=e.clientX-b.left-cur.x; oy=e.clientY-b.top-cur.y; lx=e.clientX; ly=e.clientY; vx=vy=0;
  }});
  box.addEventListener("pointermove",function(e){{
    if(!cur) return; var b=box.getBoundingClientRect();
    vx=e.clientX-lx; vy=e.clientY-ly; lx=e.clientX; ly=e.clientY;
    cur.x=e.clientX-b.left-ox; cur.y=e.clientY-b.top-oy; cur.r+=vx*.4;
    cur.el.style.transform="translate("+cur.x+"px,"+cur.y+"px) rotate("+cur.r+"deg)";
  }});
  function up(){{
    if(!cur) return; var el=cur.el, W=box.clientWidth, H=box.clientHeight;
    el.classList.remove("drag");
    cur.x=Math.min(Math.max(0,cur.x+vx*8),W-el.offsetWidth); cur.y=Math.min(Math.max(0,cur.y+vy*8+60),H-el.offsetHeight);
    el.style.transform="translate("+cur.x+"px,"+cur.y+"px) rotate("+cur.r+"deg)"; cur=null;
  }}
  box.addEventListener("pointerup",up); box.addEventListener("pointercancel",up);
}})();</script>"""


# ── 辦過的活動：票根卡片 ──────────────────────────────────────
EVENTS = ["act-meichu", "act-meichu-run", "act-techart", "act-play", "act-playweek", "act-camp", "act-econnight",
          "act-camp4", "club-lanyang", "vol-charlie", "vol-permaculture", "vol-fengshen", "vol-nuit", "act-illinois"]
EVENT_NAME = {"club-lanyang": ("蘭陽校友會「蘭陽周」", "Lanyang Week, Yilan alumni association")}
LEAD = ("總召", "召集人", "主要策劃", "統籌", "長", "活動策畫", "籌辦")
MON = ["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]


def events_html(bi, esc):
    en = json.loads((PRIV / "archive_en.json").read_text(encoding="utf-8"))
    roles = en.get("_roles", {})
    rows = {x["id"]: x for x in _all_rows()}
    evs = [rows[i] for i in EVENTS if i in rows]
    evs.sort(key=lambda x: (x["開始"] or "0"), reverse=True)
    lead = sum(1 for x in evs if any(k in x["角色"] for k in LEAD))
    cards = ""
    for x in evs:
        a = x["開始"] or ""
        yr, mo = a[:4], (MON[int(a[5:7])] if len(a) >= 7 else "")
        nz, ne = EVENT_NAME.get(x["id"], (x["名稱"], en.get(x["id"], {}).get("n") or x["名稱"]))
        r0 = x["角色"].split(" · ")[0]
        stamp = {"zh": r0, "en": roles.get(x["角色"], r0).split(" · ")[0]}
        is_lead = any(k in x["角色"] for k in LEAD)
        cards += (f'<li class="tk{" tk-lead" if is_lead else ""}"><div class="tk-s"><b>{esc(yr) or "—"}</b><span>{mo}</span></div>'
                  f'<div class="tk-b"><p class="tk-n">{bi({"zh": nz, "en": ne})}</p>'
                  + (f'<p class="tk-res">{bi({"zh": x["成果"], "en": en.get(x["id"], {}).get("r") or x["成果"]})}</p>' if x["成果"] else "")
                  + f'<span class="tk-st">{bi(stamp)}</span></div></li>')
    return f"""
  <section class="blk" id="events">
    <div class="bh"><h2><span class="zh">辦過的活動</span><span class="en">Events I've worked on</span></h2>
      <p class="bn"><span class="zh">精選 {len(evs)} 場，其中 {lead} 場是我當幹部或帶頭的。</span>
        <span class="en">{len(evs)} picks; on {lead} of them I was a lead or officer.</span></p></div>
    <ul class="tks">{cards}</ul>
  </section>
<style>
.tks{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
.tk{{position:relative;display:grid;grid-template-columns:96px 1fr;min-height:118px;background:var(--card);border:1.5px solid var(--ink);border-radius:14px;
  box-shadow:0 3px 0 var(--rule)}}
.tk::before,.tk::after{{content:"";position:absolute;left:84px;width:24px;height:24px;border-radius:50%;background:var(--page);border:1.5px solid var(--ink)}}
.tk::before{{top:-13px;clip-path:inset(50% 0 0 0)}}.tk::after{{bottom:-13px;clip-path:inset(0 0 50% 0)}}
.tk-s{{display:flex;flex-direction:column;align-items:center;justify-content:center;border-right:2px dashed var(--rule);padding:10px 6px}}
.tk-s b{{font-size:30px;line-height:1;font-weight:800;letter-spacing:-.02em}}.tk-s span{{margin-top:6px;font-size:12px;letter-spacing:.16em;color:var(--muted)}}
.tk-b{{position:relative;padding:18px 18px 46px 22px}}
.tk-n{{margin:0;font-weight:700;font-size:16.5px;line-height:1.45}}
.tk-res{{margin:6px 0 0;font-size:13px;color:var(--ink-2)}}
.tk-st{{position:absolute;right:14px;bottom:12px;padding:3px 12px;border:2px solid #e0714f;border-radius:6px;color:#e0714f;font-weight:700;font-size:13.5px;
  transform:rotate(-6deg);background:var(--card)}}
.tk:not(.tk-lead) .tk-st{{border-color:var(--muted);color:var(--muted)}}
@media (max-width:760px){{.tks{{grid-template-columns:1fr}}.tk{{grid-template-columns:84px 1fr}}.tk::before,.tk::after{{left:72px}}.tk-s b{{font-size:26px}}}}
</style>"""


def _all_rows():
    from openpyxl import load_workbook
    ws = load_workbook(XLSX, data_only=True, read_only=True)["總表"]
    it = ws.iter_rows(values_only=True)
    head = [str(h).split("（")[0] for h in next(it)]
    for r in it:
        x = {h: ("" if v is None else str(v).strip()) for h, v in zip(head, r)}
        if x.get("id") and x.get("公開") == "是":
            yield x
