"""每一頁都放的熊貓：頁尾線上探頭、頁面最後睡覺、中段某個標題角落抱竹子。
圖檔在 celine.fu/img/mascot/。用一般 <img> 輸出，英文版和 vault 的路徑改寫才會跟著改到。"""


def mascot(base):
    """base：從這一頁到 img/mascot/ 的相對路徑，例如 "../img/mascot/"。"""
    img = lambda n, cls: f'<img class="msc-{cls}" src="{base}{n}.png" alt="" aria-hidden="true" loading="lazy" decoding="async">'
    return ("""<style>
img.msc-peek,img.msc-sleep,img.msc-hug,img.msc-flat{width:auto!important;max-width:none!important;border:0!important;box-shadow:none!important;background:none!important;border-radius:0!important;padding:0!important;flex:none!important;align-self:auto!important;object-fit:contain}
.msc-peek,.msc-sleep,.msc-hug,.msc-flat{display:block;pointer-events:auto;cursor:pointer;user-select:none;-webkit-user-drag:none}
.msc-box{position:relative}
.msc-peek{position:absolute;right:12%;bottom:100%;height:58px;margin-bottom:-3px;transform-origin:50% 100%}
.msc-end{display:flex!important;flex-direction:row!important;align-items:flex-end!important;justify-content:flex-end!important;padding-top:20px}.msc-sleep{height:84px;margin:0 4px -4px 0}
.msc-hug,.msc-flat{height:74px;margin:18px 6px -14px auto;transform-origin:50% 100%}
.msc-flat{height:60px}
.msc-on{animation:mscHop .5s ease}
@keyframes mscHop{30%{transform:translateY(-8px) rotate(-4deg)}60%{transform:translateY(0) rotate(3deg)}}
.msc-peek:hover,.msc-hug:hover{animation:mscTilt .7s ease-in-out}
@keyframes mscTilt{30%{transform:rotate(-5deg)}70%{transform:rotate(4deg)}}
:root[data-theme="dark"] [class^="msc-"]:not(.msc-box){filter:drop-shadow(0 0 .7px #f4efe4) drop-shadow(0 0 .7px #f4efe4)}
@media (prefers-color-scheme:dark){:root:not([data-theme]) [class^="msc-"]:not(.msc-box){filter:drop-shadow(0 0 .7px #f4efe4) drop-shadow(0 0 .7px #f4efe4)}}
@media (max-width:640px){.msc-hug,.msc-flat{height:52px}.msc-sleep{height:62px}.msc-peek{height:44px}}
@media print{[class^="msc-"]{display:none!important}}
@media (prefers-reduced-motion:reduce){.msc-on,.msc-peek:hover,.msc-hug:hover{animation:none}}
</style>
<div id="mscBank" hidden>""" + img("peek", "peek") + img("sleep", "sleep") + img("hug", "hug") + img("flat", "flat") + """</div>
<script>
(function () {
  var bank = document.getElementById("mscBank"); if (!bank) return;
  function take(c) { return bank.querySelector(".msc-" + c); }
  function box(el) { if (getComputedStyle(el).position === "static") el.classList.add("msc-box"); return el; }
  // 1. 頁尾線上探頭
  var ft = document.querySelector("footer");
  if (ft) box(ft).appendChild(take("peek"));
  // 2. 頁面最後、頁尾前面，靠右睡覺（自己佔一行，不疊在別的東西上）
  var end = document.createElement("div"); end.className = "msc-end" + (document.querySelector(".wrap") ? " wrap" : "");
  end.appendChild(take("sleep"));
  if (ft) ft.parentNode.insertBefore(end, ft); else document.body.appendChild(end);
  // 3. 中段的標題前面：抱竹子；再後面一個標題：趴扁（標題夠多才放），一樣自己佔一行
  var hs = [].filter.call(mn.querySelectorAll("h2"), function (h) {
    var p = h.parentElement, d = p && getComputedStyle(p).display;
    return h.offsetParent !== null && h.getBoundingClientRect().width > 260 && d !== "flex" && d !== "grid" &&
      !h.closest("details:not([open]),figure,table,.dv,.bw");
  });
  function before(h, c) { var im = take(c); h.parentNode.insertBefore(im, h); }
  if (hs.length >= 2) before(hs[Math.floor(hs.length / 3)], "hug");
  if (hs.length >= 5) before(hs[Math.floor(hs.length * 2 / 3)], "flat");
  bank.remove();
  // 放好以後檢查：疊到文字或表格的就拿掉（版面特殊的頁面寧可少一隻）
  function clash() {
    var els = document.querySelectorAll("p,h1,h2,h3,li,td,th,table,pre,figure,svg,canvas,img:not([class^='msc-'])");
    [].forEach.call(document.querySelectorAll("img[class^='msc-']"), function (m) {
      var r = m.getBoundingClientRect(); if (!r.width) return;
      for (var i = 0; i < els.length; i++) {
        var e = els[i]; if (e.contains(m) || m.contains(e)) continue;
        var q = e.getBoundingClientRect();
        if (q.width && q.height && q.right > r.left + 8 && q.left < r.right - 8 && q.bottom > r.top + 8 && q.top < r.bottom - 8) {
          (m.parentNode.classList.contains("msc-end") ? m.parentNode : m).remove(); return; }
      }
    });
  }
  if (document.readyState === "complete") setTimeout(clash, 300); else addEventListener("load", function () { setTimeout(clash, 300); });
  document.addEventListener("click", function (e) {
    var m = e.target.closest && e.target.closest("[class^='msc-']"); if (!m || m.classList.contains("msc-box")) return;
    m.classList.remove("msc-on"); void m.offsetWidth; m.classList.add("msc-on");
  });
})();
</script>""")
