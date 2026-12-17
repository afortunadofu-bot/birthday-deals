"""每一頁都放的熊貓：頁尾線上探頭、頁面最後睡覺、中段某個標題角落抱竹子。
圖檔在 celine.fu/img/mascot/。用一般 <img> 輸出，英文版和 vault 的路徑改寫才會跟著改到。"""


from fab import FAB  # noqa: E402


def mascot(base):
    return _mascot(base) + FAB


def _mascot(base):
    """base：從這一頁到 img/mascot/ 的相對路徑，例如 "../img/mascot/"。"""
    img = lambda n, cls: f'<img class="msc-{cls}" src="{base}{n}.png" alt="" aria-hidden="true" loading="lazy" decoding="async">'
    return ("""<style>
img.msc-peek,img.msc-sleep,img.msc-hug,img.msc-flat{width:auto!important;max-width:none!important;border:0!important;box-shadow:none!important;background:none!important;border-radius:0!important;padding:0!important;flex:none!important;align-self:auto!important;object-fit:contain}
.msc-peek,.msc-sleep,.msc-hug,.msc-flat{display:block;pointer-events:auto;cursor:pointer;user-select:none;-webkit-user-drag:none}
.msc-box{position:relative}
.msc-peek{position:absolute;left:10%;bottom:100%;height:62px;margin-bottom:-4px;transform-origin:50% 100%}
.msc-hug,.msc-flat{height:62px;margin:18px 6px -14px auto;transform-origin:50% 100%}
.msc-on{animation:mscHop .5s ease}
@keyframes mscHop{30%{transform:translateY(-8px) rotate(-4deg)}60%{transform:translateY(0) rotate(3deg)}}
.msc-peek:hover,.msc-hug:hover,.msc-flat:hover,.msc-sleep:hover{animation:mscTilt .7s ease-in-out}
@keyframes mscTilt{30%{transform:rotate(-5deg)}70%{transform:rotate(4deg)}}
:root[data-theme="dark"] [class^="msc-"]:not(.msc-box){filter:drop-shadow(0 0 .7px #f4efe4) drop-shadow(0 0 .7px #f4efe4)}
@media (prefers-color-scheme:dark){:root:not([data-theme]) [class^="msc-"]:not(.msc-box){filter:drop-shadow(0 0 .7px #f4efe4) drop-shadow(0 0 .7px #f4efe4)}}
@media (max-width:640px){.msc-hug,.msc-flat,.msc-peek{height:48px}}
@media print{[class^="msc-"]{display:none!important}}
@media (prefers-reduced-motion:reduce){.msc-on,.msc-peek:hover,.msc-hug:hover,.msc-flat:hover,.msc-sleep:hover{animation:none}}
</style>
<div id="mscBank" hidden>""" + img("hug", "peek") + img("flat", "flat") + """</div>
<script>
(function () {
  var bank = document.getElementById("mscBank"); if (!bank) return;
  function take(c) { return bank.querySelector(".msc-" + c); }
  function box(el) { if (getComputedStyle(el).position === "static") el.classList.add("msc-box"); return el; }
  // 1. 頁尾線上探頭
  var ft = document.querySelector("footer");
  if (ft) box(ft).appendChild(take("peek"));
  // 2. 中段某個標題前面放趴扁那隻（自己佔一行）。兩隻同高，只放兩隻，不堆在頁尾
  var mn = document.querySelector("main") || document.body;
  var hs = [].filter.call(mn.querySelectorAll("h2"), function (h) {
    var p = h.parentElement, d = p && getComputedStyle(p).display;
    return h.offsetParent !== null && h.getBoundingClientRect().width > 260 && d !== "flex" && d !== "grid" &&
      !h.closest("details:not([open]),figure,table,.dv,.bw");
  });
  function before(h, c) { var im = take(c); h.parentNode.insertBefore(im, h); }
  if (hs.length >= 2) before(hs[Math.floor(hs.length / 2)], "flat");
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
          m.remove(); return; }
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
