"""右緣捲動條：上下滑時亮起、旁邊標出現在在哪一區；亮著時可以按住拖（她 2026-12-17 要的，「都加」＝每一頁）。
首頁外框（build_profile）和分析筆記（theme）共用這一份。"""

SCRUB_CSS = """/* 右緣捲動條：上下滑時亮起來、旁邊顯示現在在哪一區；按住可以一路拖（她 2026-12-17 要的） */
.scr{position:fixed;right:max(2px,env(safe-area-inset-right));top:84px;bottom:190px;width:26px;z-index:16;pointer-events:none;opacity:0;transition:opacity .25s}
.scr.on,.scr.drag{opacity:1}
.scr.long{opacity:1}.scr.long:not(.on):not(.drag) .scr-t{opacity:.35}.scr.long .scr-t{pointer-events:auto}.scr.long:not(.on):not(.drag) .scr-b{display:none}
.scr-t{position:absolute;top:0;right:0;width:26px;height:56px;cursor:grab;touch-action:none;display:block}
.scr-t::before{content:"";position:absolute;right:5px;top:0;bottom:0;width:5px;border-radius:3px;background:#e0ad3a;box-shadow:0 0 0 1px rgba(21,20,15,.3);transition:width .15s}
.scr.drag .scr-t::before{width:9px}
.scr-b{position:absolute;right:36px;top:0;display:flex;flex-direction:column;gap:2px;margin:0;
  padding:10px 16px 10px 14px;border-radius:16px;white-space:nowrap;line-height:1.25;font-family:inherit;
  background:rgba(23,21,16,.94);color:#f4efe4;border:1px solid rgba(224,173,58,.32);
  box-shadow:0 14px 34px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.05);
  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.scr-b:empty{display:none}
.scr-b s,.scr-b u{text-decoration:none;display:flex;align-items:center;gap:10px;max-width:64vw;position:relative;padding:3px 0 3px 18px}
.scr-b s::before,.scr-b u::before{content:"";position:absolute;left:4px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:rgba(244,239,228,.45)}
.scr-b::before{content:"";position:absolute;left:20.5px;top:18px;bottom:18px;width:1px;background:rgba(244,239,228,.16)}
.scr-b em{font-style:normal;overflow:hidden;text-overflow:ellipsis}
.scr-b s{font-size:14px;font-weight:500;color:rgba(244,239,228,.72)}
.scr-b s.n2{font-size:13px;color:rgba(244,239,228,.42)}
.scr-b s.n2::before{width:4px;height:4px;margin-top:-2px;left:4.5px}
.scr-b u{font-size:17px;font-weight:700;color:#f0c35a;padding-top:6px;padding-bottom:6px;letter-spacing:.01em}
.scr-b u::before{left:1px;width:11px;height:11px;margin-top:-5.5px;background:#e0ad3a;box-shadow:0 0 0 4px rgba(224,173,58,.18)}
@media (prefers-reduced-motion:reduce){.scr,.scr-t::before{transition:none}}"""

SCRUB_JS = r"""
(function(){
var R=document.documentElement; if(R.classList.contains("emb")) return;
var box=document.getElementById("scr"); if(!box) return;
var th=box.querySelector(".scr-t"), bb=box.querySelector(".scr-b"), drag=false, hideT=0, secs=[];
function vis(e){ return e.offsetHeight>0&&!e.closest("dialog,.lb,nav,header,footer"); }
// 有 id 的區塊（含 h2）優先；不夠三個就改用頁面上的 h2 當標記（案例頁、分析筆記）
function collect(){ secs=[].filter.call(document.querySelectorAll("section[id],.blk[id]"),function(s){ return s.querySelector("h2")&&vis(s); });
  if(secs.length<3) secs=[].filter.call(document.querySelectorAll("h2"),vis);
  if(secs.length<3) secs=[].filter.call(document.querySelectorAll("main h2,main h3,article h2,article h3"),vis); }
function name(s){ var h=/^H[23]$/.test(s.tagName)?s:s.querySelector("h2"); return (h.innerText||h.textContent).replace(/\s+/g," ").trim().slice(0,20); }
function top0(){ return (R.dataset.lang||R.lang||"").indexOf("en")===0?"Top":"開頭"; }
function cur(){ var y=innerHeight*.35, c=null; secs.forEach(function(s){ if(s.getBoundingClientRect().top<=y) c=s; }); return c; }
function room(){ var r=box.getBoundingClientRect(); return {top:r.top, h:Math.max(1,r.height-th.offsetHeight)}; }
function pos(y){ var bt=box.getBoundingClientRect().top, bh=bb.offsetHeight||0, mid=bt+y+28, t=mid-bh/2;
  t=Math.max(64,Math.min(innerHeight-bh-96,t)); bb.style.transform="translateY("+Math.round(t-bt)+"px)"; }
function draw(){ var max=R.scrollHeight-innerHeight; if(max<=0) return; var p=Math.min(1,Math.max(0,scrollY/max)), y=p*room().h;
  th.style.transform="translateY("+y+"px)"; pos(y); var c=cur(), i=c?secs.indexOf(c):-1;
  if(!secs.length){ bb.textContent=""; return; }
  var up=[], dn=[], k;
  for(k=i-1;k>=Math.max(0,i-2);k--) up.unshift(name(secs[k]));
  if(i>=0&&i<2) up.unshift(top0());
  if(up.length>2) up=up.slice(-2);
  for(k=i+1;k<=Math.min(secs.length-1,i+2);k++) dn.push(name(secs[k]));
  bb.innerHTML=up.map(function(t,j){ return '<s class="'+(j===up.length-1?"n1":"n2")+'"><em>'+esc(t)+'</em></s>'; }).join("")
    +'<u><em>'+esc(c?name(c):top0())+'</em></u>'
    +dn.map(function(t,j){ return '<s class="'+(j===0?"n1":"n2")+'"><em>'+esc(t)+'</em></s>'; }).join(""); pos(y); }
function esc(t){ return t.replace(/[&<>]/g,function(m){ return {"&":"&amp;","<":"&lt;",">":"&gt;"}[m]; }); }
function show(){ if(R.scrollHeight-innerHeight<innerHeight*.6) return; box.classList.add("on"); clearTimeout(hideT); if(!drag) hideT=setTimeout(function(){ box.classList.remove("on"); },1100); }
collect();
function longp(){ box.classList.toggle("long", R.scrollHeight-innerHeight>=innerHeight*.6); }
longp(); addEventListener("load",function(){ collect(); longp(); draw(); });
new MutationObserver(function(){ draw(); }).observe(R,{attributes:true,attributeFilter:["data-lang","lang"]});
addEventListener("scroll",function(){ draw(); show(); },{passive:true});
addEventListener("resize",function(){ collect(); longp(); draw(); });
function to(e){ var r=room(), p=Math.max(0,Math.min(1,(e.clientY-r.top-th.offsetHeight/2)/r.h)); window.__jumpT=Date.now();
  window.scrollTo({top:p*(R.scrollHeight-innerHeight),behavior:"instant"}); }
th.addEventListener("pointerdown",function(e){ drag=true; collect(); box.classList.add("drag"); try{ th.setPointerCapture(e.pointerId); }catch(_){ } e.preventDefault(); show(); });
th.addEventListener("pointermove",function(e){ if(drag) to(e); });
function end(){ if(!drag) return; drag=false; box.classList.remove("drag"); show(); }
th.addEventListener("pointerup",end); th.addEventListener("pointercancel",end);
draw();
})();
"""

SCRUB_HTML = ('<div class="scr" id="scr" aria-hidden="true"><i class="scr-t"></i><b class="scr-b"></b></div>'
              '<style>' + SCRUB_CSS + '</style><script>' + SCRUB_JS + '</script>')
