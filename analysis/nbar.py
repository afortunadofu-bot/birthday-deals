"""分析筆記（work/）的上方列：跟主站一樣的「名字｜中文·EN ◐ ☰」。
字都由 JS 依 <html lang> 填，不寫在 HTML 裡：notes_en 翻譯時不會把它當成要翻的段落，
英文頁、中文頁共用同一份。也給請款預估、人力試算那兩頁用（redact 腳本注入）。"""

NBAR = r"""
<style>
.nbar{position:sticky;top:0;z-index:40;background:#15140f;color:#f3efe6;border-bottom:1px solid rgba(255,255,255,.08)}
.nbar-in{max-width:1100px;margin:0 auto;padding:0 max(20px,env(safe-area-inset-left));height:56px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.nbar a{color:inherit;text-decoration:none}
.nb-name{font-family:"Noto Serif TC",Georgia,serif;font-weight:700;font-size:16px;letter-spacing:.02em;white-space:nowrap}
.nb-r{display:flex;align-items:center;gap:14px;font-size:14px}
.nb-l{opacity:.55;padding:6px 2px}.nb-l.on{opacity:1;font-weight:700}
.nb-sep{opacity:.4}
.nb-tog{background:none;border:0;color:inherit;font-size:18px;line-height:1;cursor:pointer;padding:6px 4px}
.nb-bg{background:none;border:0;cursor:pointer;padding:8px 2px 8px 8px;display:flex;flex-direction:column;gap:5px}
.nb-bg span{display:block;width:22px;height:2px;background:#f3efe6;transition:transform .2s}
.nb-bg.on span:first-child{transform:translateY(3.5px) rotate(45deg)}.nb-bg.on span:last-child{transform:translateY(-3.5px) rotate(-45deg)}
.nb-menu{position:fixed;top:56px;left:0;right:0;bottom:0;z-index:39;background:#15140f;color:#f3efe6;overflow:auto;padding:28px max(20px,env(safe-area-inset-left)) 60px}
.nb-menu[hidden]{display:none}
body:has(.nb-menu:not([hidden])) :is(.sp-cue,.fab2){display:none!important}
.nb-menu ul{list-style:none;margin:0 auto;padding:0;max-width:1100px}
.nb-menu li{border-bottom:1px solid rgba(255,255,255,.1)}
.nb-menu a{display:flex;justify-content:space-between;align-items:baseline;padding:14px 0;color:inherit;text-decoration:none;font-family:"Noto Serif TC",Georgia,serif;font-weight:700;font-size:clamp(17px,2vw,21px)}
.nb-menu a::after{content:"→";font-family:"IBM Plex Mono",monospace;font-weight:400;font-size:14px;opacity:.35;transition:transform .2s,opacity .2s}
.nb-menu a:hover::after{opacity:1;transform:translateX(4px)}
/* 選單排成三欄（嵐 2026-12-21：漢堡展開很醜，原本是瀏覽器預設的藍色底線字） */
.nb-cols{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:0 48px}
@media (max-width:760px){.nb-cols{grid-template-columns:1fr}}
.nb-menu a:hover{color:#e0ad3a}
.nb-menu .nb-h{max-width:1100px;margin:0 auto 6px;font-size:12px;letter-spacing:.16em;color:#e0ad3a;text-transform:uppercase}
.nb-menu .nb-h2{margin-top:30px}
.nb-cols .nb-h{margin:0 0 10px}.nb-cols .nb-h2{margin-top:0}@media (max-width:760px){.nb-cols .nb-h2{margin-top:28px}}
/* 舊的浮動切換鈕與標題區裡的 ◐ 交給上方列 */
body:has(.nbar) .lang-sw, body:has(.nbar) header.top .theme, body:has(.nbar) header.top .brand{display:none!important}
@media print{.nbar,.nb-menu{display:none!important}}
</style>
<div class="nbar"><div class="nbar-in">
  <a class="nb-name" href="#" data-k="home">Fu Sheng-Lan</a>
  <span class="nb-r">
    <a class="nb-l" data-k="zh" href="#"></a><span class="nb-sep">·</span><a class="nb-l" data-k="en" href="#">EN</a>
    <button class="nb-tog" type="button">◐</button>
    <button class="nb-bg" type="button" aria-expanded="false"><span></span><span></span></button>
  </span>
</div></div>
<nav class="nb-menu" hidden></nav>
<script>
(function () {
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var path = location.pathname, file = path.split("/").pop() || "index.html";
  var inEn = /\/work\/en\//.test(path), root = inEn ? "../../" : "../", work = inEn ? "../" : "";
  var bar = document.querySelector(".nbar");
  bar.querySelector('[data-k="home"]').href = root + "index.html";
  var zh = bar.querySelector('[data-k="zh"]'), ee = bar.querySelector('[data-k="en"]');
  zh.textContent = "中文";
  zh.href = inEn ? "../" + file : file; ee.href = inEn ? file : "en/" + file;
  (en ? ee : zh).classList.add("on");
  var L = en ? ["More pages", "Home", "Marketing, PR and social", "Design and photography", "Gallery", "Analysis and writing", "On the home page", "Selected cases", "About", "Live demos", "Contact and résumé", "Analysis notes", "All notes"]
             : ["其他頁面", "首頁", "行銷、公關與社群", "設計與攝影", "單位與作品牆", "分析筆記與文章", "首頁段落", "精選案例", "關於我", "可以點開的作品", "聯絡與履歷", "分析筆記", "全部筆記"];
  // 分兩組：獨立頁面、首頁裡的段落（她 2026-12-18：混在一起怪）
  var H = [root + "index.html", root + "marketing.html", root + "design.html", root + "gallery.html", root + "blog/"],
      H2 = [root + "index.html#featured", root + "index.html#about", root + "index.html#demos", root + "index.html#contact"];
  var m = document.querySelector(".nb-menu"), s = '<div class="nb-cols"><div><p class="nb-h">' + L[0] + '</p><ul>';
  for (var i = 0; i < H.length; i++) s += '<li><a href="' + H[i] + '">' + L[i + 1] + '</a></li>';
  s += '</ul></div><div><p class="nb-h nb-h2">' + L[6] + '</p><ul>';
  for (var j = 0; j < H2.length; j++) s += '<li><a href="' + H2[j] + '">' + L[j + 7] + '</a></li>';
  s += '</ul></div><div><p class="nb-h nb-h2">' + L[11] + '</p><ul><li><a href="index.html">' + L[12] + '</a></li></ul></div></div>';
  m.innerHTML = s;
  var bg = bar.querySelector(".nb-bg"), tog = bar.querySelector(".nb-tog");
  bg.setAttribute("aria-label", en ? "Menu" : "選單"); tog.setAttribute("aria-label", en ? "Light or dark" : "切換深淺色");
  bg.onclick = function () { var o = m.hidden; m.hidden = !o; bg.classList.toggle("on", o); bg.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) bg.click(); });
  tog.onclick = function () { var old = document.querySelector("header.top .theme, button.theme"); if (old) old.click(); else {
    var r = document.documentElement, d = r.dataset.theme === "dark" || (!r.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.theme = d ? "light" : "dark"; try { localStorage.setItem("sdl-theme", r.dataset.theme); } catch (e) {} } };
})();
</script>
"""
