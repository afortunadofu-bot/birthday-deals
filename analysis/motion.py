"""首頁捲動動畫：一路滑下來，每一區進畫面時都有一點動作。

不改各區的 HTML，用 JS 在載入時幫要動的元素加 data-mo，進畫面才加 .mo-in。
有開「減少動態效果」的人一律直接顯示。
"""

MOTION = r"""
<style>
.mo [data-mo]{opacity:0;transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--mi,0)*70ms)}
.mo [data-mo=up]{transform:translateY(26px)}
.mo [data-mo=pop]{transform:scale(.82)}
.mo [data-mo=left]{transform:translateX(-28px)}
.mo [data-mo].mo-in{opacity:1;transform:none}
/* 區塊標題：字往上浮，下面畫一條金線 */
.mo .mo-h{position:relative}
.mo .mo-h::after{content:"";display:block;width:44px;height:3px;margin-top:12px;background:var(--gold,#e0ad3a);transform:scaleX(0);transform-origin:left;transition:transform .9s .25s cubic-bezier(.2,.8,.2,1)}
.mo .mo-h.mo-in::after{transform:scaleX(1)}
/* 工作證：從上面掛下來晃一下 */
.mo .bds>li[data-mo]{transform-origin:50% -20px;transform:translateY(-36px) rotate(-10deg);transition:opacity .4s,transform 1.1s cubic-bezier(.3,1.6,.5,1);transition-delay:calc(var(--mi,0)*60ms)}
.mo .bds>li[data-mo].mo-in{transform:rotate(var(--tilt,0deg))}
/* 點單：像收據機一樣從上往下印出來 */
.mo .pc-p[data-mo]{opacity:1;transform:rotate(1.2deg)}
.mo .pc-p[data-mo] .pc{clip-path:inset(0 0 100% 0);transition:clip-path 1.6s steps(28,end)}
.mo .pc-p[data-mo].mo-in .pc{clip-path:inset(0 0 -40px 0)}
@media (max-width:820px){.mo .pc-p[data-mo]{transform:none}}
/* 技能標籤一顆顆彈出 */
.mo .rows>[data-mo]{transition-duration:.3s,.35s;transition-delay:calc(var(--mi,0)*22ms)}
@media (max-width:620px){.mo :is(.hp,.fcs,.dms,.bds,.prs)>[data-mo]{transition-duration:.25s,.3s!important;transition-delay:0s!important}}
.mo .sks>[data-mo]{transition-duration:.45s,.5s;transition-timing-function:ease,cubic-bezier(.34,1.6,.6,1);transition-delay:calc(var(--mi,0)*28ms)}
@media (prefers-reduced-motion:reduce){.mo [data-mo],.mo .bds>li[data-mo]{opacity:1!important;transform:none!important;transition:none!important}
  .mo .pc-p[data-mo] .pc{clip-path:none!important}.mo .mo-h::after{transform:none;transition:none}}
</style>
<script>(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)) return;
  var root=document.documentElement; root.classList.add("mo");
  function tag(sel,kind,stagger){
    document.querySelectorAll(sel).forEach(function(g){
      var kids=stagger?[].slice.call(g.children):[g];
      kids.forEach(function(el,i){ if(el.closest(".rv")||el.hasAttribute("data-mo")) return; el.setAttribute("data-mo",kind); el.style.setProperty("--mi",Math.min(i,12)); });
    });
  }
  // 標題
  document.querySelectorAll("main section.blk>.bh h2, #where h2, .wrap>section>.bh h2, #postcard h2").forEach(function(h){ if(!h.closest(".rv")){ h.classList.add("mo-h"); h.setAttribute("data-mo","up"); } });
  tag(".bh>.bn, .bh>p","up",false);
  // 一組一組錯開出現
  tag(".hp, .fcs, .cert-l, .lk, .dms, .tz-p, .chips","up",true);
  tag(".bds","up",true);
  tag(".sks","pop",true);
  tag(".rows","left",true);
  tag(".ab>div, .ab>dl, .ab-r","up",false);
  tag(".pc-l","up",false); tag(".pc-p","print",false);
  tag(".jy-w","up",false); tag(".tl-pj","up",true);
  // 點單印完就把裁切拿掉；動畫沒跑完（分頁在背景、瀏覽器省電）也不會卡在看不見（嵐 2026-12-21 回報電腦版跑掉）
  function show(el){ el.classList.add("mo-in"); if(el.getAttribute("data-mo")==="print"){ var f=el.querySelector(".pc"); setTimeout(function(){ if(f) f.style.clipPath="none"; },1700); } }
  window.__moShow=show;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } });
  },{threshold:.12, rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll("[data-mo]").forEach(function(el){ io.observe(el); });
  // 已經在畫面上方（重新整理停在中間）的直接顯示，不要往回播
  document.querySelectorAll("[data-mo]").forEach(function(el){ if(el.getBoundingClientRect().bottom<0) show(el); });
  // 作品卡的整頁長圖：進到畫面就自己慢慢往下捲，到底停一下再回頂端；滑鼠移上去暫停，自己動過就交給使用者
  document.querySelectorAll(".bw-scroll").forEach(function(b){
    var on=false, hold=false, done=false, wait=1200, last=0, pos=0;
    function step(t){
      if(!on||done){ last=0; return; }
      var dt=last?Math.min(t-last,250):16; last=t;
      if(!hold){
        if(wait>0){ wait-=dt; }
        else{
          var max=b.scrollHeight-b.clientHeight;
          if(max<=4){ done=true; return; }
          if(pos>=max-1){ wait=1800; pos=0; b.scrollTo({top:0,behavior:"smooth"}); }
          else{ pos=Math.min(max,pos+dt*.06); b.scrollTop=pos; }
        }
      }
      requestAnimationFrame(step);
    }
    new IntersectionObserver(function(es){ es.forEach(function(e){
      var was=on; on=e.isIntersecting; if(on&&!was) requestAnimationFrame(step);
    }); },{threshold:.45}).observe(b);
    b.addEventListener("pointerenter",function(){ hold=true; });
    b.addEventListener("pointerleave",function(){ hold=false; wait=800; pos=b.scrollTop; });
    ["wheel","touchstart","keydown"].forEach(function(ev){ b.addEventListener(ev,function(){ done=true; },{passive:true}); });
  });
})();</script>
"""
