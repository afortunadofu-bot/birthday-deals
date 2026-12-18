"""回到最上面／到最下面的圓鈕。作品集主站本來就有（build_profile 的 #toTop/#toEnd），
分析筆記、請款預估、人力試算這些頁沒有，所以跟著吉祥物一起注入：頁面上已經有就不再加。"""

FAB = r"""
<style>
.fab2{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));
  display:flex;flex-direction:column;gap:10px;z-index:60}
.fab2 button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(224,173,58,.45);background:#15140f;color:#e0ad3a;
  display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.18);
  opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .25s,transform .25s,visibility .25s,background .2s}
.fab2 button.show{opacity:1;visibility:visible;transform:none}
.fab2 button:hover{background:#e0ad3a;color:#15140f}
/* 手機：底部導覽列和右緣捲動條已經夠用，上下圓鈕會蓋到內容（測速報告 2026-12-18） */
@media (max-width:620px){.fab2{display:none!important}}
.fab2 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:640px){.fab2{right:12px;bottom:max(14px,env(safe-area-inset-bottom))}.fab2 button{width:42px;height:42px}}
@media (prefers-reduced-motion:reduce){.fab2 button{transition:none}}
@media print{.fab2{display:none!important}}
</style>
<script>
(function () {
  if (document.getElementById("toTop")) return;
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var box = document.createElement("div"); box.className = "fab2";
  box.innerHTML = '<button type="button" class="t" aria-label="' + (en ? "Back to top" : "回到最上面") + '" title="' + (en ? "Back to top" : "回到最上面") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg></button>'
    + '<button type="button" class="e" aria-label="' + (en ? "Jump to bottom" : "到最下面") + '" title="' + (en ? "Jump to bottom" : "到最下面") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg></button>';
  document.body.appendChild(box);
  var t = box.querySelector(".t"), e = box.querySelector(".e");
  var smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  t.onclick = function () { scrollTo({ top: 0, behavior: smooth }); };
  e.onclick = function () { scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth }); };
  function f() {
    var h = document.documentElement, y = h.scrollTop || document.body.scrollTop, max = h.scrollHeight - h.clientHeight;
    var long = max > h.clientHeight * 0.5;
    t.classList.toggle("show", long && y > 300);
    e.classList.toggle("show", long && max - y > 300);
  }
  addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); f();
})();
</script>
"""
