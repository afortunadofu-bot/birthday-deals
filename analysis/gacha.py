"""單位與作品牆頁的扭蛋機：轉一下掉一顆籤，打開是運勢和一句話。

2026-12-16 她要的：「gallery頁可以加一個抽籤扭蛋機嗎 抽一些運勢配一些句子」。
句子是給來看網站的人的小籤，不寫她沒做過的事。
"""
import json

# (籤等 zh, en, 句子 zh, en, 宜 zh, en, 忌 zh, en)
SLIPS = [
    ("大吉", "Great luck", "今天寄出的信，回得特別快。", "Emails you send today get answered fast.", "把拖了三天的那封信寄出去", "Send the email you've put off for three days", "再改一次標題", "Rewording the subject line again"),
    ("大吉", "Great luck", "卡住的那個 bug，喝完一杯水就想通了。", "The bug that's been stuck clears up after a glass of water.", "先離開螢幕五分鐘", "Step away from the screen for five minutes", "硬撐到半夜", "Pushing on until midnight"),
    ("大吉", "Great luck", "今天的會議，準時開始也準時結束。", "Today's meeting starts on time and ends on time.", "會前先把議程發出去", "Send the agenda before the meeting", "「我們再約一次」", "\"Let's set up another call\""),
    ("中吉", "Good luck", "你以為沒人在看的那份報表，其實有人每週都在等。", "That report you think nobody reads? Someone waits for it every week.", "在報表最上面寫一句結論", "Put a one-line takeaway at the top", "只丟一張截圖", "Sending just a screenshot"),
    ("中吉", "Good luck", "一個小改動，會省下以後很多時間。", "A small fix now saves a lot of time later.", "把重複做三次的事寫成流程", "Turn anything you've done three times into a checklist", "「下次再說」", "\"Next time\""),
    ("中吉", "Good luck", "問一個看起來很笨的問題，會換到最有用的答案。", "The question that feels silly gets you the most useful answer.", "直接問", "Just ask", "假裝聽懂", "Nodding along"),
    ("中吉", "Good luck", "今天適合整理桌面，順便整理想法。", "A good day to clear your desk, and your head with it.", "關掉二十個分頁", "Close twenty browser tabs", "再開一個新資料夾", "Making yet another folder"),
    ("小吉", "Some luck", "數字沒有變好，但你知道為什麼了，這也算進步。", "The numbers didn't improve, but now you know why. That counts.", "把原因寫下來", "Write down the reason", "只換圖表顏色", "Only changing the chart colours"),
    ("小吉", "Some luck", "今天的午餐會比預期好吃。", "Lunch today will be better than expected.", "試一家沒吃過的店", "Try a place you haven't been", "邊吃邊回訊息", "Answering messages while you eat"),
    ("小吉", "Some luck", "有人會謝謝你上次順手幫的忙。", "Someone will thank you for that thing you helped with in passing.", "也順手謝一個人", "Thank someone back", "說「沒什麼啦」然後內傷", "Saying \"it was nothing\" and meaning the opposite"),
    ("小吉", "Some luck", "排程排得剛剛好，只差一點點運氣。", "The schedule is just right. It only needs a little luck.", "留半天緩衝", "Leave half a day of slack", "把每一格都塞滿", "Filling every slot"),
    ("吉", "Luck", "慢慢來也會到，只是風景比較多。", "Slow still gets there. You just see more on the way.", "散步去買咖啡", "Walk to get your coffee", "跟別人的進度比", "Comparing your pace to others'"),
    ("吉", "Luck", "今天不用什麼都做完，做完最重要的那一件就好。", "You don't have to finish everything today. Just the one that matters most.", "先寫下今天最重要的一件事", "Write down today's one important thing", "同時開五個任務", "Starting five things at once"),
    ("吉", "Luck", "Excel 今天不會當機。大概。", "Excel won't crash today. Probably.", "按存檔", "Hit save", "相信自動儲存", "Trusting autosave"),
    ("吉", "Luck", "你要找的那個檔案，在你最不想點開的資料夾裡。", "The file you need is in the folder you least want to open.", "檔名寫上日期", "Put dates in file names", "「最終版_真的最終」", "\"final_FINAL_v3\""),
    ("末吉", "A little luck", "今天的運氣先存著，明天一起用。", "Today's luck is in savings. You get it tomorrow with interest.", "早點睡", "Sleep early", "再滑十分鐘手機", "Ten more minutes of scrolling"),
    ("末吉", "A little luck", "事情不順的時候，先吃飯。", "When things go sideways, eat first.", "吃一頓熱的", "Have a hot meal", "空腹做決定", "Deciding on an empty stomach"),
    ("末吉", "A little luck", "今天的進度條會卡在 99%，但它會過的。", "Today's progress bar sticks at 99%. It'll get there.", "去倒杯水等它", "Get some water while it loads", "一直按重新整理", "Mashing refresh"),
]

COLORS = ["#e0ad3a", "#d9826b", "#8fa7d6", "#9cc59a", "#c79ad6", "#e6c65c", "#7fc4c0", "#e39ab0"]

CSS = """
.gc{margin:64px 0 10px;padding:36px 28px 40px;border:1px solid var(--line);border-radius:14px;display:grid;grid-template-columns:260px 1fr;gap:44px;align-items:center}
.gc-k{font-size:12px;letter-spacing:.12em;color:var(--gold-d);margin:0 0 8px;text-transform:uppercase}
.gc h2{margin:0 0 10px;font-size:clamp(22px,3vw,28px)}
.gc-n{margin:0;color:var(--muted);font-size:14.5px;line-height:1.7}
.gc-m{position:relative;width:220px;margin:0 auto;user-select:none}
.gc-dome{position:relative;width:220px;height:200px;border-radius:110px 110px 18px 18px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.75),rgba(255,255,255,.18) 38%,rgba(255,255,255,.06) 70%);
  border:3px solid #15140f;overflow:hidden;box-sizing:border-box}
.gc-ball{position:absolute;width:44px;height:44px;border-radius:50%;border:2px solid #15140f;box-sizing:border-box;
  background:linear-gradient(var(--c) 0 50%,#faf7ef 50% 100%);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.gc-ball::after{content:"";position:absolute;left:-2px;right:-2px;top:calc(50% - 1px);height:2px;background:#15140f}
.gc-body{position:relative;height:118px;margin-top:-4px;background:var(--gold);border:3px solid #15140f;border-radius:6px 6px 14px 14px;box-sizing:border-box}
.gc-lbl{position:absolute;left:12px;top:10px;font:700 11px/1.2 var(--mono,monospace);letter-spacing:.08em;color:#15140f}
.gc-knob{position:absolute;left:50%;top:22px;width:58px;height:58px;margin-left:-29px;border-radius:50%;background:#faf7ef;border:3px solid #15140f;cursor:pointer;padding:0;
  transition:transform .7s cubic-bezier(.5,0,.3,1)}
.gc-knob::before{content:"";position:absolute;left:50%;top:6px;bottom:6px;width:12px;margin-left:-6px;border-radius:6px;background:#15140f}
.gc-knob:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.gc-slot{position:absolute;right:14px;bottom:12px;width:52px;height:34px;border-radius:8px;background:#15140f}
.gc-out{position:absolute;right:18px;bottom:14px;width:44px;height:44px;opacity:0;pointer-events:none}
.gc-out.drop{animation:gcDrop .7s cubic-bezier(.3,1.4,.5,1) forwards}
@keyframes gcDrop{0%{opacity:1;transform:translateY(-60px)}100%{opacity:1;transform:translateY(0)}}
.gc-m.shake .gc-dome .gc-ball{transform:translate(var(--dx),var(--dy)) rotate(var(--r))}
.gc-hint{text-align:center;font-size:12.5px;color:var(--muted);margin:12px 0 0}
.gc-slip{position:relative;padding:22px 24px 20px;border-radius:4px;background:#faf7ef;color:#15140f;box-shadow:0 10px 28px rgba(0,0,0,.12);border-top:6px solid var(--c,#e0ad3a);
  opacity:0;transform:translateY(10px) rotate(-1deg);transition:opacity .45s,transform .45s}
.gc-slip.on{opacity:1;transform:none}
.gc-lv{font-family:var(--serif);font-size:34px;font-weight:700;margin:0 0 2px;line-height:1.2}
.gc-lv small{font:500 12px var(--sans);letter-spacing:.08em;color:#6b665a;margin-left:10px;text-transform:uppercase}
.gc-q{font-size:16px;line-height:1.7;margin:8px 0 14px}
.gc-yj{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;margin:0;font-size:13.5px;line-height:1.55;border-top:1px dashed #b9b2a0;padding-top:12px}
.gc-yj dt{font-weight:700}.gc-yj dt.y{color:#2f7a3e}.gc-yj dt.j{color:#b0412e}.gc-yj dd{margin:0}
.gc-no{position:absolute;right:16px;top:14px;font:11px var(--mono,monospace);color:#8a8473}
.gc-again{margin-top:14px;font-size:13px;color:var(--muted)}
.gc-wait{color:var(--muted);font-size:14.5px;line-height:1.7;margin:0}
@media (max-width:760px){.gc{grid-template-columns:1fr;gap:26px;padding:28px 18px 30px;margin-top:48px}.gc-m{transform:scale(.9);margin:-8px auto -10px}}
@media (prefers-reduced-motion:reduce){.gc-ball,.gc-knob,.gc-slip{transition:none}.gc-out.drop{animation:none;opacity:1}}
"""


def html():
    import random
    rnd = random.Random(7)
    pos = [(14, 108), (60, 120), (108, 116), (156, 112), (30, 66), (80, 72), (128, 64), (170, 70), (58, 30), (110, 26), (150, 30), (6, 148), (100, 150), (160, 150)]
    balls = "".join(f'<i class="gc-ball" style="left:{x}px;top:{y}px;--c:{COLORS[k % len(COLORS)]};--dx:{rnd.randint(-10, 10)}px;--dy:{rnd.randint(-14, 6)}px;--r:{rnd.randint(-40, 40)}deg"></i>'
                    for k, (x, y) in enumerate(pos))
    data = json.dumps(SLIPS, ensure_ascii=False)
    return f"""
<section class="gc" id="gacha" aria-labelledby="gcT">
  <div>
    <div class="gc-m" id="gcM">
      <div class="gc-dome" aria-hidden="true">{balls}</div>
      <div class="gc-body"><span class="gc-lbl">CELINE<br>GACHA</span>
        <button type="button" class="gc-knob" id="gcKnob"><span class="sr-only"><span class="zh">轉一下</span><span class="en">Turn the knob</span></span></button>
        <span class="gc-slot" aria-hidden="true"></span><i class="gc-ball gc-out" id="gcOut" aria-hidden="true"></i></div>
    </div>
    <p class="gc-hint"><span class="zh">轉一下旋鈕</span><span class="en">Tap the knob to turn it</span></p>
  </div>
  <div>
    <p class="gc-k"><span class="zh">休息一下</span><span class="en">Take a break</span></p>
    <h2 id="gcT"><span class="zh">今天的籤</span><span class="en">Today's fortune</span></h2>
    <div id="gcRes" aria-live="polite"><p class="gc-wait"><span class="zh">看了這麼多作品，轉一顆扭蛋吧。不準不用錢。</span><span class="en">You've seen a lot of work. Have a capsule. It's free, and so is being wrong.</span></p></div>
  </div>
</section>
<script>(function(){{
  var S={data}, C={json.dumps(COLORS)};
  var m=document.getElementById("gcM"), k=document.getElementById("gcKnob"), o=document.getElementById("gcOut"), res=document.getElementById("gcRes");
  if(!k) return;
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches, turn=0, busy=false, n=0, last=-1;
  function esc(s){{return String(s).replace(/[&<>"]/g,function(c){{return {{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}}[c];}});}}
  function show(i,c){{
    var s=S[i]; n++;
    res.innerHTML='<div class="gc-slip" style="--c:'+c+'"><span class="gc-no">No.'+("0"+(i+1)).slice(-2)+'</span>'+
      '<p class="gc-lv"><span class="zh">'+esc(s[0])+'</span><span class="en">'+esc(s[1])+'</span><small class="zh">'+esc(s[1])+'</small></p>'+
      '<p class="gc-q"><span class="zh">'+esc(s[2])+'</span><span class="en">'+esc(s[3])+'</span></p>'+
      '<dl class="gc-yj"><dt class="y"><span class="zh">宜</span><span class="en">Do</span></dt><dd><span class="zh">'+esc(s[4])+'</span><span class="en">'+esc(s[5])+'</span></dd>'+
      '<dt class="j"><span class="zh">忌</span><span class="en">Don\\'t</span></dt><dd><span class="zh">'+esc(s[6])+'</span><span class="en">'+esc(s[7])+'</span></dd></dl></div>'+
      '<p class="gc-again"><span class="zh">'+(n>1?"這是你今天的第 "+n+" 顆。":"不喜歡這支？再轉一次。")+'</span><span class="en">'+(n>1?"That's capsule number "+n+" today.":"Not your fortune? Turn again.")+'</span></p>';
    var sl=res.querySelector(".gc-slip"); if(still) sl.classList.add("on"); else requestAnimationFrame(function(){{requestAnimationFrame(function(){{sl.classList.add("on");}});}});
    // 手機：籤在扭蛋機下面，看不到就自動捲過去（她 2026-12-18）
    var r=res.getBoundingClientRect(); if(innerWidth<=760&&(r.top>innerHeight*.6||r.bottom>innerHeight)) scrollTo({{top:r.top+scrollY-90,behavior:still?"auto":"smooth"}});
  }}
  k.addEventListener("click",function(){{
    if(busy) return; busy=true;
    var i; do{{i=Math.floor(Math.random()*S.length);}}while(i===last&&S.length>1); last=i;
    var c=C[Math.floor(Math.random()*C.length)];
    o.style.setProperty("--c",c);
    if(still){{show(i,c);busy=false;return;}}
    turn+=360; k.style.transform="rotate("+turn+"deg)"; m.classList.add("shake");
    setTimeout(function(){{m.classList.remove("shake");}},450);
    o.classList.remove("drop"); void o.offsetWidth;
    setTimeout(function(){{o.classList.add("drop");}},500);
    setTimeout(function(){{show(i,c);busy=false;}},1150);
  }});
}})();</script>"""
