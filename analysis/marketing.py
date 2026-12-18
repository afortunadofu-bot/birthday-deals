"""行銷、公關、社群：給接案客戶看的作品集頁（celine.fu/marketing.html）。
每一條都有出處：作品總表（act-meichu-sp、act-meichu-run、act-play、act-camp、club-econ、act-econnight、club-pop、mk-brand）；脆爆文實驗室她要求不放公開頁、
profile.json 的 m-sponsor／m-event、壽星日案例。2026-12-16 她同意把個人 Threads 帳號的流量和洞察截圖放到這頁，當小編能力的證明。"""
from journey import postcard_html  # 跟首頁同一張點單

SERVICES = [
    dict(k="01", zh="社群小編", en="Social media", im="img/threads/th-posts.jpg",
         do=("貼文企劃、文案和配圖，一手包。", "Planning, copy and visuals for posts, end to end."),
         proof=[("清大經濟系學會行銷組：新生茶會、聖誕舞會的宣傳和粉專貼文", "NTHU Economics Student Association: promotion and Facebook posts for freshman tea and the Christmas ball"),
                ("潛力新苗營：粉專貼文、獎狀和營手冊都是我做的", "Business-school camp: I made the Facebook posts, certificates and camp handbook"),
                ("個人 Threads 帳號三篇貼文破萬讚，近 90 天 281 萬次瀏覽（見下方洞察截圖）", "Three posts on my own Threads account passed 10K likes; 2.81M views in 90 days (Insights below)"),
                ("經營自己的品牌帳號「小數據所」Threads @dayscount", "I run my own brand account, Small Data Office, on Threads (@dayscount)")]),
    dict(k="02", zh="活動行銷與贊助提案", en="Event marketing and sponsorship", im="img/photo/meichu-run.jpg",
         do=("寫贊助提案、談贊助，活動宣傳從頭排到尾。", "Sponsorship proposals and negotiation; event promotion from start to finish."),
         proof=[("每家贊助商分開看它要的受眾和 KPI，改寫提案後活動成本降 30%", "Rewrote the deck per sponsor around its audience and KPIs; event costs fell 30%"),
                ("梅竹校園路跑：拉到自強基金會、新竹市政府青年局、紅牛、雪坊優格等贊助", "Campus fun run: sponsors included the Tzu-Chiang Foundation, Hsinchu City Youth Affairs, Red Bull and a local yogurt brand"),
                ("音樂文化發展社：有一場快閃活動來了預期的三倍人", "Music culture club: one pop-up event drew three times the expected crowd")]),
    dict(k="03", zh="公關與對外聯繫", en="PR and outreach", im="img/photo/ev-play-1.jpg",
         do=("對外聯繫、合作窗口、活動宣傳。", "Outreach, partner liaison and event promotion."),
         proof=[("清大人文社會學院第十五屆公演《23:59》公關長：拉贊助、宣傳、辦周邊活動，400 人次以上入場", "PR lead for the 15th humanities college production, 23:59: sponsors, promotion and side events; 400+ admissions"),
                ("第四屆潛力新苗營公關長：對外聯繫、在校園宣傳", "PR lead for the 4th business-school camp: outreach and campus promotion"),
                ("經濟計財聯合之夜公關股長：對外聯繫和活動宣傳", "PR for the Economics and Finance joint night: outreach and promotion")]),
    dict(k="04", zh="網站流量與成效報表", en="Traffic and reporting", im="img/gal/bd-dash.jpg",
         do=("設定 GA4、看流量、做成效報表。", "GA4 setup, traffic analysis and performance reports."),
         proof=[("Google Analytics 認證、Campaign Manager 360 認證（2026.12）", "Google Analytics and Campaign Manager 360 certified (Dec 2026)"),
                ("自己的網站壽星日累計超過 30 萬次瀏覽；sitemap、結構化資料、Search Console 都自己設", "My own site, Birthday Deals, passed 300K page views; I set up the sitemap, structured data and Search Console"),
                ("站內問卷 478 份，算出 NPS 60", "478 on-site survey responses, NPS 60")]),
]

# 開頭就給數字和現場照（她 2026-12-18：這頁打開有點單調）；數字都出自下面 SERVICES 的內容
STATS = [("281 萬", "2.81M", "Threads 近 90 天瀏覽", "Threads views, 90 days"),
         ("3 篇", "3 posts", "貼文破萬讚", "past 10K likes"),
         ("−30%", "−30%", "改寫贊助提案後的活動成本", "event cost after rewriting the deck"),
         ("400+", "400+", "公演入場人次", "admissions to the production"),
         ("30 萬+", "300K+", "自己網站的累計瀏覽", "views on my own site")]
SCENES = [("img/photo/ev-meichu-4.jpg", "梅竹賽場邊的清華應援", "Meichu: NTHU cheering"),
          ("img/photo/meichu-run.jpg", "梅竹酒精路跑", "Meichu fun run"),
          ("img/photo/ev-fengshen-5.jpg", "風神祭主舞台", "Wind Top Fest main stage"),
          ("img/photo/ev-play-1.jpg", "公演《23:59》謝幕", "23:59 curtain call"),
          ("img/threads/th-summer.jpg", "Threads 洞察", "Threads Insights"),
          ("img/photo/ev-meichu-3.jpg", "梅竹工作會", "Meichu committee"),
          ("img/photo/ev-camp-1.jpg", "潛力新苗營", "Business-school camp"),
          ("img/photo/ev-fengshen-1.jpg", "風神祭工作人員", "Festival crew"),
          ("img/design/p07.jpg", "經濟系學會貼文", "Econ association post")]

SHOTS = [("img/design/p05.jpg", "潛力新苗營粉專貼文", "Camp Facebook posts"),
         ("img/design/p07.jpg", "經濟系學會粉專貼文", "Economics Student Association Facebook posts"),
         ("img/design/p06.jpg", "藝術治療活動海報", "Art therapy event poster"),
         ("img/design/p09.jpg", "營隊獎狀與營手冊", "Camp certificates and handbook"),
         ("img/demo/brand.jpg", "小數據所品牌頁", "Small Data Office brand page")]

CSS = """
.mk-st{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.12);border-radius:8px;overflow:hidden;margin:0 0 8px;animation:hxFade .9s .45s both}
.mk-st div{background:#1b1a14;padding:16px 16px 14px}
.mk-st b{display:block;font:900 clamp(24px,3.2vw,34px)/1.05 var(--serif);color:var(--gold)}
.mk-st small{display:block;margin-top:6px;font-size:12.5px;line-height:1.45;color:var(--dim)}
.mk-sc{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:24px;padding:0 24px 6px;margin:-36px auto 0;max-width:1180px;scrollbar-width:none;position:relative;z-index:2;cursor:grab}.mk-sc::-webkit-scrollbar{display:none}.mk-sc::after{content:"";flex:0 0 12px}
.mk-sc figure{flex:0 0 auto;width:260px;margin:0;scroll-snap-align:start}
.mk-sc img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;box-shadow:0 10px 26px rgba(0,0,0,.18)}
.mk-sc figcaption{font-size:12.5px;color:var(--muted);margin-top:6px}
.mk-c .mk-im{display:block;margin:-24px -24px 18px;aspect-ratio:16/8;overflow:hidden;border-radius:6px 6px 0 0;border-bottom:1px solid var(--line)}
.mk-c .mk-im img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block;transition:transform .4s}
.mk-c:hover .mk-im img{transform:scale(1.04)}
.mk-sv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0}
.mk-c{border:1px solid var(--line);border-radius:6px;padding:24px 24px 20px;background:var(--card,transparent)}
.mk-c .mk-k{font:500 12px/1 "IBM Plex Mono",monospace;color:var(--gold-d,var(--gold));letter-spacing:.14em}
.mk-c h3{font-family:var(--serif);font-weight:900;font-size:22px;margin:10px 0 6px}
.mk-c .mk-do{margin:0 0 14px;color:var(--ink-2);font-size:15px}
.mk-c ul{margin:0;padding:12px 0 0;border-top:1px dashed var(--line);list-style:none;display:grid;gap:8px}
.mk-c li{position:relative;padding-left:16px;font-size:14px;line-height:1.6}
.mk-c li::before{content:"";position:absolute;left:0;top:.62em;width:7px;height:7px;background:var(--gold);border-radius:50%}
.mk-shots{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.mk-shots a{display:block;color:inherit;text-decoration:none}
.mk-shots img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;border:1px solid var(--line);border-radius:4px;transition:transform .25s,border-color .25s}
.mk-shots a:hover img{transform:translateY(-3px);border-color:var(--gold)}
.mk-shots span{display:block;font-size:12.5px;color:var(--muted);margin-top:6px}
.mk-go{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:18px}
.mk-go a{color:var(--gold-d,var(--gold));font-weight:600;text-decoration:none;border-bottom:1px solid var(--gold)}
.mk-end{margin:64px 0 24px;padding:28px 0 0;border-top:2px solid var(--ink)}
.mk-end>p{margin:0 0 14px;font-family:var(--serif);font-weight:900;font-size:clamp(20px,3vw,26px);line-height:1.45}
@media (max-width:760px){.mk-st{grid-template-columns:repeat(2,minmax(0,1fr))}.mk-st div:last-child{grid-column:1/-1}.mk-sc figure{width:200px}.mk-sv{grid-template-columns:1fr}.mk-shots{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:420px){.mk-c{padding:20px 18px 16px}.mk-c .mk-im{margin:-20px -18px 14px}.mk-c h3{font-size:20px}.mk-shots{grid-template-columns:1fr 1fr}}
"""


def body(esc, email, img="", extra="", slip=""):
    def z(a, b):
        return f'<span class="zh">{a}</span><span class="en">{b}</span>'
    cards = "".join(
        f'<article class="mk-c"><span class="mk-im"><img src="{img}{s["im"]}" alt="" loading="lazy"></span><p class="mk-k">{s["k"]}</p><h3>{z(s["zh"], s["en"])}</h3><p class="mk-do">{z(*s["do"])}</p>'
        f'<ul>{"".join(f"<li>{z(a, b)}</li>" for a, b in s["proof"])}</ul></article>' for s in SERVICES)
    stats = "".join(f'<div><b>{z(a, b)}</b><small>{z(c, e)}</small></div>' for a, b, c, e in STATS)
    scenes = "".join(f'<figure><img src="{img}{im}" alt="{esc(a)}" loading="lazy"><figcaption>{z(esc(a), esc(b))}</figcaption></figure>' for im, a, b in SCENES)
    shots = "".join(f'<a href="design.html#book"><img src="{img}{im}" alt="{esc(a)}" loading="lazy"><span>{z(esc(a), esc(b))}</span></a>'
                    for im, a, b in SHOTS)
    return f"""
<section class="cx"><div class="cx-in">
  <a class="back" href="index.html"><span class="zh">← 回首頁</span><span class="en">← Home</span></a>
  <p class="cx-k">MARKETING · PR · SOCIAL</p>
  <h1 class="cx-h">{z("行銷、公關與社群", "Marketing, PR and social")}</h1>
  <p class="cx-l">{z("大學四年都在辦活動、拉贊助、對外聯繫和做粉專貼文，現在也經營自己的品牌帳號。下面這些都可以接案。",
                    "Four years of running events, raising sponsorship, outreach and social posts at university, and now my own brand account. I take freelance work in all of these.")}</p>
  <div class="mk-st">{stats}</div>
</div></section>
<div class="mk-sc" aria-label="{esc("活動現場")}">{scenes}</div>
<main class="wrap case" id="main">
  <section class="blk" style="border-top:0;margin-top:0;padding-top:40px"><div class="bh"><h2>{z("可以接的案子", "What I can take on")}</h2>
    <p class="bn">{z("每一類下面都是我真的做過的。", "Under each one is what I have actually done.")}</p></div>
    <div class="mk-sv">{cards}</div>
    <div class="mk-go"><a href="index.html#r-m-sponsor">{z("梅竹音樂祭贊助的完整經過 →", "The full sponsorship story →")}</a>
      <a href="index.html#r-m-event">{z("梅竹音樂祭 →", "The music festival →")}</a>
      <a href="case/s-birthday.html">{z("壽星日：從 0 到 30 萬次瀏覽 →", "Birthday Deals: 0 to 300K views →")}</a></div>
  </section>
  {extra}
  <section class="blk"><div class="bh"><h2>{z("貼文與文宣", "Posts and print")}</h2>
    <p class="bn">{z("粉專貼文、海報、手冊和品牌頁，圖都是我做的。點圖看完整的設計作品。", "Facebook posts, posters, handbooks and a brand page, all designed by me. Tap for the full design portfolio.")}</p></div>
    <div class="mk-shots">{shots}</div>
    <div class="mk-go"><a href="design.html">{z("設計作品 →", "Design work →")}</a><a href="photo.html">{z("活動與舞台攝影 →", "Event and stage photos →")}</a>
      <a href="https://afortunadofu-bot.github.io/celinefubrandpage/" target="_blank" rel="noopener">{z("小數據所品牌頁 ↗", "Small Data Office ↗")}</a></div>
  </section>
  <div class="mk-end"><p>{z("想找人經營社群、辦活動或寫贊助提案，填這張點單寄給我。", "Need someone for social, an event or a sponsorship deck? Send me this slip.")}</p>
    {slip or postcard_html(email, esc)}</div>
</main>"""
