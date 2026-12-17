"""個人網頁的彩蛋：很笨、沒用、但有點好笑。全站共用，build_profile.shell() 放在 </body> 前。
不影響正常操作；動畫在「減少動態」設定下會關掉；在輸入框裡打字不會觸發。"""

EGG = r"""<div class="egg-t" id="eggT" role="status" aria-live="polite"></div>
<style>
.egg-t{position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translate(-50%,12px);z-index:9999;
  max-width:min(88vw,420px);padding:11px 18px;border-radius:14px;background:#15140f;color:#f4efe4;border:1px solid rgba(214,177,88,.55);
  font-size:14px;line-height:1.5;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}
.egg-t.on{opacity:1;transform:translate(-50%,0)}
html.egg-flip body{transform:rotate(180deg);transition:transform .9s cubic-bezier(.6,-.3,.3,1.3)}
html.egg-unflip body{transition:transform .9s cubic-bezier(.6,-.3,.3,1.3)}
html.egg-disco body{animation:eggDisco .25s linear 8}
@keyframes eggDisco{to{filter:hue-rotate(360deg)}}
.egg-cake{position:fixed;top:-40px;z-index:9998;font-size:26px;pointer-events:none;animation:eggFall linear forwards}
@keyframes eggFall{to{transform:translateY(110vh) rotate(540deg)}}
.egg-flash{position:fixed;inset:0;background:#fff;z-index:9998;pointer-events:none;animation:eggFlash .6s ease-out forwards}
@keyframes eggFlash{from{opacity:.95}to{opacity:0}}
html.egg-gray body{filter:grayscale(1) contrast(.9);transition:filter .4s}
.egg-run{position:fixed;left:0;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9997;pointer-events:none;display:flex;align-items:flex-end;gap:8px;
  animation:eggRun 14s linear forwards;color:#d6b158}
.egg-run svg{width:34px;height:34px;overflow:visible}
.egg-run .lg1{animation:eggLeg .42s ease-in-out infinite alternate;transform-origin:17px 22px}
.egg-run .lg2{animation:eggLeg .42s ease-in-out infinite alternate-reverse;transform-origin:17px 22px}
.egg-run .bd{animation:eggBob .42s ease-in-out infinite alternate}
.egg-run i{font-style:normal;font-size:12px;background:#15140f;color:#f4efe4;border:1px solid rgba(214,177,88,.55);border-radius:10px;padding:4px 9px;
  white-space:nowrap;margin-bottom:22px}
@keyframes eggRun{from{transform:translateX(-260px)}to{transform:translateX(calc(100vw + 40px))}}
@keyframes eggLeg{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}
@keyframes eggBob{to{transform:translateY(-2px)}}
.egg-end{display:block;text-align:center;font-size:13px;color:var(--muted,#8a8478);margin:28px auto 8px;opacity:0;transform:translateY(8px);
  transition:opacity .5s,transform .5s}
.egg-end.on{opacity:1;transform:none}
.egg-end b{display:inline-block;font-weight:400}
.egg-end.on b{animation:eggWave 1.2s ease-in-out 2}
@keyframes eggWave{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@media (prefers-reduced-motion:reduce){.egg-run{display:none}.egg-end{transition:none}.egg-end.on b{animation:none}}
@media (prefers-reduced-motion:reduce){html.egg-flip body,html.egg-unflip body{transition:none}html.egg-disco body{animation:none}.egg-cake,.egg-flash{display:none}}
</style>
<script>
(function () {
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = document.getElementById("eggT"), tm;
  function en() { return document.documentElement.getAttribute("data-lang") === "en"; }
  window.__eggSay = function (z, e) { say(z, e); };
  function say(zh, e) {
    T.textContent = en() && e ? e : zh; T.classList.add("on");
    clearTimeout(tm); tm = setTimeout(function () { T.classList.remove("on"); }, 3200);
  }
  function rain(ch, n) {
    if (still) return;
    for (var i = 0; i < n; i++) (function (i) {
      var s = document.createElement("span"); s.className = "egg-cake"; s.textContent = ch;
      s.style.left = Math.random() * 96 + "vw"; s.style.animationDuration = (1.6 + Math.random() * 1.6) + "s";
      s.style.animationDelay = (Math.random() * .6) + "s";
      document.body.appendChild(s); setTimeout(function () { s.remove(); }, 4200);
    })(i);
  }

  // 1. 開發者工具
  try {
    console.log("%c嗨，打開開發者工具的人。", "font:600 16px sans-serif;color:#d6b158");
    console.log("這個網站沒有用框架，是一支 Python 把字一個一個拼出來的。\n輸入 celine() 試試看。");
    var cl = ["你真的打了。", "再打一次也是一樣的。", "好吧，偷偷跟你說：首頁有個按鈕叫「不要按」。", "沒有了，真的。"], ci = 0;
    window.celine = function () { var m = cl[Math.min(ci++, cl.length - 1)]; say(m); return m; };
  } catch (e) {}

  // 2. 上上下下左右左右 B A：網站翻過來
  var K = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"], ki = 0;
  // 3. 在頁面上直接打字（不是在輸入框裡）
  var buf = "";
  var words = {
    "sql": ["SELECT 熱情 FROM 傅聖嵐;\n→ 1 row（數值太大，顯示不出來）", "SELECT passion FROM celine;\n→ 1 row (value too large to display)"],
    "hire": ["收到。履歷在最下面，中英文 PDF 都有。", "Noted. Résumé PDFs are at the bottom, in both languages."],
    "cake": ["生日快樂（不管今天是不是你生日）", "Happy birthday (whether or not it is today)"],
    "excel": ["Ctrl+Z 救不了人生，但救得了試算表。", "Ctrl+Z can't fix life, but it fixes spreadsheets."],
    "hello": ["哈囉。這裡只有我跟一堆作品。", "Hello. It's just me and a lot of work here."],
    "figma": ["Figma 檔在另一台電腦裡。這台只有程式碼。", "The Figma files live on another computer. This one only has code."],
    "coffee": ["續命成功。", "Refuelled."],
    "cheese": ["喀嚓。", "Click."],
    "42": ["答案是 42。問題是什麼，要先開需求會議。", "The answer is 42. The question needs a requirements meeting."],
    "boss": ["已切換成認真上班模式。（其實什麼都沒變）", "Switched to serious work mode. (Nothing changed.)"]
  };
  addEventListener("keydown", function (e) {
    var tg = e.target, tag = tg && tg.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || (tg && tg.isContentEditable) || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;
    ki = (k === K[ki]) ? ki + 1 : (k === K[0] ? 1 : 0);
    if (ki === K.length) {
      ki = 0; var h = document.documentElement;
      document.body.style.transformOrigin = "50% " + (scrollY + innerHeight / 2) + "px";
      h.classList.remove("egg-unflip"); h.classList.add("egg-flip");
      say("網站翻過來了。作品內容不變，只是倒著。", "The site is upside down. The work is the same, just flipped.");
      setTimeout(function () { h.classList.remove("egg-flip"); h.classList.add("egg-unflip"); }, 3500);
      return;
    }
    if (k && k.length === 1) {
      buf = (buf + k).slice(-8);
      for (var w in words) if (buf.slice(-w.length) === w) {
        buf = ""; say(words[w][0], words[w][1]);
        if (w === "cake") rain("🎂", 18);
        if (w === "coffee") rain("☕", 12);
        if (w === "cheese") flash();
        if (w === "boss") { var hh = document.documentElement; hh.classList.add("egg-gray"); setTimeout(function () { hh.classList.remove("egg-gray"); }, 2600); }
        if (w === "hire") { var c = document.getElementById("contact"); if (c) c.scrollIntoView({ behavior: still ? "auto" : "smooth" }); }
      }
    }
  });

  // 4. 深淺色開關狂按
  var tg = document.querySelector(".tog"), tc = [];
  if (tg) tg.addEventListener("click", function () {
    var n = Date.now(); tc = tc.filter(function (x) { return n - x < 3000; }); tc.push(n);
    if (tc.length === 6) {
      tc = []; document.documentElement.classList.add("egg-disco");
      setTimeout(function () { document.documentElement.classList.remove("egg-disco"); }, 2100);
      say("開關燈不會讓作品變多，但會讓你的眼睛變累。", "Flicking the lights won't add more work. It will tire your eyes.");
    }
  });

  // 5. 已經在最上面／最下面還按
  function atTop() { return scrollY < 4; }
  function atEnd() { return scrollY + innerHeight >= document.documentElement.scrollHeight - 4; }
  var tops = ["已經在最上面了。", "再上去是瀏覽器的網址列。", "再上去是你的天花板。", "好，你贏了。"], ti = 0;
  var ends = ["已經是最下面了。", "真的是最下面。", "再下去是地心。", "地心很熱，回去吧。"], ei = 0;
  var bt = document.getElementById("toTop"), be = document.getElementById("toEnd");
  if (bt) bt.addEventListener("click", function () { if (atTop()) say(tops[Math.min(ti++, tops.length - 1)], "Already at the top."); else ti = 0; }, true);
  if (be) be.addEventListener("click", function () { if (atEnd()) say(ends[Math.min(ei++, ends.length - 1)], "Already at the bottom."); else ei = 0; }, true);

  // 6. 複製文字
  var copied = 0;
  document.addEventListener("copy", function () {
    if (copied++ % 3 === 0) say("複製成功。我假裝沒看到。", "Copied. I'll pretend I didn't see that.");
  });

  // 7. 切到別的分頁
  var title0 = document.title, back;
  document.addEventListener("visibilitychange", function () {
    clearTimeout(back);
    if (document.hidden) { title0 = document.title; }
    if (document.hidden) document.title = en() ? "The work is still here…" : "作品還在這裡等你⋯";
    else { document.title = en() ? "You're back!" : "你回來了！"; back = setTimeout(function () { document.title = title0; }, 1800); }
  });

  // 8. 頁尾那行「內容由 data/profile.json 產生」連點三下
  var fn = document.querySelector(".foot-note"), fc = 0, ft;
  if (fn) fn.addEventListener("click", function () {
    fc++; clearTimeout(ft); ft = setTimeout(function () { fc = 0; }, 1200);
    if (fc === 3) { fc = 0; say("對，整個網站就是一個 JSON 檔。人生要是也能這樣改就好了。", "Yes, the whole site is one JSON file. If only life were that easy to edit."); }
  });

  // 9. 發呆太久（一次就好）
  var idle, idled = false;
  function poke() {
    clearTimeout(idle); if (idled) return;
    idle = setTimeout(function () { idled = true; say("還在嗎？這個網站不會自己滑。", "Still there? The site doesn't scroll itself."); }, 60000);
  }
  ["scroll", "pointerdown", "keydown", "touchstart"].forEach(function (ev) { addEventListener(ev, poke, { passive: true }); });
  poke();

  // 10. 相機快門：白光閃一下
  function flash() {
    if (still) return;
    var f = document.createElement("div"); f.className = "egg-flash"; document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 700);
  }

  // 11. 首頁大頭照連點五下
  var me = document.querySelector(".hx-p img"), mc = 0, mt;
  if (me) me.addEventListener("click", function () {
    mc++; clearTimeout(mt); mt = setTimeout(function () { mc = 0; }, 1500);
    if (mc === 5) { mc = 0; flash(); say("本人話比照片多。", "I talk more than this photo suggests."); }
  });

  // 12. 平面設計冊子翻到最後還在翻
  var fb = document.getElementById("fb"), fe = 0;
  if (fb) fb.addEventListener("click", function (e) {
    var nx = fb.querySelector(".fb-next");
    if (nx && nx.disabled && e.target.closest(".fb-r,.fb-next")) {
      say(["沒有了，再翻就是封底。", "封底也沒有東西。", "好吧，你很喜歡翻書。"][Math.min(fe++, 2)], "That's the last page.");
    }
  });

  // 13. 攝影頁：放大看了十張
  var seen = {};
  document.querySelectorAll(".pg-ch img").forEach(function (im) {
    im.addEventListener("click", function () {
      seen[im.src] = 1;
      if (Object.keys(seen).length === 10) { flash(); say("你已經放大看了十張。謝謝，攝影的人很開心。", "Ten photos opened. The photographer is pleased."); }
    });
  });

  // 14. 要列印
  addEventListener("beforeprint", function () { say("要印的話，最下面有履歷 PDF，比較省紙。", "Printing? The résumé PDF at the bottom uses less paper."); });

  // 16. 往下滑過一半：一個小人搬著長條圖跑過去（每頁一次）
  var RUN = [["這張圖借我一下，馬上還。", "Borrowing this chart. Back in a sec."],
             ["Excel 第 47 版，終於定稿。", "Spreadsheet version 47. Final. Really."],
             ["廠商說明天交貨，我去確認是哪個明天。", "Vendor says it ships tomorrow. Checking which tomorrow."],
             ["小數點對過三次了，安心。", "Decimal points checked three times. All good."],
             ["會議記錄寄出去了，換下一場。", "Minutes sent. On to the next meeting."]];
  var ran = false;
  function runner() {
    if (still || ran) return; ran = true;
    // 不要每頁都跑：同一次瀏覽最多出現一次，而且只有三分之一的機會
    try { if (sessionStorage.getItem("egg-run")) return; } catch (x) {}
    if (Math.random() > 0.34) return;
    try { sessionStorage.setItem("egg-run", "1"); } catch (x) {}
    var r = RUN[Math.floor(Math.random() * RUN.length)];
    var d = document.createElement("div"); d.className = "egg-run"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">'
      + '<g class="bd"><circle cx="17" cy="6" r="3.6" fill="currentColor" stroke="none"/><path d="M17 10v12"/>'
      + '<path d="M17 13l8 3"/><rect x="24" y="9" width="9" height="9" rx="1" stroke-width="1.6"/>'
      + '<path d="M26.5 16v-2M28.5 16v-4M30.5 16v-5" stroke-width="1.4"/></g>'
      + '<path class="lg1" d="M17 22l-4 9"/><path class="lg2" d="M17 22l4 9"/></svg><i>' + (en() ? r[1] : r[0]) + '</i>';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 14300);
  }
  addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (h > 1200 && scrollY / h > .45) runner();
  }, { passive: true });

  // 17. 滑到最底：頁尾上面冒出一句小廢話
  var END = [["到底了。獎勵是：沒有獎勵，但謝謝你看完。", "You made it to the end. The prize is: no prize, but thank you."],
             ["看到這裡的人，十個有九個會往上滑。另一個會寄信給我。", "Nine in ten scroll back up from here. The tenth sends me an email."],
             ["底部到了。這裡風景普通，作品在上面。", "Bottom reached. The view is average. The work is up there."],
             ["恭喜解鎖成就：看完一整頁。", "Achievement unlocked: read an entire page."]];
  var foot = document.querySelector("footer");
  // 不要每頁都有：作品牆這種已經有收尾的頁面不放，其他頁四成機率
  if (foot && "IntersectionObserver" in window && !document.querySelector(".gl-end") && Math.random() < 0.4) {
    var e2 = END[Math.floor(Math.random() * END.length)];
    var p = document.createElement("p"); p.className = "egg-end";
    p.innerHTML = '<b>✋</b> <span class="zh">' + e2[0] + '</span><span class="en">' + e2[1] + '</span>';
    foot.parentNode.insertBefore(p, foot);
    new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { p.classList.add("on"); ob.disconnect(); } }, { threshold: 1 }).observe(p);
  }

  // 18. 換頁：從站內別頁點過來，右下角打個招呼（同一個分頁每頁一次）
  try {
    var ref = document.referrer && new URL(document.referrer);
    var key = "egg-hi-" + location.pathname;
    if (ref && ref.host === location.host && ref.pathname !== location.pathname && !sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      var HI = /photo/.test(location.pathname) ? ["這頁照片多，網路慢的話請等它一下。", "Lots of photos here. Give it a second on slow Wi-Fi."]
        : /design/.test(location.pathname) ? ["這裡是我拿滑鼠的那一面。", "This is the side of me that holds a mouse."]
        : /case\//.test(location.pathname) ? ["這件我講得比較長，可以先看最上面的數字。", "This one is long. The numbers at the top are the short version."]
        : /blog\//.test(location.pathname) ? ["文字比較多，配杯飲料剛好。", "Text-heavy page. Good with a drink."]
        : /vault|archive/.test(location.pathname) ? ["歡迎來到後台。這裡什麼都有。", "Welcome backstage. Everything is here."]
        : ["又見面了。", "Hello again."];
      setTimeout(function () { say(HI[0], HI[1]); }, 900);
    }
  } catch (x) {}

  // 15. 連續一直往下捲很快（一次就好）
  var fastY = scrollY, fastT = Date.now(), fasted = false;
  addEventListener("scroll", function () {
    if (fasted) return;
    var n = Date.now(), dy = Math.abs(scrollY - fastY), dt = n - fastT;
    if (dt > 400) { if (dy / dt > 9 && !(window.__jumpT && n - window.__jumpT < 4000)) { fasted = true; say("慢一點，作品不會跑掉。", "Slow down. The work isn't going anywhere."); } fastY = scrollY; fastT = n; }
  }, { passive: true });
})();
</script>"""


# 2026-12-17 她要的：蓋印章（點過的區塊蓋一個章，重整就歸零）、頁尾「你已經停留了幾秒」、「?」提示哪裡有彩蛋
HINTS = [
    ("在頁面上（不是輸入框）直接打 sql、hire、cake、coffee、figma 這幾個字", "Type sql, hire, cake, coffee or figma anywhere on the page (not in a box)"),
    ("鍵盤：↑↑↓↓←→←→ B A", "Keyboard: ↑↑↓↓←→←→ B A"),
    ("深淺色開關連按好幾下", "Flick the light/dark switch a few times"),
    ("首頁大頭照連點五下", "Tap the home-page photo five times"),
    ("頁尾「內容由 data/profile.json 產生」連點三下", "Triple-tap the footer line about profile.json"),
    ("打開開發者工具看 console", "Open the developer console"),
    ("首頁吊牌：點碰在一起的同色吊牌", "Home page tags: tap same-colour tags that touch"),
    ("單位與作品牆最下面有一台扭蛋機", "There's a capsule machine at the bottom of the Gallery"),
    ("點過的區塊會蓋章，蓋滿看看", "Every section you click gets stamped. Try to fill them all"),
    ("點熊貓，牠會講話", "Tap the panda. It talks"),
    ("左上角的名字連點三下", "Triple-tap the name in the top-left corner"),
    ("首頁的 CELINE FU 大字可以抓起來拖", "Grab and drag the big CELINE FU letters"),
    ("首頁最上面的大數字點一下", "Tap a big number at the top of the home page"),
    ("在空白處點兩下", "Double-tap any empty space"),
    ("手機搖一搖（在首頁）", "Shake your phone on the home page"),
    ("待滿三分鐘", "Stay for three minutes"),
    ("還有幾個不說，自己找", "A few more I won't tell you about"),
]

STAMP = r"""<style>
.stp{position:absolute;right:10px;top:10px;z-index:3;width:74px;height:74px;border-radius:50%;border:3px double #c2412b;color:#c2412b;
  display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 13px/1.15 var(--sans,sans-serif);letter-spacing:.08em;
  transform:rotate(var(--sr,-12deg)) scale(1);opacity:.78;pointer-events:none;mix-blend-mode:multiply;animation:stpIn .35s cubic-bezier(.3,1.6,.5,1)}
.stp small{font:600 8.5px/1 "IBM Plex Mono",monospace;letter-spacing:.06em;margin-top:3px}
:root[data-theme="dark"] .stp{mix-blend-mode:normal;color:#ff7a5c;border-color:#ff7a5c}
@keyframes stpIn{from{transform:rotate(var(--sr,-12deg)) scale(2.2);opacity:0}}
.stp-host{position:relative}
.stay{display:flex;justify-content:center;align-items:center;gap:10px;margin:22px auto 0;font-size:13px;color:var(--muted,#8a8478)}
.stay b{font:600 13px "IBM Plex Mono",monospace;color:var(--ink,#15140f);min-width:3ch;display:inline-block;text-align:right}
.stay-q{width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:transparent;color:inherit;font:700 12px/1 var(--sans,sans-serif);cursor:pointer}
.stay-q[aria-expanded="true"]{background:var(--gold,#e0ad3a);color:#15140f;border-color:var(--gold,#e0ad3a)}
.stay-p{max-width:560px;margin:12px auto 0;padding:16px 20px;border:1px dashed var(--line,#ccc);border-radius:10px;font-size:13.5px;line-height:1.75;color:var(--ink-2,#333);text-align:left}
.stay-p ol{margin:6px 0 0;padding-left:20px}.stay-p p{margin:0;font-weight:700}
.pv-d{width:min(1000px,94vw);height:min(88vh,900px);max-width:none;max-height:none;padding:0;border:0;border-radius:14px;overflow:hidden;background:var(--bg,#fff);box-shadow:0 30px 80px rgba(0,0,0,.35);display:none;flex-direction:column}
.pv-d[open]{display:flex;animation:pvIn .28s cubic-bezier(.2,.9,.3,1.2)}.pv-d::backdrop{background:rgba(15,14,10,.55);backdrop-filter:blur(3px)}
@keyframes pvIn{from{transform:translateY(24px) scale(.97);opacity:0}}
.pv-h{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--line,#ddd)}
.pv-o{font-size:13px;color:var(--gold,#a87b22)}.pv-x{font-size:26px;line-height:1;border:0;background:none;color:inherit;cursor:pointer;padding:2px 8px}
.pv-d iframe{flex:1;width:100%;border:0}
@media (max-width:620px){.pv-d{width:100vw;height:92vh;margin:auto 0 0;border-radius:14px 14px 0 0}}
.swipe-h{gap:10px!important}.swipe-h::after{content:attr(data-n);font:500 11px "IBM Plex Mono",monospace;color:var(--muted);order:-1;margin-right:auto}
.sw-b{width:34px;height:34px;border-radius:50%;border:1px solid var(--line,#ccc);background:var(--card,transparent);color:var(--ink);font-size:20px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 0 2px}
.sw-b:disabled{opacity:.35;cursor:default}.sw-b:not(:disabled):active{transform:scale(.92)}
.bname.egg-jump{display:inline-block;animation:eggJump .6s cubic-bezier(.3,1.8,.5,1)}
@keyframes eggJump{30%{transform:translateY(-10px) rotate(-6deg)}60%{transform:translateY(0) rotate(4deg)}}
.nb-v.egg-roll{display:inline-block;animation:eggRoll .7s ease}
@keyframes eggRoll{0%{transform:rotateX(0)}100%{transform:rotateX(720deg)}}
.egg-star{position:fixed;z-index:9999;pointer-events:none;font-size:26px;color:#e0ad3a;transform:translate(-50%,-50%);animation:eggStar 1s ease-out forwards}
@keyframes eggStar{to{transform:translate(-50%,-160%) scale(1.6) rotate(40deg);opacity:0}}
.stay.egg-gold b{color:#e0ad3a}
@media (prefers-reduced-motion:reduce){.stp{animation:none}}
</style>
<script>
(function () {
  var en = function () { return document.documentElement.getAttribute("data-lang") === "en"; };
  // 1. 點過的區塊蓋章（只記在這一頁，重整就歸零）
  var secs = [].slice.call(document.querySelectorAll("main section[id], main > .blk, section.blk"));
  var done = 0, total = secs.length, cnt = document.getElementById("stpN");
  function upd() { if (cnt) cnt.textContent = done + " / " + total; }
  document.addEventListener("click", function (e) {
    var s = e.target.closest && e.target.closest("main section[id], section.blk"); if (!s || s.dataset.stamped) return;
    s.dataset.stamped = 1; done++; upd();
    if (getComputedStyle(s).position === "static") s.classList.add("stp-host");
    var st = document.createElement("span"); st.className = "stp"; st.setAttribute("aria-hidden", "true");
    st.style.setProperty("--sr", (Math.random() * 30 - 22).toFixed(0) + "deg");
    st.innerHTML = (en() ? "SEEN" : "看過") + "<small>" + String(done).padStart(2, "0") + "</small>";
    s.appendChild(st);
    if (done === total && total > 2 && window.__eggSay) window.__eggSay("整頁都蓋滿章了。你比我的主管還認真。", "Every section stamped. More thorough than my manager.");
  });
  upd();
  // 2. 停留秒數
  var t0 = Date.now(), el = document.getElementById("staySec");
  if (el) setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000);
    var v = s < 60 ? s : Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); el.textContent = v; var e2 = document.getElementById("staySec2"); if (e2) e2.textContent = v; }, 1000);
  var say = function (z, e) { if (window.__eggSay) window.__eggSay(z, e); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 3. 點熊貓：牠會講話
  var PD = [["我只是吉祥物，不負責回信。", "I'm just the mascot. I don't answer email."], ["竹子吃完了，換你看作品。", "I'm out of bamboo. Your turn to look at the work."],
    ["再點我就要收費了。", "Tap me again and I'm charging."], ["她寫程式的時候我都在旁邊睡覺。", "I sleep next to her while she codes."], ["我也想要一張履歷。", "I'd like a résumé too."]], pi = 0;
  document.addEventListener("click", function (e) { var m = e.target.closest && e.target.closest("img[class^='msc-']"); if (!m) return; var l = PD[pi++ % PD.length]; say(l[0], l[1]); });
  // 4. 左上角名字連點三下：字會跳
  var bn = document.querySelector(".bname"), bc = 0, bt;
  var home = /\/(index\.html)?$/.test(location.pathname) && !/\/(blog|work|case|draft\/case)\//.test(location.pathname);
  if (bn) bn.addEventListener("click", function (e) { if (home) e.preventDefault(); bc++; clearTimeout(bt); bt = setTimeout(function () { bc = 0; }, 700);
    if (bc === 3) { e.preventDefault(); bc = 0; bn.classList.remove("egg-jump"); void bn.offsetWidth; bn.classList.add("egg-jump"); say("叫我嗎？我在這。", "You called? I'm here."); }
    else if (bc > 1) e.preventDefault(); });
  // 5. 首頁大數字點一下：重新數一次
  [].forEach.call(document.querySelectorAll(".nb-c"), function (c) { c.style.cursor = "pointer"; c.addEventListener("click", function () {
    var v = c.querySelector(".nb-v"); if (!v || still) return; v.classList.remove("egg-roll"); void v.offsetWidth; v.classList.add("egg-roll");
    say("數字是真的，再數幾次都一樣。", "The number is real. Count it again, same result."); }); });
  // 6. 雙擊空白處：冒出一顆星星
  document.addEventListener("dblclick", function (e) { if (still || e.target.closest("a,button,input,textarea,img,.tr,.pt")) return;
    var s = document.createElement("span"); s.className = "egg-star"; s.textContent = ["★", "✦", "♪", "✿"][Math.floor(Math.random() * 4)];
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px"; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1000); });
  // 7. 手機搖一搖：吊牌再倒一次
  var lastShake = 0;
  addEventListener("devicemotion", function (e) { var a = e.accelerationIncludingGravity; if (!a) return; var g = Math.abs(a.x) + Math.abs(a.y) + Math.abs(a.z);
    if (g > 38 && Date.now() - lastShake > 2500) { lastShake = Date.now(); var b = document.getElementById("trsShake"); if (b) b.click(); say("搖得好。吊牌重新倒了一次。", "Nice shake. The tags got poured again."); } });
  // 8. 停留滿 3 分鐘
  setTimeout(function () { var w = document.querySelector(".stay"); if (w) w.classList.add("egg-gold"); say("已經三分鐘了，比一般人看履歷久很多。謝謝你。", "Three minutes. Longer than most people read a résumé. Thank you."); }, 180000);
  // 短頁面（行銷、攝影）在首頁用彈出視窗開，不換頁
  if (!document.documentElement.classList.contains("emb")) {
    var dlg = document.createElement("dialog"); dlg.className = "pv-d";
    dlg.innerHTML = '<div class="pv-h"><a class="pv-o" target="_blank" rel="noopener"><span class="zh">開成整頁 ↗</span><span class="en">Open full page ↗</span></a><button type="button" class="pv-x" aria-label="關閉 Close">×</button></div><iframe title="preview"></iframe>';
    document.body.appendChild(dlg);
    var fr = dlg.querySelector("iframe");
    dlg.querySelector(".pv-x").onclick = function () { dlg.close(); };
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { fr.src = "about:blank"; document.documentElement.style.overflow = ""; });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      var u = new URL(a.href, location.href); if (u.origin !== location.origin || !/\/(marketing|photo)\.html$/.test(u.pathname)) return;
      e.preventDefault(); var full = u.href; u.searchParams.set("embed", "1");
      dlg.querySelector(".pv-o").href = full; fr.src = u.href; document.documentElement.style.overflow = "hidden"; dlg.showModal();
    });
  }
  // 左右滑的那幾排：提示字兩邊加 ‹ › 按鈕，滑鼠也可以拖
  [].forEach.call(document.querySelectorAll(".swipe-h"), function (h) {
    var row = h.nextElementSibling; while (row && !/\b(hp|fcs|dms|bds|prs)\b/.test(row.className)) row = row.nextElementSibling;
    if (!row || h.querySelector(".sw-b")) return;
    function cur() { var mid = row.scrollLeft + row.clientWidth / 2, best = 0, bd = 1e9;
      [].forEach.call(row.children, function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } }); return best; }
    var auto = 0;
    function to(i) { var c = row.children[i]; if (!c) return; var x1 = Math.max(0, Math.min(row.scrollWidth - row.clientWidth, c.offsetLeft + c.offsetWidth / 2 - row.clientWidth / 2)), x0 = row.scrollLeft, t0 = 0;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { row.scrollLeft = x1; return; }
      row.style.scrollSnapType = "none"; auto = Date.now();
      requestAnimationFrame(function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 240), q = 1 - Math.pow(1 - k, 3); row.scrollLeft = x0 + (x1 - x0) * q;
        if (k < 1) requestAnimationFrame(f); else row.style.scrollSnapType = ""; }); }
    function step(d) { var n = row.children.length, i = cur() + d; to(i >= n ? 0 : Math.max(0, i)); }
    var a = document.createElement("button"), b = document.createElement("button");
    a.type = b.type = "button"; a.className = b.className = "sw-b"; a.textContent = "‹"; b.textContent = "›";
    a.setAttribute("aria-label", "上一張 Previous"); b.setAttribute("aria-label", "下一張 Next");
    a.onclick = function (e) { e.stopPropagation(); step(-1); }; b.onclick = function (e) { e.stopPropagation(); step(1); };
    h.removeAttribute("aria-hidden"); h.insertBefore(a, h.firstChild); h.appendChild(b);
    function sync() { var i = cur(); a.disabled = i === 0; h.setAttribute("data-n", (i + 1) + " / " + row.children.length); }
    row.addEventListener("scroll", sync, { passive: true }); sync();
    var x0 = null, s0 = 0, mv = 0;
    row.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || getComputedStyle(row).overflowX === "visible") return; x0 = e.clientX; s0 = row.scrollLeft; mv = 0; row.style.scrollSnapType = "none"; });
    addEventListener("pointermove", function (e) { if (x0 === null) return; mv = e.clientX - x0; if (Math.abs(mv) > 4) row.scrollLeft = s0 - mv; });
    addEventListener("pointerup", function () { if (x0 === null) return; x0 = null; row.style.scrollSnapType = ""; if (Math.abs(mv) > 30) step(mv < 0 ? 1 : -1); });
    row.addEventListener("click", function (e) { if (Math.abs(mv) > 8) { e.preventDefault(); e.stopPropagation(); mv = 0; } }, true);
    // 會自己往下一張走：看得到這排、手沒在碰、沒開彈窗才動；手一碰就停 8 秒
    // 手機上下滑頁面時手指也會碰到這排，所以不能「一碰就停」；只有真的左右滑動（不是自己在播）才算碰
    var touched = 0, seen = false, first = true;
    var finger = 0;
    ["touchstart", "pointerdown"].forEach(function (ev) { row.addEventListener(ev, function () { finger = Date.now(); }, { passive: true }); });
    row.addEventListener("scroll", function () { var now = Date.now(); if (now - auto > 400 && now - finger < 2000) touched = now; }, { passive: true });
    ["wheel", "keydown"].forEach(function (ev) { row.addEventListener(ev, function () { touched = Date.now(); }, { passive: true }); });
    a.addEventListener("click", function () { touched = Date.now(); }); b.addEventListener("click", function () { touched = Date.now(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { var was = seen; seen = es[0].intersectionRatio > .3;
      if (seen && !was && first) { first = false; setTimeout(tick, 900); } }, { threshold: [0, .3, .6, 1] }).observe(row);
    function tick() {
      if (!seen || document.hidden || Date.now() - touched < 8000 || document.querySelector("dialog[open]")) return;
      if (getComputedStyle(row).overflowX === "visible" || row.scrollWidth <= row.clientWidth + 4) return;
      step(1);
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(tick, 2800);
  });
  var q = document.getElementById("stayQ"), p = document.getElementById("stayP");
  if (q) q.addEventListener("click", function () { var o = q.getAttribute("aria-expanded") === "true"; q.setAttribute("aria-expanded", !o); p.hidden = o; });
})();
</script>"""


def stay_html():
    li = "".join(f'<li><span class="zh">{z}</span><span class="en">{e}</span></li>' for z, e in HINTS)
    return (f'<p class="stay"><span class="zh">你已經停留了 <b id="staySec">0</b> 秒 · 蓋了 <b id="stpN">0</b> 個章</span>'
            f'<span class="en">You\'ve been here <b id="staySec2">0</b>s</span>'
            f'<button type="button" class="stay-q" id="stayQ" aria-expanded="false" aria-controls="stayP" title="哪裡有彩蛋？">?</button></p>'
            f'<div class="stay-p" id="stayP" hidden><p><span class="zh">這個網站藏了一些彩蛋</span><span class="en">Things hidden on this site</span></p><ol>{li}</ol></div>')
