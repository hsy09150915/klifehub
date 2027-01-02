/* ===== 사이트 공통 설정 (언어는 이 파일 하나만 고치면 모든 페이지에 적용됩니다) =====
   언어 추가: langs 에 한 줄 추가, soon 에 "준비 중" 문구 추가
   번역본 추가: pages 의 해당 글에 언어 코드와 파일 이름 추가
   각 페이지는 <select class="lang" data-lang-page="글이름"></select> 한 줄만 있으면 됩니다. */
window.__GU=function(f){var M={"ko.html":__ROOT+"ko/","index.html":__ROOT+"en/","glossary-ko.html":__ROOT+"ko/glossary/","guide-stay-ko.html":__ROOT+"ko/housing/stay/","guide-lodging-ko.html":__ROOT+"ko/housing/lodging/","guide-agent-ko.html":__ROOT+"ko/housing/agent/","guide-house-ko.html":__ROOT+"ko/housing/house-types/","guide-docs-ko.html":__ROOT+"ko/housing/documents/","guide-contract-ko.html":__ROOT+"ko/housing/contract/","guide-report-ko.html":__ROOT+"ko/housing/report/","guide-deposit-ko.html":__ROOT+"ko/housing/deposit/","guide-app-ko.html":__ROOT+"ko/housing/apps/","guide-move-ko.html":__ROOT+"ko/housing/address/","guide-fixeddate-ko.html":__ROOT+"ko/housing/fixed-date/","guide-landlord-ko.html":__ROOT+"ko/housing/landlord/","page-about-ko.html":__ROOT+"ko/about/","page-sources-ko.html":__ROOT+"ko/sources/","page-contact-ko.html":__ROOT+"ko/contact/","page-privacy-ko.html":__ROOT+"ko/privacy/","page-terms-ko.html":__ROOT+"ko/terms/","cat-finding-ko.html":__ROOT+"ko/guides/finding/","cat-moving-ko.html":__ROOT+"ko/guides/moving/","cat-settling-ko.html":__ROOT+"ko/guides/settling/","cat-leaving-ko.html":__ROOT+"ko/guides/leaving/","cat-life-ko.html":__ROOT+"ko/guides/life/","cat-finding-en.html":__ROOT+"en/guides/finding/","cat-moving-en.html":__ROOT+"en/guides/moving/","cat-settling-en.html":__ROOT+"en/guides/settling/","cat-leaving-en.html":__ROOT+"en/guides/leaving/","cat-life-en.html":__ROOT+"en/guides/life/"};return M[f]||f};
/* 글 정렬: 날짜(d)가 있는 글은 최신이 위, 날짜가 없는 글("준비 중")은 계획한 순서대로 그 아래 */
window.__sortGuides=function(list){
  var a=list.filter(function(g){return g.d}),b=list.filter(function(g){return !g.d});
  a=a.map(function(g,i){return {g:g,i:i}}).sort(function(x,y){return x.g.d<y.g.d?1:x.g.d>y.g.d?-1:x.i-y.i}).map(function(o){return o.g});
  return a.concat(b);
};
var __ROOT=(document.currentScript&&document.currentScript.getAttribute("data-root"))||"";
(function(){
var SITE={
  langs:[
    {code:"ko",name:"한국어"},
    {code:"en",name:"English"},
    {code:"vi",name:"Tiếng Việt"},
    {code:"zh",name:"中文"}
  ],
  soon:{ko:"준비 중",en:"soon",vi:"sắp có",zh:"即将推出"},
  label:{ko:"언어",en:"Language",vi:"Ngôn ngữ",zh:"语言"},
  pages:{
    home:{ko:__ROOT+"ko/",en:__ROOT+"en/"},
    glossary:{ko:__ROOT+"ko/glossary/"},
    stay:{ko:__ROOT+"ko/housing/stay/"},
    lodging:{ko:__ROOT+"ko/housing/lodging/"},
    agent:{ko:__ROOT+"ko/housing/agent/"},
    house:{ko:__ROOT+"ko/housing/house-types/"},
    docs:{ko:__ROOT+"ko/housing/documents/"},
    contract:{ko:__ROOT+"ko/housing/contract/"},
    report:{ko:__ROOT+"ko/housing/report/"},
    deposit:{ko:__ROOT+"ko/housing/deposit/"},
    app:{ko:__ROOT+"ko/housing/apps/"},
    move:{ko:__ROOT+"ko/housing/address/"},
    fixeddate:{ko:__ROOT+"ko/housing/fixed-date/"},
    landlord:{ko:__ROOT+"ko/housing/landlord/"},
    about:{ko:__ROOT+"ko/about/"},
    sources:{ko:__ROOT+"ko/sources/"},
    contact:{ko:__ROOT+"ko/contact/"},
    privacy:{ko:__ROOT+"ko/privacy/"},
    terms:{ko:__ROOT+"ko/terms/"},
    cat_finding:{ko:__ROOT+"ko/guides/finding/",en:__ROOT+"en/guides/finding/"},
    cat_moving:{ko:__ROOT+"ko/guides/moving/",en:__ROOT+"en/guides/moving/"},
    cat_settling:{ko:__ROOT+"ko/guides/settling/",en:__ROOT+"en/guides/settling/"},
    cat_leaving:{ko:__ROOT+"ko/guides/leaving/",en:__ROOT+"en/guides/leaving/"},
    cat_life:{ko:__ROOT+"ko/guides/life/",en:__ROOT+"en/guides/life/"}
  }
};

var css=".lang{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 12px;height:36px;box-sizing:border-box;font-size:.86rem;color:var(--fg)}"
 +"@media(max-width:719px){.lang{padding:0 6px;width:86px;text-overflow:ellipsis}}"
 +"@media(max-width:560px){.lang{height:34px;font-size:.8rem}}"
 +"@media(max-width:340px){.lang{width:78px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var cur=(document.documentElement.lang||"ko").slice(0,2);
document.querySelectorAll("select[data-lang-page]").forEach(function(sel){
  var map=SITE.pages[sel.getAttribute("data-lang-page")]||{};
  sel.setAttribute("aria-label",SITE.label[cur]||"Language");
  sel.innerHTML=SITE.langs.map(function(l){
    var url=map[l.code];
    if(l.code===cur)return '<option value="" selected>'+l.name+'</option>';
    if(url)return '<option value="'+url+'">'+l.name+'</option>';
    return '<option disabled>'+l.name+' ('+(SITE.soon[cur]||"soon")+')</option>';
  }).join("");
  sel.addEventListener("change",function(){if(sel.value)location.href=sel.value});
});
})();

/* ===== 글자 크기 조절 (모든 페이지 공통, 머리말에 자동으로 들어갑니다) =====
   본문과 푸터만 확대하고 머리말은 그대로 둡니다. 단계는 levels 에서 바꿉니다. */
var FS={levels:[100,115,130],label:{ko:["글자 작게","글자 크게"],en:["Smaller text","Larger text"],vi:["Chữ nhỏ hơn","Chữ lớn hơn"],zh:["缩小字号","放大字号"]},key:"ksn-fs"};
(function(){
  var cs=document.createElement("style");
  cs.textContent=".fs{display:inline-flex;border:1px solid var(--line);border-radius:999px;background:var(--card);overflow:hidden;flex:0 0 auto}"
   +".fs button{border:0;background:none;color:var(--fg);font-family:inherit;font-weight:700;line-height:1;padding:0;width:34px;height:34px;cursor:pointer;font-size:.86rem}"
   +".fs button+button{border-left:1px solid var(--line)}"
   +".fs button:hover:not(:disabled){background:var(--soft);color:var(--brand)}"
   +".fs button:disabled{color:#b5bbc0;cursor:default}"
   +"@media(max-width:560px){.fs button{width:28px;height:32px;font-size:.8rem}}"
   +".logo{display:flex;align-items:center;flex:0 0 auto}.logo img{display:block;height:36.1px;width:auto}"
   +"@media(max-width:430px){.bar{gap:8px}.logo{font-size:1rem}.travel{font-size:.82rem}.lang{width:72px}}"
   +"@media(max-width:380px){.logo{font-size:.92rem}.bar{gap:6px}.lang{width:64px}}"
   +"@media(max-width:340px){.fs{display:none}}";
  document.head.appendChild(cs);
  var cur=0;
  try{var v=parseInt(localStorage.getItem(FS.key),10);if(v>=0&&v<FS.levels.length)cur=v}catch(e){}
  var box=null;
  function apply(){
    var z=FS.levels[cur]/100;
    window.__fsz=z;
    var els=document.querySelectorAll("main,footer");
    for(var i=0;i<els.length;i++)els[i].style.zoom=z===1?"":String(z);
    /* 글자를 키워도 본문의 왼쪽 시작선이 머리말 로고와 같게 두고, 커진 글자는 오른쪽과 아래로 늘어나게 합니다.
       (확대된 영역의 가로 폭을 1080px 기준으로 되돌려, 가운데 정렬 때문에 왼쪽으로 밀리는 것을 막습니다) */
    var ws=document.querySelectorAll("main .wrap,footer .wrap");
    for(var k=0;k<ws.length;k++){
      if(z===1){ws[k].style.maxWidth="";ws[k].style.paddingLeft="";ws[k].style.paddingRight=""}
      else{ws[k].style.maxWidth=(1080/z)+"px";ws[k].style.paddingLeft=ws[k].style.paddingRight=(20/z)+"px"}
    }
    /* 아이콘 줄은 너무 커지면 화면을 넘으므로 1.15배까지만 */
    var ps=document.querySelectorAll(".path");
    /* 휴대폰 폭(720 미만)에서는 아이콘 줄을 키우지 않아 항상 한 줄로 둡니다. 공간을 아끼기 위해서입니다. */
    var phone=window.innerWidth<720;
    for(var j=0;j<ps.length;j++){
      /* 머리말 안의 아이콘 줄은 확대되지 않으므로 크기를 건드리지 않습니다(건드리면 오히려 작아집니다). 확대되는 본문 안의 줄만 조정합니다. */
      var zoomed=ps[j].closest("main,footer");
      ps[j].style.zoom=!zoomed?"":(phone?(z>1?String(1/z):""):(z>1.15?String(1.15/z):""));ps[j].classList.remove("big")}
    if(box){var bs=box.children;bs[0].disabled=cur===0;bs[1].disabled=cur===FS.levels.length-1}
  }
  var bar=document.querySelector(".bar");if(!bar){apply();return}
  var lang=(document.documentElement.lang||"ko").slice(0,2);
  var L=FS.label[lang]||FS.label.en;
  box=document.createElement("div");box.className="fs";box.setAttribute("role","group");
  box.innerHTML='<button type="button" aria-label="'+L[0]+'">가&minus;</button><button type="button" aria-label="'+L[1]+'">가+</button>';
  var sel=bar.querySelector("select.lang");
  if(sel)bar.insertBefore(box,sel);else bar.appendChild(box);
  box.children[0].addEventListener("click",function(){if(cur>0){cur--;save()}});
  box.children[1].addEventListener("click",function(){if(cur<FS.levels.length-1){cur++;save()}});
  function save(){try{localStorage.setItem(FS.key,String(cur))}catch(x){}apply()}
  apply();window.addEventListener("resize",apply);
})();

/* ===== 글 속 용어를 누르면 뜨는 팝업 =====
   글의 용어 링크(glossary-ko.html#용어)를 누르면 사전으로 가지 않고 팝업으로 설명을 보여 줍니다.
   팝업 아래의 링크로 사전 페이지에 갈 수 있습니다. 자바스크립트가 꺼져 있으면 원래대로 사전 페이지로 이동합니다. */
(function(){
  var SEL='a.gl[href*="glossary/#"]';
  if(!document.querySelector(SEL)&&!document.querySelector('.sample [data-ex]'))return;
  var lang=(document.documentElement.lang||"ko").slice(0,2);
  var T={ko:{close:"닫기",more:"용어 사전에서 자세히 보기",moreRows:"용어 사전에서 등기부 예시와 함께 보기",see:"함께 보기"},
         en:{close:"Close",more:"See in the glossary",moreRows:"See in the glossary with a sample",see:"See also"}}[lang]||{close:"Close",more:"See in the glossary",moreRows:"See in the glossary",see:"See also"};
  var css=".glp-back{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(20,32,31,.45);z-index:90;display:none}"
   +".glp{position:fixed;z-index:91;left:0;right:0;bottom:0;display:none;background:#fff;color:#1d2328;border-radius:18px 18px 0 0;max-height:78vh;overflow:auto;padding:20px 22px 28px;box-shadow:0 -6px 24px rgba(0,0,0,.18);font-size:.93rem;line-height:1.85;text-align:left;word-break:keep-all;overflow-wrap:break-word}"
   +"@media(min-width:720px){.glp{left:50%;right:auto;top:50%;bottom:auto;width:min(560px,92vw);max-height:80vh;border-radius:18px;transform:translate(-50%,-50%);box-shadow:0 12px 40px rgba(0,0,0,.25)}}"
   +".glp.on,.glp-back.on{display:block}"
   +".glp .hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin:0 0 6px}"
   +".glp h3{margin:0;font-size:1.05rem;line-height:1.4}"
   +".glp .x{flex:0 0 auto;width:44px;height:44px;margin:-8px -10px 0 0;border:0;background:none;color:#5b6670;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:50%}"
   +".glp .x:hover{background:#f1efe9}.glp .x svg{width:22px;height:22px}"
   +".glp .s{margin:0 0 16px;font-size:.93rem;line-height:1.65;font-weight:700}"
   +".glp p{margin:0 0 16px;font-size:.93rem}"
   +".glp .glt{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline dotted #1f5f5b;text-underline-offset:4px;text-decoration-thickness:2px}"
   +".glp .glt:hover{color:#1f5f5b}"
   +".glp .w{background:#fbeeea;border-left:4px solid #9a3b2e;border-radius:8px;padding:12px 16px;margin:0 0 16px;font-size:.86rem}"
   +".glp .w b{display:block;color:#9a3b2e;margin-bottom:2px}"
   +".glp .more{display:block;margin-top:20px;padding:14px 16px;border-radius:12px;background:#e8f1ef;color:#1f5f5b;font-weight:700;text-decoration:none;text-align:center;line-height:1.5}"
   +".glp .more:hover{background:#d5e6e2}"
   +".glp .pts{list-style:none;margin:0 0 12px;padding:0}.glp .pts li{position:relative;padding:0 0 0 20px;margin:0 0 10px}.glp .pts li::before{content:\"\";position:absolute;left:3px;top:.72em;width:7px;height:7px;border-radius:50%;background:#1f5f5b}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var back=document.createElement("div");back.className="glp-back";
  var box=document.createElement("div");box.className="glp";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-live","polite");
  document.body.appendChild(back);document.body.appendChild(box);
  var opener=null,isOpen=false,map=null;
  function slug(id){return id.replace(/\s+/g,"-")}
  function load(cb){
    if(window.GL){if(!map){map={};GL.TERMS.forEach(function(t){map[slug(t.id)]=t})}return cb()}
    var sc=document.createElement("script");sc.src=__ROOT+"assets/glossary-data.js";sc.onload=function(){load(cb)};document.head.appendChild(sc);
  }
  function esc(x){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
  function lk(text){
    return text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,function(m,id,label){
      label=(label||id).replace(/<br>/g," ");
      return map[slug(id)]?'<button type="button" class="glt" data-t="'+esc(id)+'">'+label+'</button>':label;
    });
  }
  function fill(t){
    if(t.custom){
      var hc='<div class="hd"><h3>'+esc(t.id)+'</h3><button type="button" class="x" aria-label="'+T.close+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+t.html;
      box.innerHTML=hc;box.scrollTop=0;return;
    }
    var rows=t.rows||t.full;
    var h='<div class="hd"><h3>'+esc(t.id)+'</h3><button type="button" class="x" aria-label="'+T.close+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    h+='<p class="s">'+lk(t.short)+'</p>';
    h+=t.body.map(function(p){return '<p>'+lk(p)+'</p>'}).join("");
    if(t.warn)h+='<div class="w"><b>'+t.warn[0]+'</b>'+lk(t.warn[1])+'</div>';
    h+='<a class="more" href="'+__ROOT+'ko/glossary/#'+slug(t.id)+'">'+(rows?T.moreRows:T.more)+' &rarr;</a>';
    box.innerHTML=h;box.scrollTop=0;
  }
  function show(t,from){
    fill(t);
    var z=window.__fsz||1;box.style.zoom=z===1?"":String(z);
    if(!isOpen){
      isOpen=true;opener=from||null;
      back.classList.add("on");box.classList.add("on");
      document.documentElement.style.overflow="hidden";
      try{history.pushState({glp:1},"")}catch(e){}
    }
    var x=box.querySelector(".x");if(x)x.focus({preventScroll:true});
  }
  function hide(){
    if(!isOpen)return;isOpen=false;
    back.classList.remove("on");box.classList.remove("on");
    document.documentElement.style.overflow="";
    if(opener&&opener.focus)opener.focus({preventScroll:true});
  }
  function close(){
    if(!isOpen)return;
    if(history.state&&history.state.glp){history.back()}else{hide()}
  }
  window.addEventListener("popstate",function(){if(isOpen)hide()});
  back.addEventListener("click",close);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&isOpen)close()});
  box.addEventListener("click",function(e){
    if(e.target.closest(".x")){close();return}
    var g=e.target.closest(".glt");
    if(g){var t=map[slug(g.getAttribute("data-t"))];if(t)fill(t)}
  });
  document.addEventListener("click",function(e){
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest(SEL);if(!a)return;
    if(!window.GL||!map){return}      // 데이터가 아직 없으면 원래 링크대로 이동
    var h=a.getAttribute("href").split("#")[1]||"";
    try{h=decodeURIComponent(h)}catch(x){}
    var t=map[h];if(!t)return;
    e.preventDefault();show(t,a);
  });
  /* 예시 서류의 칸을 누르면 설명이 뜨는 팝업 (용어 팝업과 같은 창을 써요) */
  function exOpen(el){
    var keys=(el.getAttribute("data-ex")||"").split(/\s+/),html="",title="";
    keys.forEach(function(k,i){
      var ex=document.getElementById(k);if(!ex)return;
      if(i===0)title=ex.getAttribute("data-t")||"";
      else html+='<h4 style="margin:18px 0 6px;font-size:.95rem">'+esc(ex.getAttribute("data-t")||"")+'</h4>';
      html+=ex.innerHTML;
    });
    if(!html)return;
    show({id:title,custom:true,html:html},el);
  }
  document.addEventListener("click",function(e){
    var el=e.target.closest(".sample [data-ex]");if(!el||e.target.closest("a"))return;
    e.preventDefault();exOpen(el);
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Enter"&&e.key!==" ")return;
    var el=e.target.closest&&e.target.closest(".sample [data-ex]");if(!el)return;
    e.preventDefault();exOpen(el);
  });
  load(function(){});
})();

/* ===== 맨 위로 버튼 (모든 페이지 공통) ===== */
(function(){var b=document.getElementById("totop");if(!b)return;
  function chk(){b.classList.toggle("show",window.scrollY>500)}
  window.addEventListener("scroll",chk,{passive:true});chk();
  b.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
})();
