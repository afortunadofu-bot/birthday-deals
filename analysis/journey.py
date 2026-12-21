"""首頁「大學時期」時間軸（預設收起）＋「約杯咖啡」點單。

時間軸的資料來源跟私人作品庫一樣是 履歷/作品總表.xlsx：
只取「時期＝大學」「公開＝是」的列，照年份由新到舊排，上面一排分類可以篩。
英文從 履歷/archive_en.json 來（跟作品庫共用）。

明信片沒有後端：按「投進郵筒」會開寄信程式，主旨和內文已經填好。
以後要改成不離開網頁就送出，把 FORM_ENDPOINT 設成 Formspree 之類的網址即可。
"""
import re
import json
from pathlib import Path

PRIV = Path("C:/Users/user/Desktop/工作/9私/履歷")
XLSX = PRIV / "作品總表.xlsx"
# 訪客吊牌存在作品集自己的 Supabase 專案 celine-fu（2026-12-17 從壽星日搬出來）；public.portfolio_tags，anon 只能讀未隱藏的、只能新增；publishable key 本來就是公開值
TAGS_URL = "https://lwihahcedssmhampedqa.supabase.co"
TAGS_KEY = "sb_publishable_qO4zIrcbZ4mha1M5tqKJjw_A4gqoPpp"
FORM_ENDPOINT = ""  # 空字串＝用 mailto

KINDS = [  # 總表的類別、網頁上顯示的中文、英文、顏色
    ("學業", "學業", "Education", "#c9a46a"),
    ("獲獎與競賽", "比賽與獲獎", "Competitions", "#e0ad3a"),
    ("活動與社團", "社團與活動", "Clubs and events", "#8fa7d6"),
    ("志工與服務", "志工", "Volunteering", "#8fbf9f"),
    ("寫作與編輯", "寫作", "Writing", "#c49ad1"),
    ("設計與攝影", "設計與攝影", "Design and photo", "#d98f6f"),
]
KIND_ZH = {k: z for k, z, _, _ in KINDS}
KIND_EN = {k: e for k, _, e, _ in KINDS}
KIND_C = {k: c for k, _, _, c in KINDS}

# 她 2026-12-17：伊利諾那場先不要放公開頁（總表維持「是」，vault 照放）
NOT_PUBLIC = {"act-illinois", "job-tutor", "act-computex", "comp-esun"}  # 不進大學時間軸：家教、玉山銀行競賽只放私人頁；COMPUTEX 是畢業後的工作，只放活動卡（2026-12-18）


def _rows():
    from openpyxl import load_workbook
    ws = load_workbook(XLSX, data_only=True, read_only=True)["總表"]
    it = ws.iter_rows(values_only=True)
    head = [str(h).split("（")[0] for h in next(it)]
    for r in it:
        x = {h: ("" if v is None else str(v).strip()) for h, v in zip(head, r)}
        if x.get("id") and x.get("公開") == "是" and x.get("時期") == "大學" and x.get("類別") in KIND_C and x["id"] not in NOT_PUBLIC:
            yield x


def journey_html(bi, esc):
    en = json.loads((PRIV / "archive_en.json").read_text(encoding="utf-8"))
    roles = en.get("_roles", {})
    items = []
    for x in _rows():
        e = en.get(x["id"], {})
        a, b = x["開始"], x["結束"]
        yr = (a or b)[:4]
        per = f"{a[:4]}–{b[:4]}" if a and b and a[:4] != b[:4] else yr
        if x["id"] == "edu-nthu":
            yr, per = "2025", "2021–2025"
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
    bar = ""
    for k, kz, ke, c in KINDS:
        n = sum(1 for i in items if i["k"] == k)
        if n:
            chips.append(f'<button type="button" class="jy-c" data-k="{k}" style="--c:{c}">'
                         f'<span class="zh">{kz}</span><span class="en">{ke}</span><i>{n}</i></button>')
            bar += f'<i style="--c:{c};flex:{n}" title="{kz} {n}"></i>'

    def li(i):
        sub = (f'<span class="jy-r"> — {bi(i["r"])}</span>' if i["r"] else "")
        more = ""
        if i["d"] or i["res"]:
            more = '<small class="jy-d">' + (bi(i["d"]) if i["d"] else "") + (
                (" " if i["d"] else "") + f'<b>{bi(i["res"])}</b>' if i["res"] else "") + "</small>"
        return (f'<li data-k="{i["k"]}" style="--c:{KIND_C[i["k"]]}"><span class="jy-dot" aria-hidden="true"></span>'
                f'<div><p class="jy-n">{bi(i["n"])}{sub}</p>'
                f'<p class="jy-m">{esc(i["per"])}<span class="jy-k"><span class="zh">{KIND_ZH[i["k"]]}</span><span class="en">{KIND_EN[i["k"]]}</span></span></p>'
                f'{more}</div></li>')

    body = "".join(
        f'<div class="jy-g"><p class="jy-y">{y if y else "<span class=zh>大學期間</span><span class=en>Undated</span>"}</p>'
        f'<ul>{"".join(li(i) for i in g)}</ul></div>' for y, g in groups)

    return f"""
    <details class="jy-w">
      <summary>
        <span class="jy-hd">
          <span class="jy-kk">NTHU · 2021–2025</span>
          <h3 class="jy-t"><span class="zh">課堂之外</span><span class="en">Outside the classroom</span></h3>
          <span class="jy-sub"><span class="zh">四年裡的社團、比賽和志工，一共 {len(items)} 件。</span><span class="en">Clubs, competitions and volunteering over four years: {len(items)} in all.</span></span>
          <span class="jy-bar" aria-hidden="true">{bar}</span>
        </span>
        <span class="jy-tog" aria-hidden="true"></span>
        <span class="sr"><span class="zh">展開或收起</span><span class="en">Show or hide</span></span>
      </summary>
      <div class="jy-body">
        <div class="jy-cs" role="group" aria-label="篩選">{"".join(chips)}</div>
        <div class="jy">{body}</div>
      </div>
    </details>
<style>
.jy-w>summary{{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto;align-items:center;gap:24px;padding:26px 0}}
.jy-w>summary::-webkit-details-marker{{display:none}}
.jy-hd{{display:flex;flex-direction:column;gap:8px;min-width:0}}
.jy-kk{{font:500 11.5px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;color:var(--gold)}}
.jy-t{{margin:0;font-family:var(--serif);font-weight:900;font-size:clamp(24px,2.6vw,32px);line-height:1.2;color:var(--cream)}}
.jy-sub{{font-size:14px;color:var(--dim)}}
.jy-bar{{display:flex;gap:3px;height:6px;max-width:420px;margin-top:6px}}
.jy-bar i{{display:block;background:var(--c);border-radius:1px;transform-origin:left;transition:transform .9s cubic-bezier(.2,.8,.2,1)}}
.mo .jy-w:not(.mo-in) .jy-bar i{{transform:scaleX(0)}}
.jy-tog{{position:relative;flex:none;width:48px;height:48px;border:1px solid #5a5446;border-radius:50%;transition:background .25s,border-color .25s,transform .35s cubic-bezier(.3,1.4,.5,1)}}
.jy-tog::before,.jy-tog::after{{content:"";position:absolute;left:50%;top:50%;width:16px;height:1.5px;margin:-.75px 0 0 -8px;background:var(--cream)}}
.jy-tog::after{{transform:rotate(90deg)}}
.jy-w>summary:hover .jy-tog{{border-color:var(--gold);background:rgba(224,173,58,.12)}}
.jy-w[open] .jy-tog{{transform:rotate(45deg);border-color:var(--gold)}}
.jy-w>summary:focus-visible{{outline:2px solid var(--gold);outline-offset:6px}}
.sr{{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}
.jy-w[open] .jy-body{{animation:jyIn .5s cubic-bezier(.2,.8,.2,1)}}
@keyframes jyIn{{from{{opacity:0;transform:translateY(-8px)}}}}
.jy-cs{{display:flex;flex-wrap:wrap;gap:4px 22px;margin:0 0 8px;padding:14px 0;border-top:1px solid #3a372f;border-bottom:1px solid #3a372f}}
.jy-c{{font:inherit;font-size:13.5px;display:inline-flex;align-items:baseline;gap:7px;padding:4px 0;border:0;border-bottom:1.5px solid transparent;background:none;color:var(--dim);cursor:pointer;transition:color .2s,border-color .2s}}
.jy-c::before{{content:"";align-self:center;width:6px;height:6px;border-radius:50%;background:var(--c,var(--gold))}}
.jy-c[data-k=all]::before{{display:none}}
.jy-c i{{font:500 10.5px "IBM Plex Mono",monospace;font-style:normal;color:#7d776a}}
.jy-c:hover{{color:var(--cream)}}
.jy-c.on{{color:var(--cream);border-bottom-color:var(--c,var(--gold))}}.jy-c.on i{{color:var(--gold)}}
.jy-g{{display:grid;grid-template-columns:110px 1fr;gap:18px;padding:22px 0;border-top:1px solid #2c2a23}}.jy-g:first-child{{border-top:0}}
.jy-g[hidden]{{display:none}}
.jy-y{{margin:0;font-family:"Archivo Black",sans-serif;font-size:30px;line-height:1;color:transparent;-webkit-text-stroke:1px var(--gold)}}
.jy-y .zh,.jy-y .en{{font-size:16px}}
.jy ul{{list-style:none;margin:0;padding:0;display:grid;gap:14px}}
.jy li{{display:grid;grid-template-columns:10px 1fr;gap:12px}}.jy li[hidden]{{display:none}}
.jy-dot{{width:8px;height:8px;border-radius:50%;background:var(--c);margin-top:8px}}
.jy-n{{margin:0;font-weight:600;color:var(--cream);line-height:1.5}}.jy-r{{font-weight:400;color:var(--dim)}}
.jy-m{{margin:2px 0 0;font-size:12.5px;color:var(--dim);display:flex;gap:10px}}.jy-k{{color:var(--c)}}
.jy-d{{display:block;margin-top:4px;font-size:13px;line-height:1.65;color:#cfc9bb}}.jy-d b{{color:var(--gold);font-weight:500}}
@media (max-width:620px){{.jy-g{{grid-template-columns:1fr;gap:10px}}.jy-y{{font-size:26px}}.jy-w>summary{{gap:14px;padding:20px 0}}.jy-tog{{width:40px;height:40px}}}}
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


# 價錢是梗（她 2026-12-21：數字更亂碼點、要有趣有梗）：9527 華安、1314 一生一世、666 很順、87 不能再高了、65 一杯美式、0.5 五毛
TOPICS = [("工作機會", "A job opportunity", "9,527"), ("接案", "Freelance work", "1,314"), ("找我辦活動", "Running an event", "666"),
          ("找我當顧問", "Advising", "1,999"), ("合作", "Working together", "168"), ("演講或分享", "A talk or workshop", "87"),
          ("約咖啡聊聊", "A coffee chat", "65"), ("其他想法", "Something else", "0.5")]


def postcard_html(email, esc, up=""):
    tp = "".join(f'<label class="pc-t"><input type="checkbox" name="t" value="{z}"><span class="pc-box" aria-hidden="true"></span>'
                 f'<span class="pc-tn"><span class="zh">{z}</span><span class="en">{e}</span></span><span class="pc-dots" aria-hidden="true"></span><span class="pc-qty" data-p="{pr.replace(",", "")}">${pr}</span></label>'
                 for z, e, pr in TOPICS)
    return f"""
  <div class="pc-w" id="postcard">
      <div class="pc-p"><form class="pc" id="pcForm" data-to="{esc(email)}" data-ep="{esc(FORM_ENDPOINT)}">
        <p class="pc-hd"><b>CELINE.FU</b><span class="zh">點單</span><span class="en">ORDER</span></p>
        <p class="pc-no" aria-hidden="true"><span>TABLE 01</span><span id="pcDate">2026</span></p>
        <fieldset class="pc-ts"><legend><span class="zh">想聊什麼？可以勾好幾個</span><span class="en">What to talk about</span></legend>{tp}</fieldset>
        <p class="pc-tip"><span class="zh">勾一個想聊的。</span><span class="en">Tick one.</span></p>
        <div class="pc-more" id="pcMore">
        <label class="pc-f"><span class="zh">備註</span><span class="en">Notes</span><textarea name="m" rows="2" required></textarea></label>
        <label class="pc-f pc-in"><span class="zh">稱呼</span><span class="en">Name</span><input name="n" autocomplete="name" required></label>
        <label class="pc-f pc-in"><span>Email</span><input name="e" type="email" autocomplete="email"></label>
        <p class="pc-sum"><span class="zh">小計</span><span class="en">Subtotal</span><span class="pc-dots" aria-hidden="true"></span><b id="pcSum">$0</b></p>
        <p class="pc-fp"><span class="zh">＊實際收費：請我喝一杯咖啡</span><span class="en">* Actual price: one coffee</span></p>
        <button class="pc-go" type="submit"><span class="zh">送出點單</span><span class="en">Place order</span></button>
        </div>
        <p class="pc-ok" id="pcOk" aria-live="polite"></p>
        <p class="pc-bc" aria-hidden="true"><i></i><span>THANK YOU · 謝謝光臨</span><em class="pc-bye">In case I don't see you, good afternoon, good evening, and good night.</em></p>
      </form></div>
  </div>
<style>
.pc-w{{display:grid;grid-template-columns:1fr minmax(320px,400px);gap:56px;align-items:center}}
.pc-msg{{margin:0;font-family:var(--serif);font-weight:900;font-size:clamp(22px,2.4vw,30px);line-height:1.6;color:var(--ink)}}
.pc-sig{{margin:16px 0 0;font-family:"IBM Plex Mono",monospace;color:var(--gold-d);font-size:15px}}
.pc-p{{filter:drop-shadow(0 14px 22px rgba(0,0,0,.18)) drop-shadow(0 0 1px rgba(0,0,0,.35));transform:rotate(1.2deg)}}
.pc{{--pp:#fffdf7;position:relative;margin:0;padding:26px 26px 34px;background:var(--pp);color:#15140f;font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:13px;
  
  -webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/14px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/14px 100%}}
.pc-hd{{margin:0;display:flex;justify-content:center;align-items:baseline;gap:10px}}
.pc-hd b{{font-family:"Archivo Black",sans-serif;font-size:22px;letter-spacing:.02em}}.pc-hd span{{font-size:12px;letter-spacing:.2em}}
.pc-no{{display:flex;justify-content:space-between;margin:10px 0 0;padding-bottom:12px;border-bottom:1.5px dashed #15140f;font-size:11.5px;letter-spacing:.08em;color:#6b6556}}
.pc-ts{{border:0;margin:0;padding:14px 0 10px;border-bottom:1.5px dashed #15140f}}
.pc-ts legend{{padding:0;margin-bottom:8px;font-size:11.5px;color:#6b6556}}
.pc-t{{position:relative;display:flex;align-items:center;gap:10px;padding:5px 0;cursor:pointer}}
.pc-t input{{position:absolute;opacity:0;pointer-events:none}}
.pc-box{{flex:none;width:14px;height:14px;border:1.5px solid #15140f;display:grid;place-items:center}}
.pc-t input:checked~.pc-box{{background:#15140f}}.pc-t input:checked~.pc-box::after{{content:"";width:6px;height:6px;background:#e0ad3a}}
.pc-t input:focus-visible~.pc-box{{outline:2px solid #e0ad3a;outline-offset:2px}}
.pc-dots{{flex:1;min-width:16px;border-bottom:1.5px dotted #b9b2a2;transform:translateY(-3px)}}
.pc-qty{{color:#b9b2a2}}.pc-t input:checked~.pc-qty{{color:#15140f;font-weight:600}}
.pc-f{{display:flex;flex-direction:column;gap:4px;margin-top:12px;font-size:11.5px;color:#6b6556}}
.pc-in{{flex-direction:row;align-items:baseline;gap:10px}}.pc-in>span{{flex:none;width:4.5em}}
.pc-f input,.pc-f textarea{{font:inherit;font-size:14px;color:#15140f;background:transparent;border:0;border-bottom:1.5px solid #d9d2c2;padding:5px 2px;resize:vertical;width:100%}}
.pc-f textarea{{border:1.5px solid #d9d2c2;padding:8px}}
.pc-f input:focus,.pc-f textarea:focus{{outline:0;border-color:#15140f}}
.pc-sum{{display:flex;align-items:baseline;gap:10px;margin:16px 0 0;padding-top:12px;border-top:1.5px dashed #15140f;font-weight:600}}
.pc-sum b{{font-family:"Archivo Black",sans-serif;font-size:18px}}.pc-fp{{margin:4px 0 0;text-align:right;font-size:10.5px;color:#6b6556}}
.pc-go{{display:block;width:100%;margin-top:16px;height:46px;font:600 14px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;border:0;background:#15140f;color:#e0ad3a;cursor:pointer}}
.pc-go:hover{{background:#2b2920}}
.pc-ok{{margin:8px 0 0;min-height:1.3em;font-size:12px;color:#3f7a4f}}.pc-ok a,.pc-cp{{color:#15140f;font:inherit;font-weight:700;text-decoration:underline;text-decoration-color:#e0ad3a;text-underline-offset:3px;background:none;border:0;padding:0;cursor:pointer}}
.pc-bc{{margin:6px 0 0;text-align:center;font-size:10.5px;letter-spacing:.14em;color:#6b6556}}
.pc-bc i{{display:block;height:34px;margin:0 auto 6px;width:78%;
  background:repeating-linear-gradient(90deg,#15140f 0 2px,transparent 2px 4px,#15140f 4px 5px,transparent 5px 8px,#15140f 8px 11px,transparent 11px 12px,#15140f 12px 13px,transparent 13px 17px)}}
.pc-w{{display:block}}
.pc-more{{max-height:0;overflow:hidden;opacity:0;visibility:hidden;transition:max-height .5s ease,opacity .35s,visibility 0s .5s}}
.pc.has .pc-more{{max-height:640px;opacity:1;visibility:visible;transition:max-height .5s ease,opacity .35s}}
.pc.has .pc-tip{{display:none}}
.pc-tip{{margin:12px 0 0;font-size:12px;color:#6b6556;text-align:center}}
.pc-bye{{display:block;margin-top:6px;font-style:italic;font-size:11px;letter-spacing:0;text-transform:none;color:#6b6556}}
@media (max-width:820px){{.pc-p{{transform:none}}}}
/* 手機：點單壓短，選項排兩欄、拿掉桌號和條碼 */
@media (max-width:620px){{.pc{{padding:18px 16px 26px}}.pc-no,.pc-bc i{{display:none}}.pc-hd b{{font-size:19px}}
  .pc-ts{{display:grid;grid-template-columns:1fr 1fr;column-gap:10px;padding:10px 0 8px}}.pc-ts legend{{grid-column:1/-1}}
  .pc-t{{padding:4px 0;gap:7px;font-size:12.5px}}.pc-dots,.pc-qty{{display:none}}
  .pc-f{{margin-top:9px}}.pc-f textarea{{min-height:58px}}.pc-sum{{margin-top:12px;padding-top:9px}}.pc-go{{height:42px;margin-top:12px}}.pc-bc{{margin-top:8px}}}}
</style>
<script>(function(){{
  var f=document.getElementById("pcForm"); if(!f) return;
  // 小計＝勾的那幾項價錢加起來（嵐 2026-12-21：小計要有錢）
  var sum=document.getElementById("pcSum");
  f.addEventListener("change",function(){{ var ck=f.querySelectorAll("input[name=t]:checked"), tot=0; [].forEach.call(ck,function(x){{ tot+=parseFloat(x.parentNode.querySelector(".pc-qty").dataset.p)||0; }}); f.classList.toggle("has", ck.length>0); if(sum) sum.textContent="$"+tot.toLocaleString("en-US",{{maximumFractionDigits:1}}); }});
  var d=new Date(), dd=document.getElementById("pcDate"); if(dd) dd.textContent=d.getFullYear()+"."+("0"+(d.getMonth()+1)).slice(-2)+"."+("0"+d.getDate()).slice(-2);
  f.addEventListener("submit",function(ev){{
    ev.preventDefault();
    var zh=document.documentElement.dataset.lang!=="en";
    var t=[].map.call(f.querySelectorAll("input[name=t]:checked"),function(x){{return x.value;}});
    var n=f.n.value.trim(), m=f.m.value.trim(), e=f.e.value.trim();
    var subj="[約咖啡] "+(t.length?t.join("、"):"打聲招呼")+" — "+n;
    var body=m+"\\n\\n— "+n+(e?"\\n回信地址："+e:"")+"\\n（從 celine.fu 的點單寄出）";
    var ok=document.getElementById("pcOk");
    if(f.dataset.ep){{
      fetch(f.dataset.ep,{{method:"POST",headers:{{"Accept":"application/json"}},body:new FormData(f)}})
        .then(function(r){{ if(!r.ok) throw 0; ok.textContent=zh?"收到點單了，謝謝你！":"Order received. Thank you!"; f.reset(); }})
        .catch(function(){{ location.href="mailto:"+f.dataset.to+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body); }});
      return;
    }}
    var mt="mailto:"+f.dataset.to+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
    // 電腦多半沒設定郵件程式，mailto 按了沒反應（嵐 2026-12-21：電腦版送不出來）→ 電腦上給 Gmail 網頁版、郵件程式、複製三條路
    if(matchMedia("(pointer:fine)").matches){{
      var gm="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(f.dataset.to)+"&su="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
      ok.innerHTML=(zh?"選一個寄出去：":"Pick how to send it: ")+'<a href="'+gm+'" target="_blank" rel="noopener">'+(zh?"用 Gmail 寄":"Gmail")+'</a> · <a href="'+mt+'">'+(zh?"用電腦的郵件程式":"Mail app")+'</a> · <button type="button" class="pc-cp">'+(zh?"複製內容":"Copy text")+'</button>';
      var cp=ok.querySelector(".pc-cp"); cp.addEventListener("click",function(){{ var t=f.dataset.to+"\\n"+subj+"\\n\\n"+body; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){{ cp.textContent=zh?"已複製，貼到信裡寄給 "+f.dataset.to:"Copied. Paste it into an email to "+f.dataset.to; }},function(){{ cp.textContent=f.dataset.to; }}); }});
      return;
    }}
    location.href=mt;
    ok.textContent=zh?"寄信視窗打開了，按送出就寄到。":"Your mail app should open with the slip filled in. Just hit send.";
  }});
}})();</script>"""


# ── 關於我：一堆可以抓起來的貼紙 ───────────────────────────────
# 每一張都有出處：補充資料 PDF 的「專長與能力」、作品集、畢冊那頁
TRAITS = [  # (中文, English, 款式 c=奶油 g=金 k=黑, 大小 l/m/s)
    ("活動企劃", "Event planning", "k", "l"), ("拉贊助", "Sponsorship", "g", "m"),
    ("專案管理", "Project management", "c", "l"), ("比價議價", "Negotiation", "c", "m"),
    ("寫程式", "Coding", "g", "l"), ("做網站", "Building sites", "c", "m"),
    ("數據分析", "Data analysis", "k", "l"), ("攝影", "Photography", "c", "s"),
    ("平面設計", "Graphic design", "c", "m"), ("行銷文案", "Copywriting", "g", "m"),
    ("跨領域", "Cross-disciplinary", "c", "s"), ("AI 應用", "Applied AI", "k", "m"),
    ("音樂祭", "Music festivals", "g", "s"),
    ("夜貓子", "Night owl", "k", "s"),
    ("Threads 海巡", "Threads lurker", "c", "s"), ("經濟系", "Economics", "g", "m"),
]

# 訪客貼的吊牌：她看過信、同意公開的才放這裡 (中文, English 或空字串, 顏色 c/g/k)
VISITOR_TAGS = []


def traits_html(bi):
    tags = "".join(
        f'<span class="tr tr-{c} tr-{z2}"><i>{i + 1:02d}</i>{bi({"zh": z, "en": e})}</span>'
        for i, (z, e, c, z2) in enumerate(TRAITS)) + "".join(
        f'<span class="tr tr-v tr-s"><i><span class="zh">訪</span><span class="en">G</span></i>{bi({"zh": z, "en": e or z})}</span>' for z, e, c in VISITOR_TAGS)
    return f"""
    <div class="trs-w"><div class="trs" id="trs" aria-label="特質吊牌" data-api="{TAGS_URL}" data-key="{TAGS_KEY}">{tags}</div>
      <p class="trs-n"><button type="button" id="trsShake"><span class="zh">再倒一次</span><span class="en">Pour again</span></button>
      <span class="zh">會閃的那些是同色又靠在一起的，點一下就消掉。不閃的，拖去貼同色的。</span><span class="en">Flashing tags are touching their own colour: tap to clear them. Drag the others next to a matching colour.</span></p>
      <p class="trs-got" id="trsGot" aria-live="polite"></p>
      <form class="trs-add" id="trsAdd" autocomplete="off"><label for="trsIn"><span class="zh">你覺得我還有什麼特質？貼一張上去，大家都看得到（訪客貼的是紅色，紅的碰在一起也能消）</span><span class="en">What else am I like? Add a tag everyone can see (visitor tags are red, and red ones clear together too)</span></label>
        <div class="trs-ar"><input id="trsIn" name="t" maxlength="10" required placeholder="例如：很會排行程">
        <button type="submit"><span class="zh">貼上去</span><span class="en">Add</span></button></div>
        <p class="trs-ok" id="trsOk" aria-live="polite"></p></form>
      <p class="trs-mine" id="trsMine" hidden></p></div>
<style>
.trs-w{{grid-column:1/-1;margin-top:8px}}
.trs-w:not(.played) .trs-add{{display:none}}.trs-w.played .trs-add{{animation:trsIn .45s ease both}}@keyframes trsIn{{from{{opacity:0;transform:translateY(8px)}}}}
.trs{{position:relative;height:300px;transition:height .4s;border-radius:4px;overflow:hidden;touch-action:pan-y;background-color:#15140f;
  background-image:linear-gradient(rgba(224,173,58,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(224,173,58,.09) 1px,transparent 1px);background-size:28px 28px}}
.tr{{position:absolute;left:0;top:0;display:flex;align-items:center;gap:8px;padding:0 16px 0 30px;font-weight:700;white-space:nowrap;
  clip-path:polygon(14px 0,100% 0,100% 100%,14px 100%,0 50%);cursor:grab;user-select:none;-webkit-user-select:none;will-change:transform;touch-action:none}}
.tr::before{{content:"";position:absolute;left:13px;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:#15140f}}
.tr i{{font:500 10px/1 "IBM Plex Mono",monospace;font-style:normal;opacity:.55;letter-spacing:.04em}}
.tr-c{{background:#f3efe6;color:#15140f}}.tr-g{{background:#e0ad3a;color:#15140f}}
.tr-k{{background:#2e2b23;color:#f3efe6;box-shadow:inset 0 0 0 1.5px #e0ad3a}}.tr-k::before{{background:#15140f}}
.tr-l{{height:52px;font-size:19px}}.tr-m{{height:44px;font-size:16px}}.tr-s{{height:36px;font-size:13.5px;padding-left:26px}}
.tr.drag{{cursor:grabbing;z-index:9;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5))}}
.tr.tr-v{{background:#c9563f;color:#fff6ea}}.tr.tr-v::before{{background:#15140f}}.tr-v i{{color:#ffd9c9;opacity:1;font-weight:700}}
.trs-add{{margin-top:14px;padding-top:12px;border-top:1px dashed var(--rule)}}.trs-add>label{{display:block;font-weight:700;font-size:14px;margin-bottom:8px}}
.trs-ar{{display:flex;gap:8px;align-items:center;flex-wrap:wrap}}.trs-ar input[type=text],#trsIn{{flex:1 1 160px;min-width:0;height:38px;padding:0 12px;border:1.5px solid var(--ink);border-radius:6px;background:var(--card);color:var(--ink);font:inherit}}
.trs-cl{{display:flex;gap:6px}}.trs-cl label{{cursor:pointer}}.trs-cl input{{position:absolute;opacity:0;width:1px;height:1px}}.trs-cl i{{display:block;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--ink)}}
.trs-cl i.tr-c{{background:#f3efe6}}.trs-cl i.tr-g{{background:#e0ad3a}}.trs-cl i.tr-k{{background:#2e2b23}}.trs-cl input:checked+i{{box-shadow:0 0 0 3px var(--page),0 0 0 5px var(--ink)}}.trs-cl input:focus-visible+i{{outline:2px solid var(--gold);outline-offset:4px}}
.trs-ar button{{height:38px;padding:0 16px;border:0;border-radius:6px;background:var(--ink);color:var(--page);font-weight:700;cursor:pointer}}
.trs-ok{{margin:8px 0 0;font-size:13px;color:var(--muted)}}
.trs-mine{{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0 0;font-size:12.5px}}.trs-mh{{color:var(--muted);margin-right:4px}}.trs-ad{{flex-basis:100%;margin-top:6px;color:#c9563f;font-weight:700}}
.trs-mc{{display:inline-flex;align-items:center;gap:2px;padding:2px 4px 2px 10px;border-radius:999px;background:#c9563f;color:#fff6ea}}
.trs-x{{width:22px;height:22px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:15px;line-height:1;cursor:pointer}}.trs-x:hover{{background:rgba(0,0,0,.2)}}.trs-x:disabled{{opacity:.4}}.trs-ok a{{color:var(--ink);font-weight:700}}
.trs-n{{display:flex;gap:12px;align-items:center;margin:10px 0 0;font-size:12.5px;color:var(--muted)}}
.trs-n button{{font:500 12px "IBM Plex Mono",monospace;padding:5px 12px;border:1px solid var(--ink);border-radius:0;background:transparent;color:var(--ink);cursor:pointer}}
.trs-n button:hover{{background:var(--ink);color:var(--page)}}
.tr.can{{animation:trCan 1.1s ease-in-out infinite;cursor:pointer}}.tr.can::before{{background:#d8452f;animation:trDot 1.1s ease-in-out infinite}}
@keyframes trCan{{50%{{filter:brightness(1.18) saturate(1.15)}}}}@keyframes trDot{{50%{{transform:scale(1.7)}}}}
.trs-tip{{position:absolute;z-index:11;pointer-events:none;transform:translate(-50%,-100%);background:#f3efe6;color:#15140f;font-size:12px;font-weight:600;padding:6px 11px;border-radius:4px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.35);animation:trsTip 3.4s ease-out forwards}}@keyframes trsTip{{0%{{opacity:0;transform:translate(-50%,-80%)}}8%,82%{{opacity:1;transform:translate(-50%,-100%)}}100%{{opacity:0;transform:translate(-50%,-130%)}}}}
.trs-sc{{margin-left:auto;font:600 12px "IBM Plex Mono",monospace;color:var(--gold-d)}}
.tr.pop{{transition:transform .32s cubic-bezier(.5,-.6,.6,1),opacity .32s;opacity:0;pointer-events:none}}
.trs-got{{margin:10px 0 0;font-size:13.5px;line-height:1.9;color:var(--ink-2);min-height:1.9em}}
.trs-got b{{color:var(--gold-d);font-weight:700;margin-right:6px}}
.trs-got span.t{{display:inline-block;margin:0 6px 4px 0;padding:1px 9px;border:1px solid var(--line);border-radius:999px;font-size:12.5px}}
.trs-vis{{display:block;margin-top:12px;padding:12px 14px;border-radius:10px;background:rgba(201,86,63,.08);border:1px solid rgba(201,86,63,.28)}}.trs-vis b{{display:block;color:#c9563f;margin-bottom:6px}}.trs-got span.tv{{background:#c9563f;color:#fff6ea;border-color:#c9563f}}
.trs-boom{{position:absolute;pointer-events:none;font:800 15px var(--sans);color:#e0ad3a;animation:trsUp .8s ease-out forwards;z-index:10}}
@keyframes trsUp{{to{{transform:translateY(-34px);opacity:0}}}}
@media (max-width:620px){{.trs{{height:300px}}.tr{{gap:5px;padding:0 10px 0 22px;clip-path:polygon(10px 0,100% 0,100% 100%,10px 100%,0 50%)}}.tr::before{{left:9px;width:6px;height:6px;margin-top:-3px}}.tr i{{font-size:8.5px}}.tr-l{{height:34px;font-size:14px}}.tr-m{{height:30px;font-size:12.5px}}.tr-s{{height:26px;font-size:11.5px;padding-left:20px}}}}
</style>
<script>(function(){{
  // 吊牌：簡單的 2D 物理（重力、牆、互相堆疊），抓起來丟會飛、點一下會跳
  var box=document.getElementById("trs"); if(!box) return;
  // 她 2026-12-17：開始玩吊牌之後，才跳出「你覺得我還有什麼特質？」
  // 她 2026-12-18：玩兩下吊牌才跳出來
  var nPlay=0; function played(f){{ var w=box.parentNode; nPlay++; if(w&&(f||nPlay>=2)&&!w.classList.contains("played")) w.classList.add("played"); }}
  box.addEventListener("pointerdown",function(e){{ if(e.target.closest(".tr")) played(); }});
  var shk=document.getElementById("trsShake"); if(shk) shk.addEventListener("click",function(){{ played(); }});
  function mk(t,c,w){{ var el=document.createElement("span"); el.className="tr tr-v tr-s"; var i=document.createElement("i"); i.innerHTML=(w==="訪")?'<span class="zh">訪</span><span class="en">G</span>':'<span class="zh">你</span><span class="en">U</span>'; el.appendChild(i); el.appendChild(document.createTextNode(t)); box.appendChild(el); return el; }}
  var mine=[]; try{{ mine=JSON.parse(localStorage.getItem("cf-tags")||"[]"); }}catch(_){{}} mine.forEach(function(m){{ mk(m.t,m.c).dataset.mine=m.t; }});
  var els=[].slice.call(box.querySelectorAll(".tr")), B=[], W=0, H=0, raf=0, drag=null, seen=false;
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size(){{
    W=box.clientWidth; var nar=W<500, pad=nar?10:16, gap=nar?6:10, rw=pad, rows=1, rh=0;
    els.forEach(function(el){{ var w=el.offsetWidth; rh=Math.max(rh,el.offsetHeight); if(rw+w+pad>W){{ rows++; rw=pad; }} rw+=w+gap; }});
    H=Math.round(pad*2+rows*(rh+(nar?3:6))+(nar?36:60)); box.style.height=H+"px";
    // 框變矮或變窄時，已經停好的吊牌一起收回框內
    B.forEach(function(b){{ var ch=false; if(b.y+b.h>H){{ b.y=H-b.h; ch=true; }} if(b.x+b.w>W){{ b.x=Math.max(0,W-b.w); ch=true; }} if(ch) draw(b); }});
    if(seen&&!still&&B.length) go();
  }}
  function body(el){{ return {{el:el,w:el.offsetWidth,h:el.offsetHeight,x:0,y:0,vx:0,vy:0,r:0,rest:(Math.random()-.5)*4,c:(" "+el.className+" ").match(/ tr-([cgkv]) /)[1]}}; }}
  function draw(b){{ b.el.style.transform="translate3d("+b.x.toFixed(1)+"px,"+b.y.toFixed(1)+"px,0) rotate("+b.r.toFixed(2)+"deg)"; }}
  function tidy(){{
    // 不動的版本：從底部一層層排好
    var nar=W<500, pad=nar?10:16, gap=nar?6:10, x=pad, y=H-pad, rowH=0, order=B.slice().sort(function(){{return Math.random()-.5;}});
    order.forEach(function(b){{ if(x+b.w+pad>W){{ x=pad; y-=rowH+6; rowH=0; }} b.x=x; b.y=y-b.h; b.r=b.rest; rowH=Math.max(rowH,b.h); x+=b.w+gap; draw(b); }});
  }}
  // 字型載入後吊牌會變寬：倒之前重量一次，免得一開始就有一半卡在框外
  function remeasure(){{ size(); ALL.forEach(function(b){{ b.w=b.el.offsetWidth; b.h=b.el.offsetHeight; b.x=Math.max(0,Math.min(b.x,W-b.w)); }}); }}
  function pour(){{
    remeasure();
    B.forEach(function(b,i){{ b.x=16+Math.random()*Math.max(1,W-b.w-32); b.y=-b.h-40-i*38-Math.random()*30; b.vx=(Math.random()-.5)*160; b.vy=0; b.r=(Math.random()-.5)*16; draw(b); }});
    go();
  }}
  function go(){{ if(!raf&&!still){{ last=0; raf=requestAnimationFrame(tick); }} }}
  var last=0, G=2400;
  function tick(t){{
    var dt=last?Math.min((t-last)/1000,1/30):1/60; last=t; var moving=!!drag, n=3, h=dt/n;
    for(var s=0;s<n;s++){{
      B.forEach(function(b){{
        if(b===drag) return;
        b.vy+=G*h; b.x+=b.vx*h; b.y+=b.vy*h;
        if(b.y+b.h>H){{ b.y=H-b.h; b.vy=b.vy>220?-b.vy*.3:0; b.vx*=.86; }}
        if(b.x<0){{ b.x=0; b.vx=Math.abs(b.vx)*.45; }}
        if(b.x+b.w>W){{ b.x=W-b.w; b.vx=-Math.abs(b.vx)*.45; }}
        if(b.y<-400){{ b.y=-400; b.vy=0; }}
      }});
      for(var i=0;i<B.length;i++) for(var j=i+1;j<B.length;j++){{
        var a=B[i], c=B[j], ox=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x), oy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);
        if(ox<=0||oy<=0) continue;
        var ka=a===drag?0:1, kc=c===drag?0:1; if(!ka&&!kc) continue; var k=ka+kc;
        if(oy<ox){{
          var top=a.y<c.y?a:c, bot=top===a?c:a, kt=top===drag?0:1, kb=bot===drag?0:1;
          top.y-=oy*kt/(kt+kb); bot.y+=oy*kb/(kt+kb);
          if(kt&&top.vy>bot.vy) {{ top.vy=bot.vy*(kb?1:1); }}
          if(kb&&bot.vy<top.vy) bot.vy=top.vy;
          var mx=(top.vx+bot.vx)/2; if(kt) top.vx+= (mx-top.vx)*.12; if(kb) bot.vx+=(mx-bot.vx)*.12;
          if(bot.y+bot.h>H){{ var d=bot.y+bot.h-H; bot.y-=d; if(kt) top.y-=d; }}
        }} else {{
          var l=a.x<c.x?a:c, r=l===a?c:a, kl=l===drag?0:1, kr=r===drag?0:1;
          l.x-=ox*kl/(kl+kr); r.x+=ox*kr/(kl+kr);
          var rv=l.vx-r.vx; if(rv>0){{ if(kl) l.vx-=rv*.6*kl/(kl+kr)*2; if(kr) r.vx+=rv*.6*kr/(kl+kr)*2; }}
        }}
      }}
    }}
    B.forEach(function(b){{
      var target=b===drag?Math.max(-12,Math.min(12,b.vx*.02)):(Math.abs(b.vy)>30||Math.abs(b.vx)>30?Math.max(-10,Math.min(10,b.vx*.015)):b.rest);
      b.r+=(target-b.r)*(b===drag?.25:.12);
      if(b!==drag&&(Math.abs(b.vx)>4||Math.abs(b.vy)>4||Math.abs(target-b.r)>.2)) moving=true;
      if(b!==drag&&Math.abs(b.vx)<4) b.vx=0;
      draw(b);
    }});
    // 疊太高、有吊牌卡在框外：滑回整齊排好的位置，全部看得到
    if(!moving&&!drag&&B.length&&Math.min.apply(null,B.map(function(b){{return b.y;}}))<0){{
      B.forEach(function(b){{ b.el.style.transition="transform .55s cubic-bezier(.3,1.3,.5,1)"; }}); tidy();
      setTimeout(function(){{ B.forEach(function(b){{ b.el.style.transition=""; }}); }},600);
    }}
    raf=moving?requestAnimationFrame(tick):0; if(!raf) mark();
  }}
  var ALL=[], got=[], gotEl=document.getElementById("trsGot"), zhOn=function(){{return document.documentElement.dataset.lang!=="en";}};
  function init(){{ size(); ALL=els.map(body); B=ALL.slice(); tidy(); mark();
    var n=document.querySelector(".trs-n"); if(n){{ scEl=document.createElement("span"); scEl.className="trs-sc"; scEl.textContent="0 pts"; n.appendChild(scEl); }} }}
  function revive(){{ size(); got=[]; sc=0; if(scEl) scEl.textContent="0 pts"; listGot(); B=ALL.slice(); B.forEach(function(b){{ b.el.classList.remove("pop"); b.el.style.opacity=""; }}); }}
  function name(b){{ var z=b.el.querySelector(":scope>.zh"), e=b.el.querySelector(":scope>.en"), t=z?z.textContent:b.el.lastChild.textContent; return [t, e?e.textContent:t, b.c]; }}
  function listGot(){{
    if(!gotEl) return; if(!got.length){{ gotEl.innerHTML=""; return; }}
    var done=got.length===ALL.length;
    gotEl.innerHTML='<b><span class="zh">'+(done?"全部消完了！":"已消掉 "+got.length+" / "+ALL.length)+'</span><span class="en">'+(done?"All cleared!":"Cleared "+got.length+" / "+ALL.length)+'</span></b>'+
      (done?got.filter(function(n){{ return n[2]!=="v"; }}):got).map(chip).join("");
    // 她 2026-12-17：全部消完時，別人貼給我的標籤另外列一區
    var vis=done?got.filter(function(n){{ return n[2]==="v"; }}):[];
    if(vis.length) gotEl.innerHTML+='<span class="trs-vis"><b><span class="zh">別人貼給我的 · '+vis.length+'</span><span class="en">Left by visitors · '+vis.length+'</span></b>'+vis.map(chip).join("")+'</span>';
  }}
  function esc(t){{ return String(t).replace(/[&<>"]/g,function(m){{ return {{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}}[m]; }}); }}
  function chip(n){{ return '<span class="t'+(n[2]==="v"?" tv":"")+'"><span class="zh">'+esc(n[0])+'</span><span class="en">'+esc(n[1])+'</span></span>'; }}
  var sc=0, scEl=null, tipT=0;
  function mark(){{ var seenB=[]; B.forEach(function(b){{ b.el.classList.remove("can"); }});
    var any=false; B.forEach(function(b){{ if(seenB.indexOf(b)>=0) return; var g=group(b); g.forEach(function(x){{ seenB.push(x); }}); var solo=g.length<2&&!B.some(function(o){{ return o!==b&&o.c===b.c; }}); if(g.length>1||solo){{ any=true; g.forEach(function(x){{ x.el.classList.add("can"); }}); }} }});
    if(!any&&B.length&&got.length&&gotEl&&!gotEl.querySelector(".none")) gotEl.insertAdjacentHTML("afterbegin",'<b class="none"><span class="zh">沒有能消的了，拖同色的靠在一起，或按「再倒一次」。</span><span class="en">Nothing left to clear. Drag matching colours together, or pour again.</span></b><br>'); }}
  function tip(b,z,e){{ var now=Date.now(); if(now-tipT<3000) return; tipT=now; var f=document.createElement("span"); f.className="trs-tip"; f.innerHTML='<span class="zh">'+z+'</span><span class="en">'+e+'</span>'; f.style.left=(b.x+b.w/2)+"px"; f.style.top=Math.max(24,b.y)+"px"; box.appendChild(f); setTimeout(function(){{ f.remove(); }},3400); }}
  function touch(a,b){{ var t=8; return a.x<b.x+b.w+t&&b.x<a.x+a.w+t&&a.y<b.y+b.h+t&&b.y<a.y+a.h+t; }}
  function group(s){{ var g=[s], q=[s]; while(q.length){{ var x=q.pop(); B.forEach(function(o){{ if(o.c===s.c&&g.indexOf(o)<0&&touch(x,o)){{ g.push(o); q.push(o); }} }}); }} return g; }}
  function pop(s){{
    var g=group(s);
    var mates=B.filter(function(o){{ return o!==s&&o.c===s.c; }}).length;
    if(g.length<2&&!mates){{ g=[s]; }} else
    if(g.length<2){{ tip(s,"要兩個同色碰在一起才會消","Needs a same-colour neighbour"); s.vy=-620-Math.random()*200; s.vx=(Math.random()-.5)*240; go(); return; }}
    var gain=g.length>1?g.length*(g.length-1)*10:5; sc+=gain; if(scEl) scEl.textContent=sc+" pts";
    g.forEach(function(b){{ b.el.classList.add("pop"); b.el.style.transform+=" scale(1.4)"; got.push(name(b)); }});
    B=B.filter(function(b){{ return g.indexOf(b)<0; }});
    var f=document.createElement("span"); f.className="trs-boom"; f.textContent="+"+gain; f.style.left=(s.x+s.w/2)+"px"; f.style.top=s.y+"px"; box.appendChild(f); setTimeout(function(){{ f.remove(); }},900);
    listGot(); go(); if(still) mark();
  }}
  init();
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){{ remeasure(); if(!seen||still) tidy(); else go(); }});
  new IntersectionObserver(function(es,o){{ if(es[0].isIntersecting&&!seen){{ seen=true; o.disconnect(); if(!still) pour(); }} }},{{threshold:.3}}).observe(box);
  document.getElementById("trsShake").addEventListener("click",function(){{ revive(); if(still) tidy(); else pour(); }});
  var rz=0; addEventListener("resize",function(){{ clearTimeout(rz); rz=setTimeout(function(){{ if(box.clientWidth!==W){{ size(); B.forEach(function(b){{ b.x=Math.min(b.x,W-b.w); }}); still?tidy():go(); }} }},200); }});
  // 拖曳：手指／滑鼠跟著走，放開時帶著最後的速度飛出去
  var ox=0, oy=0, hist=[], downAt=0, moved=0;
  box.addEventListener("pointerdown",function(e){{
    var el=e.target.closest(".tr"); if(!el) return; if(still){{ var sb=ALL[els.indexOf(el)]; if(B.indexOf(sb)>=0) pop(sb); return; }} e.preventDefault();
    drag=ALL[els.indexOf(el)]; if(B.indexOf(drag)<0){{ drag=null; return; }} el.classList.add("drag"); el.setPointerCapture(e.pointerId);
    var r=box.getBoundingClientRect(); ox=e.clientX-r.left-drag.x; oy=e.clientY-r.top-drag.y;
    hist=[[e.timeStamp,e.clientX,e.clientY]]; downAt=e.timeStamp; moved=0; drag.vx=drag.vy=0; go();
  }});
  box.addEventListener("pointermove",function(e){{
    if(!drag) return; var r=box.getBoundingClientRect();
    var nx=Math.max(-20,Math.min(W-drag.w+20,e.clientX-r.left-ox)), ny=Math.max(-drag.h,Math.min(H-drag.h,e.clientY-r.top-oy));
    moved+=Math.abs(nx-drag.x)+Math.abs(ny-drag.y); drag.x=nx; drag.y=ny;
    hist.push([e.timeStamp,e.clientX,e.clientY]); while(hist.length>2&&e.timeStamp-hist[0][0]>90) hist.shift();
    var h0=hist[0], dtm=Math.max(16,e.timeStamp-h0[0]); drag.vx=(e.clientX-h0[1])/dtm*1000; drag.vy=(e.clientY-h0[2])/dtm*1000;
    go();
  }});
  function up(e){{
    if(!drag) return; var b=drag; drag=null; b.el.classList.remove("drag");
    if(e&&e.timeStamp-hist[hist.length-1][0]>80){{ b.vx=0; b.vy=0; }}
    if(moved<4){{ b.vx=0; b.vy=0; pop(b); return; }}
    b.vx=Math.max(-2600,Math.min(2600,b.vx)); b.vy=Math.max(-2600,Math.min(2600,b.vy)); go();
  }}
  box.addEventListener("pointerup",up); box.addEventListener("pointercancel",up); box.addEventListener("lostpointercapture",up);
  function drop(t,c,w){{ var el=mk(t,c,w); els.push(el); var b=body(el); ALL.push(b); B.push(b); size();
    b.x=16+Math.random()*Math.max(1,W-b.w-32); b.y=-b.h-20-Math.random()*120; draw(b); if(still){{ tidy(); mark(); }} else if(seen) go(); return b; }}
  var API=box.dataset.api, KEY=box.dataset.key, H0={{apikey:KEY,Authorization:"Bearer "+KEY}}, srv=[];
  function J(o){{ return Object.assign({{"Content-Type":"application/json"}},H0,o||{{}}); }}
  function rpc(fn,args){{ return fetch(API+"/rest/v1/rpc/"+fn,{{method:"POST",headers:J(),referrerPolicy:"no-referrer",body:JSON.stringify(args)}}).then(function(r){{ return r.ok?r.json():false; }}).catch(function(){{ return false; }}); }}
  // 從框裡拿掉一張（物理清單一起清）
  function rm(el){{ var i=els.indexOf(el); if(i<0){{ if(el) el.remove(); return; }} var b=ALL[i]; els.splice(i,1); ALL.splice(i,1); B=B.filter(function(x){{ return x!==b; }}); el.remove(); size(); if(still) tidy(); else go(); mark(); }}
  if(API&&KEY) fetch(API+"/rest/v1/portfolio_tags?select=id,label,color&order=id.desc&limit=30",{{headers:H0,referrerPolicy:"no-referrer"}})
    .then(function(r){{ return r.ok?r.json():[]; }}).then(function(a){{ var n=document.getElementById("trsCnt");
      a.forEach(function(x){{ if(!/^[cgk]$/.test(x.color)) return; var m=mine.filter(function(m){{ return m.t===x.label; }})[0]; if(m){{ if(!m.id) m.id=x.id; return; }} var b=drop(String(x.label).slice(0,10),x.color,"訪"); srv.push({{id:x.id,t:x.label,el:b.el}}); }});
      if(n&&a.length) n.textContent=a.length; listMine(); }}).catch(function(){{}});
  // 她 2026-12-21（嵐的回饋）：貼的人可以刪掉自己貼的；管理員可以刪任何一張
  var mineEl=document.getElementById("trsMine"), admin="";
  function del(t,go2){{ return '<button type="button" class="trs-x" data-'+go2+'="'+t+'" aria-label="刪掉">×</button>'; }}
  function listMine(){{
    if(!mineEl) return; var h="";
    if(mine.length) h+='<span class="trs-mh"><span class="zh">你貼的</span><span class="en">Yours</span></span>'+mine.map(function(m,i){{ return '<span class="trs-mc">'+esc(m.t)+del(i,"mi")+'</span>'; }}).join("");
    if(admin){{ h+='<span class="trs-mh trs-ad"><span class="zh">管理：訪客吊牌</span><span class="en">Admin: visitor tags</span></span>'+(srv.length?srv.map(function(x,i){{ return '<span class="trs-mc">'+esc(x.t)+del(i,"si")+'</span>'; }}).join(""):'<span class="trs-mc">—</span>'); }}
    mineEl.innerHTML=h; mineEl.hidden=!h;
  }}
  function save(){{ try{{ localStorage.setItem("cf-tags",JSON.stringify(mine.map(function(m){{ return {{t:m.t,c:m.c,id:m.id,k:m.k}}; }}).slice(-12))); }}catch(_){{}} }}
  if(mineEl) mineEl.addEventListener("click",function(e){{
    var bt=e.target.closest(".trs-x"); if(!bt) return; var ok=document.getElementById("trsOk");
    if(bt.dataset.mi!=null){{ var m=mine[+bt.dataset.mi]; if(!m) return; bt.disabled=true;
      var p=(API&&KEY&&m.id&&m.k)?rpc("portfolio_tag_remove",{{p_id:m.id,p_token:m.k}}):Promise.resolve(null);
      p.then(function(r){{ rm(m._el); mine.splice(mine.indexOf(m),1); save(); listMine();
        if(ok) ok.innerHTML=r===true?'<span class="zh">刪掉了，其他人也看不到了。</span><span class="en">Removed for everyone.</span>':'<span class="zh">從你這邊拿掉了。這張是舊的，其他人那邊要等我手動撤。</span><span class="en">Removed on your side. Older tags are cleared by hand for everyone else.</span>'; }});
    }} else if(bt.dataset.si!=null){{ var x=srv[+bt.dataset.si]; if(!x) return; bt.disabled=true;
      rpc("portfolio_tag_admin_remove",{{p_id:x.id,p_pass:admin}}).then(function(r){{ if(r===true){{ rm(x.el); srv.splice(srv.indexOf(x),1); }} else bt.disabled=false; listMine(); }}); }}
  }});
  // 管理員：網址加 #tags-admin，輸入暗號（暗號只在這個分頁記著，關掉就忘）
  function askAdmin(){{ if(!API||!KEY||location.hash!=="#tags-admin") return; var pw=""; try{{ pw=sessionStorage.getItem("cf-adm")||""; }}catch(_){{}}
    if(!pw) pw=prompt("吊牌管理暗號")||""; if(!pw) return;
    rpc("portfolio_admin_ok",{{p_pass:pw}}).then(function(r){{ if(r===true){{ admin=pw; try{{ sessionStorage.setItem("cf-adm",pw); }}catch(_){{}} box.parentNode.classList.add("played"); listMine(); box.scrollIntoView({{block:"center"}}); }} else {{ try{{ sessionStorage.removeItem("cf-adm"); }}catch(_){{}} alert("暗號不對"); }} }}); }}
  addEventListener("hashchange",askAdmin); setTimeout(askAdmin,600);
  mine.forEach(function(m){{ m._el=els.filter(function(el){{ return el.dataset.mine===m.t; }})[0]; }}); listMine();
  var fa=document.getElementById("trsAdd");
  if(fa) fa.addEventListener("submit",function(e){{
    e.preventDefault(); var t=fa.t.value.replace(/\s+/g," ").trim().slice(0,10), c="c", ok=document.getElementById("trsOk"); if(!t) return;
    if(/https?:|www\.|\.(com|tw|net)|@/i.test(t)){{ ok.innerHTML='<span class="zh">吊牌上不能放網址或帳號。</span><span class="en">No links or handles on tags.</span>'; return; }}
    var k=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()), m={{t:t,c:c,k:k}};
    m._el=drop(t,c).el; m._el.dataset.mine=t; mine.push(m); save(); listMine();
    fa.t.value=""; ok.innerHTML='<span class="zh">貼上去了。</span><span class="en">Added.</span>';
    if(!API||!KEY) return;
    function post(withKey){{ var body={{label:t,color:c}}; if(withKey) body.owner_hash=k;
      return fetch(API+"/rest/v1/portfolio_tags?select=id",{{method:"POST",headers:J({{Prefer:"return=representation"}}),referrerPolicy:"no-referrer",body:JSON.stringify(body)}}); }}
    post(true).then(function(r){{ return r.ok?r:post(false); }})  // 資料庫還沒加刪除欄位時，退回舊的寫法
      .then(function(r){{ if(!r.ok) throw 0; return r.json().catch(function(){{ return []; }}); }})
      .then(function(a){{ if(a&&a[0]&&a[0].id){{ m.id=a[0].id; save(); }}
        ok.innerHTML='<span class="zh">貼上去了，之後來的人也看得到。貼錯了按下面的 × 刪掉。</span><span class="en">Added. Everyone who visits will see it. Tap × below to remove it.</span>'; }})
      .catch(function(){{ ok.innerHTML='<span class="zh">貼上去了，不過現在只有你看得到（剛剛沒存成功）。</span><span class="en">Added, but only you can see it for now.</span>'; }});
  }});
}})();</script>"""


# ── 辦過的活動：票根卡片 ──────────────────────────────────────
EVENTS = ["act-meichu", "act-meichu-run", "act-xmas", "act-computex", "act-filmfest", "act-techart", "act-dino", "act-gradsong", "hs-grad", "hs-mv", "act-play", "act-playweek", "act-camp", "act-econnight",
          "act-camp4", "club-lanyang", "vol-charlie", "vol-permaculture", "vol-fengshen", "vol-nuit"]
EVENT_NAME = {"club-lanyang": ("蘭陽校友會「蘭陽周」", "Lanyang Week, Yilan alumni association")}
LEAD = ("總召", "召集人", "主要策劃", "統籌", "長", "活動策畫", "籌辦")
# 活動照片：自己拍的／做的設計優先，沒有就用活動新聞圖（2026-12-17 她要「盡量找網路照片」）
EVENT_IMG = {
    "act-meichu": ("img/photo/ph11.jpg", "梅竹音樂祭現場", "At the festival"),
    "act-meichu-run": ("img/photo/meichu-run.jpg", "梅竹 Cheers Fun 酒精路跑現場（梅竹工作會 IG）", "Meichu Cheers Fun run (Meichu committee IG)"),
    "act-gradsong": ("img/photo/ph06.jpg", "畢業歌 MV 劇照", "MV still"),
    "act-play": ("img/photo/ph18.jpg", "公演劇照", "Production still"),
    "act-playweek": ("img/photo/ph29.jpg", "公演週劇照", "Show week"),
    "act-camp": ("img/design/p09.jpg", "我做的獎狀和營手冊", "Certificates and handbook I made"),
    "act-camp4": ("img/design/p05.jpg", "我做的營隊粉專貼文", "Camp posts I made"),
    "act-econnight": ("img/design/p07.jpg", "經濟系學會粉專貼文", "Economics association posts"),
    "vol-charlie": ("img/design/p06.jpg", "我設計的活動海報", "The poster I designed"),
    "vol-fengshen": ("img/press/fengshen24.jpg", "2024 風神祭（蕃新聞）", "Wind Top Fest 2024 (yam news)"),
    "vol-nuit": ("img/press/nuit24.jpg", "2024 白晝之夜（蕃新聞）", "Nuit Blanche 2024 (yam news)"),
    "act-xmas": ("img/photo/ev-xmas.jpg", "2024 耶誕晚會", "Christmas party 2024"),
    "act-dino": ("img/photo/ev-dino.jpg", "恐龍賽跑現場", "On the day of the dinosaur race"),
    "vol-permaculture": ("img/photo/ev-permaculture.jpg", "樸門園區，和一起蓋的夥伴", "At the permaculture garden with the team"),
    "hs-mv": ("img/photo/ev-hsmv.jpg", "《You All Interest In》MV 畫面（YouTube 封面）", "Still from the MV (YouTube thumbnail)"),
    "act-techart": ("img/photo/ev-techart-poster.jpg", "格式塔少女講唱會海報（2025.04.11，清大蒙民偉樓）", "Gestalt Girl talk-and-concert poster (11 Apr 2025, NTHU)"),  # 她 2026-12-18 從 Dcard 指定換這張
}
EVENT_CASE = {"act-meichu": "#r-m-event", "act-meichu-sp": "#r-m-sponsor"}
# 詳情裡多放幾張現場、合照和掛名截圖，當作有參與的證明（她 2026-12-18：跟活動證明有關的合照可以放）
EVENT_MORE = {
    "act-techart": [("img/photo/ev-techart.jpg", "講唱會現場", "At the talk-and-concert")],
    "act-meichu": [("img/photo/ev-meichu-1.jpg", "梅竹賽場邊，和工作會夥伴", "Courtside with the committee"),
                   ("img/photo/ev-meichu-2.jpg", "梅竹結束後的大合照", "Group photo after Meichu"),
                   ("img/photo/ev-meichu-3.jpg", "梅竹工作會相見歡", "Committee kick-off"),
                   ("img/photo/ev-meichu-4.jpg", "排球賽場邊的清華應援", "NTHU cheering at the volleyball match"),
                   ("img/photo/ev-meichu-5.jpg", "賽場上的彩帶和應援看板", "Streamers and banners on court")],
    "vol-fengshen": [("img/photo/ev-fengshen-1.jpg", "工作人員合照", "Crew photo"),
                     ("img/photo/ev-fengshen-2.jpg", "舞台邊的風神祭燈籠", "Festival lantern by the stage"),
                     ("img/photo/ev-fengshen-3.jpg", "風神祭周邊卡", "Festival merch card"),
                     ("img/photo/ev-fengshen-4.jpg", "工作人員和演出藝人在後台合照", "Crew and a performer backstage"),
                     ("img/photo/ev-fengshen-5.jpg", "主舞台前的觀眾", "The crowd at the main stage"),
                     ("img/photo/ev-fengshen-6.jpg", "演出中的台下人潮", "The crowd mid-set")],
    "act-play": [("img/photo/ev-play-1.jpg", "謝幕合照", "Curtain-call photo")],
    "act-playweek": [("img/photo/ev-playweek-1.jpg", "劇有料神社的籤詩", "A fortune slip from the shrine")],
    "act-gradsong": [("img/photo/ev-gradsong-1.jpg", "MV 片尾名單：攝影助理（Assistant Camera）", "MV credits: Assistant Camera")],
    "act-camp": [("img/photo/ev-camp-1.jpg", "營期中，和學員", "With a camper during the camp"), ("img/photo/ev-camp-2.jpg", "報到桌的工作人員（右一是我）", "Staff at the check-in desk (me on the right)")],
    "act-camp4": [("img/photo/ev-camp4-1.jpg", "工作人員", "Camp staff")],
}

MON = ["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]


# 同一系列的活動歸成一類，排的時候錯開
EVENT_FAMILY = {"act-meichu": "meichu", "act-meichu-run": "meichu", "act-dino": "meichu",
                "act-play": "play", "act-playweek": "play", "act-camp": "camp", "act-camp4": "camp",
                "hs-grad": "lanyang", "hs-mv": "lanyang", "club-lanyang": "lanyang", "act-gradsong": "mv"}


def spread(items, key, gap=2, w=3):
    """照原本的先後挑，但下一個盡量跟上一個（再上一個）不同類，讓同類的錯開出現。"""
    left, out = list(items), []
    while left:
        recent = [key(x) for x in out[-gap:]]
        cnt = {}
        for x in left:
            cnt[key(x)] = cnt.get(key(x), 0) + 1
        ok = [x for x in left if key(x) not in recent] or \
            [x for x in left if not out or key(x) != key(out[-1])] or left
        # 越前面越優先，但剩很多張的那一類要提早消化，免得最後擠在一起
        pick = min(ok, key=lambda x: left.index(x) - w * (cnt[key(x)] - 1))
        left.remove(pick); out.append(pick)
    return out


def slides(ims, bi):
    """活動詳情的照片：一張就直接放；多張就做成一次一張、左右切換（按鈕、手指滑、鍵盤左右鍵）。"""
    if not ims:
        return ""
    figs = "".join(f'<figure><img src="{m[0]}" alt="" loading="lazy"><figcaption>{bi({"zh": m[1], "en": m[2]})}</figcaption></figure>' for m in ims)
    if len(ims) == 1:
        return f'<div class="bd-car bd-one"><div class="bd-cv">{figs}</div></div>'
    return (f'<div class="bd-car"><div class="bd-cv">{figs}</div>'
            f'<button type="button" class="bd-cb bd-cp" aria-label="上一張">‹</button><button type="button" class="bd-cb bd-cn" aria-label="下一張">›</button>'
            f'<p class="bd-cc">1 / {len(ims)}</p></div>')


def events_html(bi, esc):
    en = json.loads((PRIV / "archive_en.json").read_text(encoding="utf-8"))
    roles = en.get("_roles", {})
    rows = {x["id"]: x for x in _all_rows()}
    evs = [rows[i] for i in EVENTS if i in rows]
    evs.sort(key=lambda x: (x["開始"] or "0"), reverse=True)
    evs.sort(key=lambda x: 0 if x["id"] in EVENT_IMG else 1)  # 有照片的排前面（她 2026-12-17 要的），同組內仍照時間新到舊
    evs = spread(evs, lambda x: EVENT_FAMILY.get(x["id"], x["id"]))  # 她 2026-12-17：同類別不要連著出現
    lead = sum(1 for x in evs if any(k in x["角色"] for k in LEAD))
    cards = ""
    for k, x in enumerate(evs):
        a = x["開始"] or ""
        yr, mo = a[:4], (MON[int(a[5:7])] if len(a) >= 7 else "")
        nz, ne = EVENT_NAME.get(x["id"], (x["名稱"], en.get(x["id"], {}).get("n") or x["名稱"]))
        r0 = x["角色"].split(" · ")[0]
        stamp = {"zh": r0, "en": roles.get(x["角色"], r0).split(" · ")[0]}
        is_lead = any(k in x["角色"] for k in LEAD)
        mm = (a[5:7] if len(a) >= 7 else "")
        im = EVENT_IMG.get(x["id"])
        nm = len(EVENT_MORE.get(x["id"], []))
        ph = (f'<span class="bd-ph"><img src="{im[0]}" alt="" loading="lazy" decoding="async">' + (f'<i class="bd-pn">+{nm}</i>' if nm else "") + '</span>' if im else
              f'<span class="bd-ph bd-ph0" aria-hidden="true"><b>{esc(nz[:1])}</b><i>{esc(yr)}</i></span>')
        ee = en.get(x["id"], {})
        links = []
        for ln in (x["連結"] or "").splitlines():
            if "|" in ln:
                t, u = ln.split("|", 1)
                links.append(f'<a href="{esc(u.strip())}" target="_blank" rel="noopener">{esc(t.strip())} ↗</a>')
            elif ln.strip().startswith(("design.html", "marketing.html", "photo.html")):
                links.append(f'<a href="{esc(ln.strip())}">{bi({"zh": "相關作品", "en": "Related work"})} →</a>')
        cs = EVENT_CASE.get(x["id"])
        if cs: links.insert(0, f'<a class="bd-cs" href="{cs}" data-case="{cs[1:]}">{bi({"zh": "看完整案例：怎麼規劃、遇到什麼、結果", "en": "Full case: plan, problems, results"})} →</a>')
        def sec(kz, ke, vz, ve):
            return f'<div><dt>{bi({"zh": kz, "en": ke})}</dt><dd>{bi({"zh": vz, "en": ve or vz})}</dd></div>' if vz else ""
        det = (f'<div class="bd-x" hidden>'
               + slides([im] + list(EVENT_MORE.get(x["id"], [])) if im else [], bi)
               + f'<p class="bd-xm">{esc(yr)}{"." + mm if mm else ""} · {bi(stamp)}</p><h3>{bi({"zh": nz, "en": ne})}</h3><dl>'
               + sec("角色", "Role", x["角色"], roles.get(x["角色"], x["角色"]))
               + sec("我做了什麼", "What I did", x["做了什麼"], ee.get("d"))
               + sec("規模", "Scale", x["成果"], ee.get("r"))
               + "</dl>" + (f'<p class="bd-xl">{"".join(links)}</p>' if links else "") + "</div>")
        cards += (f'<li class="bd{" bd-lead" if is_lead else ""}{" bd-x8" if k >= 8 else ""}{" bd-x6" if k >= 6 else ""}" tabindex="0" role="button" aria-haspopup="dialog"><span class="bd-slot" aria-hidden="true"></span>'
                  f'<p class="bd-top"><b>STAFF</b><span>{esc(yr)}{"." + mm if mm else ""}</span></p>{ph}'
                  f'<p class="bd-n">{bi({"zh": nz, "en": ne})}</p>'
                  + (f'<p class="bd-res">{bi({"zh": x["成果"], "en": en.get(x["id"], {}).get("r") or x["成果"]})}</p>' if x["成果"] else "")
                  + f'<p class="bd-r"><span>ROLE</span>{bi(stamp)}<em class="bd-more">{bi({"zh": "看詳情", "en": "Details"})} +</em></p>{det}</li>')
    return f"""
  <section class="blk" id="events">
    <div class="bh"><h2><span class="zh">辦過的活動</span><span class="en">Events I've worked on</span></h2>
      <p class="bn"><span class="zh">精選 {len(evs)} 場，其中 {lead} 場是我當幹部或帶頭的。</span>
        <span class="en">{len(evs)} selected events; I held a lead or officer role in {lead}.</span></p></div>
    <p class="swipe-h" aria-hidden="true"><span class="zh">左右滑看更多 →</span><span class="en">Swipe for more →</span></p>
    <ul class="bds">{cards}</ul>
    <p class="bd-all"><button type="button" onclick="this.closest('section').classList.add('bd-open');this.parentNode.remove()"><span class="zh">看全部 {len(evs)} 場</span><span class="en">Show all {len(evs)}</span></button></p>
    <dialog class="bd-d" id="bdD" aria-label="活動詳情"><button type="button" class="bd-dx" aria-label="關閉">×</button><div class="bd-db"></div></dialog>
  </section>
<style>
.bd-pn{{position:absolute;right:8px;bottom:8px;padding:2px 8px;border-radius:10px;background:rgba(21,20,15,.78);color:#f3efe6;font-style:normal;font-size:11.5px;font-weight:700;letter-spacing:.04em}}
.bd-ph{{position:relative}}
.bd-mp{{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:10px 0 16px}}
.bd-mp a{{display:block;color:inherit;text-decoration:none}}.bd-mp img{{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;border:1px solid var(--line)}}
.bd-mp a:hover img{{border-color:var(--gold)}}.bd-mp span{{display:block;font-size:12px;line-height:1.4;color:var(--muted);margin-top:4px}}
.bds{{list-style:none;margin:0;padding:8px 0 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 18px}}
.bd{{position:relative;display:flex;flex-direction:column;padding:0 0 14px;background:var(--card);border:1.5px solid var(--ink);border-radius:12px;overflow:hidden;
  transform:rotate(var(--tilt,0deg));transition:transform .25s}}
.bd:nth-child(3n+1){{--tilt:-1.2deg}}.bd:nth-child(3n+2){{--tilt:.8deg}}.bd:hover{{--tilt:0deg;transform:translateY(-3px)}}
.bd-slot{{position:absolute;top:9px;left:50%;width:30px;height:7px;margin-left:-15px;border-radius:4px;background:var(--page);box-shadow:inset 0 0 0 1.5px var(--ink);z-index:1}}
.bd-top{{display:flex;justify-content:space-between;align-items:flex-end;margin:0;padding:26px 14px 10px;background:#15140f;color:#f3efe6}}
.bd-top b{{font-family:"Archivo Black",sans-serif;font-size:20px;letter-spacing:.04em;line-height:1}}
.bd-top span{{font:500 12px/1 "IBM Plex Mono",monospace;opacity:.8}}
.bd-lead .bd-top{{background:#e0ad3a;color:#15140f}}
.bd-n{{margin:14px 14px 0;font-family:var(--serif);font-weight:900;font-size:16.5px;line-height:1.45;color:var(--ink)}}
.bd-res{{margin:6px 14px 0;font-size:12.5px;color:var(--muted)}}
.bd-r{{margin:auto 14px 0;padding-top:12px;display:flex;flex-direction:column;gap:3px;font-weight:700;font-size:14px;color:var(--ink)}}
.bd-r>span{{font:500 10px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;color:var(--muted)}}
.bd-n+.bd-r,.bd-res+.bd-r{{border-top:1px dashed var(--rule);margin-top:14px}}
@media (max-width:1000px){{.bds{{grid-template-columns:repeat(3,minmax(0,1fr))}}}}
@media (max-width:760px){{.bds{{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}}.bd-top b{{font-size:16px}}.bd-n{{font-size:15px}}.bd-r{{font-size:13px}}}}
@media (min-width:621px){{#events:not(.bd-open) .bd-x8{{display:none}}}}@media (min-width:761px) and (max-width:1000px){{#events:not(.bd-open) .bd-x6{{display:none}}}}@media (max-width:620px){{.bd-all{{display:none}}}}
.bd-all{{text-align:center;margin:22px 0 0}}.bd-all button{{font:600 13.5px inherit;font-family:inherit;padding:10px 22px;border:1.5px solid var(--ink);border-radius:999px;background:transparent;color:var(--ink);cursor:pointer}}.bd-all button:hover{{background:var(--ink);color:var(--page)}}
.bd{{cursor:pointer}}.bd:focus-visible{{outline:2px solid var(--gold);outline-offset:3px}}
.bd-ph{{display:block;aspect-ratio:16/10;overflow:hidden;background:#15140f;border-bottom:1.5px solid var(--ink)}}
.bd-ph0{{position:relative;display:flex;align-items:center;justify-content:center;background:#1f1d17;background-image:radial-gradient(rgba(224,173,58,.18) 1px,transparent 1.5px);background-size:12px 12px}}
.bd-ph0 b{{font-family:var(--serif);font-weight:900;font-size:54px;color:#e0ad3a;line-height:1}}.bd-ph0 i{{position:absolute;right:10px;bottom:8px;font:500 11px "IBM Plex Mono",monospace;font-style:normal;color:rgba(243,239,230,.55)}}
.bd-lead .bd-ph0 b{{color:#f3efe6}}
.bd-ph img{{width:100%;height:100%;object-fit:cover;object-position:50% 25%;display:block;transition:transform .4s}}.bd:hover .bd-ph img{{transform:scale(1.05)}}
.bd-more{{font-style:normal;font:500 11px/1 "IBM Plex Mono",monospace;color:var(--gold-d);margin-top:6px}}
.bd-d{{width:min(560px,94vw);max-height:88vh;padding:0;border:1.5px solid var(--ink);border-radius:14px;background:var(--card);color:var(--ink);overflow:auto}}
.bd-d[open]{{animation:pvIn .28s cubic-bezier(.2,.9,.3,1.2)}}.bd-d::backdrop{{background:rgba(15,14,10,.55);backdrop-filter:blur(3px)}}
.bd-dx{{position:sticky;top:8px;display:block;margin:8px 8px -42px auto;width:34px;height:34px;border-radius:50%;border:1px solid var(--ink);background:var(--card);color:var(--ink);font-size:20px;line-height:1;cursor:pointer;z-index:2}}
.bd-db{{padding:0 0 22px}}.bd-db figure{{margin:0}}
.bd-car{{position:relative}}
.bd-cv{{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}}.bd-cv::-webkit-scrollbar{{display:none}}
.bd-cv figure{{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}}
.bd-cv img{{width:100%;height:min(46vh,380px);object-fit:contain;background:#15140f;display:block}}
.bd-db figcaption{{font-size:11.5px;color:var(--muted);padding:6px 22px 0;min-height:1.4em}}
.bd-cb{{position:absolute;top:calc(min(46vh,380px)/2);transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:rgba(243,239,230,.92);color:#15140f;font-size:24px;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25)}}
.bd-cp{{left:10px}}.bd-cn{{right:10px}}.bd-cb:disabled{{opacity:0;pointer-events:none}}
.bd-cc{{position:absolute;right:12px;top:10px;margin:0;padding:2px 9px;border-radius:10px;background:rgba(21,20,15,.72);color:#f3efe6;font:600 11.5px "IBM Plex Mono",monospace}}
.bd-xm{{margin:16px 22px 0;font:500 12px "IBM Plex Mono",monospace;color:var(--gold-d)}}
.bd-db>.bd-xm:first-child{{margin-top:20px}}.bd-db>.bd-xm:first-child,.bd-db>.bd-xm:first-child+h3{{padding-right:44px}}.bd-db h3{{margin:6px 22px 0;font-family:var(--serif);font-size:22px;line-height:1.35}}
.bd-db dl{{margin:14px 22px 0;display:grid;gap:12px}}.bd-db dt{{font:500 10.5px "IBM Plex Mono",monospace;letter-spacing:.12em;color:var(--muted)}}.bd-db dd{{margin:3px 0 0;font-size:15px;line-height:1.7}}
.bd-xl{{margin:16px 22px 0;display:flex;flex-direction:column;gap:8px}}.bd-xl a{{font-weight:700;color:var(--ink)}}.bd-xl .bd-cs{{background:var(--gold);color:#15140f;padding:10px 14px;border-radius:8px;text-decoration:none}}
@keyframes pvIn{{from{{transform:translateY(24px) scale(.97);opacity:0}}}}
@media (max-width:620px){{.bd-d{{width:100vw;max-width:none;box-sizing:border-box;border-left:0;border-right:0;max-height:90vh;margin:auto 0 0;border-radius:14px 14px 0 0}}}}
</style>
<script>(function(){{var d=document.getElementById("bdD");if(!d||!d.showModal)return;var b=d.querySelector(".bd-db");
function open(li){{var x=li.querySelector(".bd-x");if(!x)return;b.innerHTML=x.innerHTML;d.showModal();d.scrollTop=0;}}
document.querySelectorAll(".bds>.bd").forEach(function(li){{li.addEventListener("click",function(e){{if(e.target.closest("a"))return;if(li.closest(".bds").dataset.drag==="1")return;open(li);}});
li.addEventListener("keydown",function(e){{if(e.key==="Enter"||e.key===" "){{e.preventDefault();open(li);}}}});}});
d.querySelector(".bd-dx").addEventListener("click",function(){{d.close();}});d.addEventListener("click",function(e){{if(e.target===d)d.close();}});
// 照片輪播：按鈕、滑動、左右鍵；計數跟著捲動位置更新
function car(){{var c=b.querySelector(".bd-car:not(.bd-one)");if(!c)return;var v=c.querySelector(".bd-cv"),n=v.children.length,cc=c.querySelector(".bd-cc"),p=c.querySelector(".bd-cp"),q=c.querySelector(".bd-cn");
function at(){{return Math.round(v.scrollLeft/v.clientWidth);}}function upd(){{var i=at();cc.textContent=(i+1)+" / "+n;p.disabled=i<=0;q.disabled=i>=n-1;}}
function go(k){{v.scrollTo({{left:(at()+k)*v.clientWidth,behavior:"smooth"}});}}
p.onclick=function(){{go(-1);}};q.onclick=function(){{go(1);}};v.addEventListener("scroll",upd,{{passive:true}});upd();
d.onkeydown=function(e){{if(e.key==="ArrowRight"){{go(1);e.preventDefault();}}if(e.key==="ArrowLeft"){{go(-1);e.preventDefault();}}}};}}
var _o=d.showModal.bind(d);d.showModal=function(){{_o();car();}};
b.addEventListener("click",function(e){{var a=e.target.closest("a[data-case]");if(!a)return;e.preventDefault();d.close();var r=document.getElementById(a.dataset.case);if(r){{r.open=true;r.scrollIntoView({{behavior:"smooth",block:"start"}});}}}});}})();</script>
"""


def _all_rows():
    from openpyxl import load_workbook
    ws = load_workbook(XLSX, data_only=True, read_only=True)["總表"]
    it = ws.iter_rows(values_only=True)
    head = [str(h).split("（")[0] for h in next(it)]
    for r in it:
        x = {h: ("" if v is None else str(v).strip()) for h, v in zip(head, r)}
        if x.get("id") and x.get("公開") == "是":
            yield x


# ── 相關媒體報導：剪報卡片（2026-12-17 她要的，報導是活動本身的新聞，她確認都是她參與的那幾屆） ──
PRESS = [  # (媒體, 年, 標題（照原文）, 連結, 圖, 標籤中文, 標籤英文, 我在裡面做什麼)  圖一律用該則新聞自己的照片（她 2026-12-18）
    ("工商時報", "2024", "清交年度盛事 甲辰梅竹開賽", "https://www.ctee.com.tw/news/20240301701141-431204", "img/press/ctee-meichu24.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("清華大學新聞稿", "2024", "清交年度盛事 甲辰梅竹開賽", "https://www.nthu.edu.tw/hotNews/content/1165", "img/press/nthu-meichu24.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("聯合報", "2024", "甲辰梅竹激戰三日 陽明交大以6比4奪總錦標", "https://udn.com/news/story/6928/7806632", "img/press/udn-meichu24.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("風傳媒", "2024", "高虹安見證、雙長擊鑼宣布 清交梅竹賽正式交鋒", "https://www.storm.mg/article/5037783", "img/press/storm-meichu24.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("自由時報", "2024", "梅竹賽3/1開戰！清大校長訪選手 一起吃狐狸麵包「整頓交通」", "https://news.ltn.com.tw/news/life/breakingnews/4581499", "img/press/ltn-meichu24.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("陽明交大電子報", "2025", "乙巳梅竹七比三再奪總錦標", "https://ir.lib.nycu.edu.tw/handle/11536/164770", "img/press/nycu-meichu25.jpg",
     "梅竹音樂祭", "Meichu Music Festival", ("活動策畫 · 行銷長", "Event planning · marketing")),
    ("蕃新聞", "2024", "大型音樂活動x日式成年禮　新竹「風神祭」6/22南寮15組團體輪番接唱", "https://n.yam.com/Article/20240618461497", "img/press/yam-fengshen24.jpg",
     "風神祭", "Wind Top Fest", ("現場志工", "Volunteer crew")),
    ("The Hub News", "2024", "風神音樂祭「一站瘋神」 獨立樂團開唱南寮", "https://www.thehubnews.net/archives/401271", "img/press/hub-fengshen24.jpg",
     "風神祭", "Wind Top Fest", ("現場志工", "Volunteer crew")),
    ("蕃新聞", "2025", "新竹大型音樂盛會6/28重磅登場　風神音樂祭多組超人氣樂團嗨翻南寮", "https://n.yam.com/Article/20250623264124", "img/press/yam-fengshen25.jpg",
     "風神祭", "Wind Top Fest", ("現場志工", "Volunteer crew")),
    ("蕃新聞", "2024", "2024臺北白晝之夜活動大公開　11/2準時開啟「夜行動物派對」模式", "https://n.yam.com/Article/20241016781619", "img/press/yam-nuit24.jpg",
     "臺北白晝之夜", "Nuit Blanche Taipei", ("活動導引 · 生態講堂", "Guide · ecology talks")),
    ("中央社", "2024", "台北白晝之夜大安森林公園登場 法國動物大遊行吸睛民眾搶拍【圖輯】", "https://www.cna.com.tw/news/acul/202411020214.aspx", "img/press/cna-nuit24a.jpg",
     "臺北白晝之夜", "Nuit Blanche Taipei", ("活動導引 · 生態講堂", "Guide · ecology talks")),
    ("中央社", "2024", "白晝之夜大安森林公園登場亮點一覽 生態走讀變裝遊行玩整晚", "https://www.cna.com.tw/news/acul/202411015009.aspx", "img/press/cna-nuit24b.jpg",
     "臺北白晝之夜", "Nuit Blanche Taipei", ("活動導引 · 生態講堂", "Guide · ecology talks")),
    # 主辦單位自己的貼文（她 2026-12-17：主辦的也可以連）
    ("主辦單位 IG", "2024", "清大音樂文化發展社 × 好樂團 GoodBand 校園講唱會（2024/06/06）", "https://www.instagram.com/p/C7jXnNVvOof/", "img/press/ig-goodband.jpg",
     "好樂團講唱會", "GoodBand campus live talk", ("策劃 · 音樂文化發展社秘書", "Organiser · club secretary")),
    ("主辦單位 IG", "2024", "第十五屆人社公演《23:59》首場演出順利結束", "https://www.instagram.com/p/C40cX1vS7YA/", "img/press/ig-2359.jpg",
     "人社公演《23:59》", "Annual production 23:59", ("公關長", "Head of PR")),
]


# 英文版：媒體名稱和標題的英譯（標題原文是中文，英文版顯示譯文）
PRESS_SRC_EN = {"工商時報": "Commercial Times", "清華大學新聞稿": "NTHU press release", "聯合報": "United Daily News",
                "風傳媒": "Storm Media", "自由時報": "Liberty Times", "陽明交大電子報": "NYCU newsletter",
                "蕃新聞": "yam News", "The Hub News": "The Hub News", "中央社": "Central News Agency", "主辦單位 IG": "Organiser's Instagram"}
PRESS_T_EN = {
    "清交年度盛事 甲辰梅竹開賽": "NTHU and NYCU's big annual event: the 2024 Meichu Games begin",
    "甲辰梅竹激戰三日 陽明交大以6比4奪總錦標": "After three days of play, NYCU wins the 2024 Meichu Games 6–4",
    "高虹安見證、雙長擊鑼宣布 清交梅竹賽正式交鋒": "Mayor looks on as both presidents strike the gong: Meichu Games open",
    "梅竹賽3/1開戰！清大校長訪選手 一起吃狐狸麵包「整頓交通」": "Meichu Games start 1 March: NTHU's president visits the athletes",
    "乙巳梅竹七比三再奪總錦標": "2025 Meichu Games: NYCU wins again, 7–3",
    "大型音樂活動x日式成年禮　新竹「風神祭」6/22南寮15組團體輪番接唱": "Wind Top Fest, Hsinchu: 15 acts at Nanliao on 22 June",
    "風神音樂祭「一站瘋神」 獨立樂團開唱南寮": "Wind Top Fest brings indie bands to Nanliao",
    "新竹大型音樂盛會6/28重磅登場　風神音樂祭多組超人氣樂團嗨翻南寮": "Wind Top Fest returns to Nanliao on 28 June with popular bands",
    "2024臺北白晝之夜活動大公開　11/2準時開啟「夜行動物派對」模式": "Nuit Blanche Taipei 2024 line-up: a nocturnal-animal party on 2 November",
    "台北白晝之夜大安森林公園登場 法國動物大遊行吸睛民眾搶拍【圖輯】": "Nuit Blanche Taipei in Daan Park: a French animal parade draws crowds",
    "白晝之夜大安森林公園登場亮點一覽 生態走讀變裝遊行玩整晚": "Nuit Blanche in Daan Park: eco walks and a costume parade all night",
    "清大音樂文化發展社 × 好樂團 GoodBand 校園講唱會（2024/06/06）": "NTHU music culture club × GoodBand campus live talk (6 June 2024)",
    "第十五屆人社公演《23:59》首場演出順利結束": "The 15th humanities production 23:59 opens",
}


def press_html(esc, up=""):
    cards = ""
    for i, (src, yr, t, href, img, tz, te, (rz, re_)) in enumerate(spread(PRESS, lambda r: r[5], gap=1)):  # 同一場活動的報導錯開
        pic = (f'<img src="{up}{img}" alt="" loading="lazy">' if img else
               f'<span class="pr-np" aria-hidden="true"><b>{esc(src)}</b><i></i><i></i><i></i><i></i><i></i><i></i></span>')
        cards += (f'<a class="pr{" pr-x8" if i >= 8 else ""}{" pr-x6" if i >= 6 else ""}" href="{esc(href)}" target="_blank" rel="noopener" style="--r:{(-1.4, 1, -.6, 1.3, -1)[i % 5]}deg">'
                  f'<p class="pr-hd"><b><span class="zh">{esc(src)}</span><span class="en">{esc(PRESS_SRC_EN.get(src, src))}</span></b><span>{yr}</span></p>{pic}'
                  f'<p class="pr-t"><span class="zh">{esc(t)}</span><span class="en">{esc(PRESS_T_EN.get(t, t))}</span></p>'
                  f'<p class="pr-ln" aria-hidden="true"><i></i><i></i><i></i></p>'
                  f'<p class="pr-tg"><span># <span class="zh">{tz}</span><span class="en">{te}</span></span>'
                  f'<em><span class="zh">我：{rz}</span><span class="en">My role: {re_}</span></em></p></a>')
    return f"""
  <section class="blk" id="press">
    <div class="bh"><h2><span class="zh">相關媒體報導</span><span class="en">In the news</span></h2>
      <p class="bn"><span class="zh">新聞寫的是活動，我是那一屆的工作人員。</span>
        <span class="en">Coverage of events I worked on that year. Tap a clipping to read the original.</span></p></div>
    <p class="swipe-h" aria-hidden="true"><span class="zh">左右滑看更多 →</span><span class="en">Swipe for more →</span></p>
    <div class="prs">{cards}</div>
    {f'<p class="bd-all"><button type="button" onclick="this.closest(\'section\').classList.add(\'pr-open\');this.parentNode.remove()"><span class="zh">看全部 {len(PRESS)} 則</span><span class="en">Show all {len(PRESS)}</span></button></p>' if len(PRESS) > 8 else ""}
  </section>
<style>
@media (min-width:621px){{#press:not(.pr-open) .pr-x8{{display:none}}}}@media (min-width:621px) and (max-width:1000px){{#press:not(.pr-open) .pr-x6{{display:none}}}}
.prs{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 20px;padding-top:6px;align-items:stretch}}
.pr{{display:flex;flex-direction:column;padding:16px 16px 14px;background:#f6f0e2;color:#1b1a16;text-decoration:none;transform:rotate(var(--r));
  clip-path:polygon(0 3%,6% 0,14% 2%,24% 0,35% 2.5%,47% .5%,58% 2%,70% 0,82% 2.4%,92% .4%,100% 2%,99% 30%,100% 60%,98.5% 97%,88% 100%,76% 98%,63% 100%,50% 97.5%,38% 100%,26% 98%,13% 100%,2% 97.5%,0 70%,1% 40%);
  filter:drop-shadow(0 6px 10px rgba(0,0,0,.12));transition:transform .25s}}
.pr:hover{{transform:rotate(0) translateY(-4px)}}
.pr-hd{{display:flex;justify-content:space-between;align-items:flex-end;margin:6px 0 10px;padding-bottom:7px;border-bottom:2.5px solid #1b1a16}}
.pr-hd b{{font-family:var(--serif);font-weight:900;font-size:19px}}.pr-hd span{{font:500 11px "IBM Plex Mono",monospace;color:#6b6556}}
.pr-np{{display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:7px 10px;aspect-ratio:3/2;margin-bottom:10px;padding:12px;border:1px solid #d8cfbb;background:#efe7d4;overflow:hidden}}
.pr-np b{{grid-column:1/-1;font-family:var(--serif);font-size:22px;letter-spacing:.04em;border-bottom:2px solid #1b1a16;padding-bottom:6px;margin-bottom:2px}}
.pr-np i{{height:5px;background:repeating-linear-gradient(90deg,#b9ae96 0 70%,transparent 70% 100%);opacity:.7}}.pr-np i:nth-child(odd){{width:85%}}
.pr img{{width:100%;aspect-ratio:3/2;object-fit:cover;filter:grayscale(.85) contrast(1.05);margin-bottom:10px;border:1px solid #d8cfbb}}
.pr:hover img{{filter:none}}
.pr-t{{margin:0;font-family:var(--serif);font-weight:700;font-size:15.5px;line-height:1.55}}
.pr-ln{{margin:10px 0 0;display:flex;flex-direction:column;gap:5px}}.pr-ln i{{height:4px;border-radius:2px;background:#d9d0bd}}.pr-ln i:nth-child(2){{width:86%}}.pr-ln i:nth-child(3){{width:58%}}
.pr-tg{{margin:12px 0 0;font-size:12px;color:#6b6556;display:flex;flex-direction:column;gap:3px}}.pr-tg em{{font-style:normal;color:#a87b22;font-weight:700}}
@media (min-width:621px) and (max-width:1000px){{.prs{{grid-template-columns:repeat(3,minmax(0,1fr))}}}}
@media (max-width:620px){{.prs{{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:16px;margin:0 -24px;padding:8px 24px 16px;scrollbar-width:none}}
  .pr{{flex:0 0 74%;scroll-snap-align:center}}}}
</style>"""
