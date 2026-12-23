;(window.__mcUnits=window.__mcUnits||{})["lake-editor"]=function(){
window.$22=async function(n,m,v){"use strict";const B=()=>v?.$31()?Array.from(document.querySelectorAll("#starOrbit button img")):[];await Promise.all([document.fonts?.ready,...B().map(o=>o.decode().catch(()=>{}))]);const y=await window.starEngine.capture(),e=y.getContext("2d"),g=(document.querySelector("#starStage #gl")||document.getElementById("starStage"))?.getBoundingClientRect()||{left:0,top:0,width:innerWidth,height:innerHeight};if(!g.width||!g.height)throw new Error("画面尚未准备好，请稍后重试");const C=y.width/g.width,P=y.height/g.height,s=o=>parseFloat(o)||0;m.draw(e,y.width,y.height,window.starEngine.time()),e.save(),e.scale(C,P),e.translate(-g.left,-g.top);function E(o){let c=1;for(let d=o;d;d=d.parentElement){const a=getComputedStyle(d);if(a.display==="none"||a.visibility!=="visible")return 0;c*=Number(a.opacity)}return c}function S(o){const c=o.parentElement,d=c.getBoundingClientRect(),a=E(c);if(!a||!o.naturalWidth||!d.width||!d.height)return;const i=getComputedStyle(c),u=s(i.width),p=s(i.height),h=s(i.paddingLeft)+s(i.borderLeftWidth),r=s(i.paddingTop)+s(i.borderTopWidth),f=u-h-s(i.paddingRight)-s(i.borderRightWidth),w=p-r-s(i.paddingBottom)-s(i.borderBottomWidth);if(f<=0||w<=0)return;const x=new DOMMatrix(i.transform==="none"?void 0:i.transform);e.save(),e.globalAlpha=a,e.translate(d.left+d.width/2,d.top+d.height/2),e.transform(x.m11,x.m12,x.m21,x.m22,0,0),e.translate(-u/2,-p/2),e.fillStyle="#ffdb8b",e.fillRect(u/2-1,-18,2,18),e.beginPath(),e.arc(u/2,-18,4,0,Math.PI*2),e.fill(),e.fillStyle="#d6ad64",e.fillRect(u/2-6,-6,12,7),e.fillStyle=i.backgroundColor,e.shadowColor="rgba(4,8,23,.52)",e.shadowBlur=12*C,e.shadowOffsetY=4*P,e.beginPath(),e.roundRect?e.roundRect(0,0,u,p,s(i.borderTopLeftRadius)):e.rect(0,0,u,p),e.fill(),e.shadowColor="transparent",e.strokeStyle=i.borderTopColor,e.lineWidth=s(i.borderTopWidth),e.stroke(),e.roundRect&&(e.beginPath(),e.roundRect(h,r,f,w,s(getComputedStyle(o).borderTopLeftRadius)),e.clip());const k=Math.max(f/o.naturalWidth,w/o.naturalHeight),T=f/k,M=w/k;e.drawImage(o,(o.naturalWidth-T)/2,(o.naturalHeight-M)/2,T,M,h,r,f,w),e.restore()}function R(o){const c=document.createRange(),d=[],a=document.createTreeWalker(o,NodeFilter.SHOW_TEXT);let i;for(;a.nextNode();){const u=a.currentNode;let p=0;for(const h of u.data){if(c.setStart(u,p),p+=h.length,h===`
`){i=null;continue}c.setEnd(u,p);const r=c.getBoundingClientRect();!r.height||!r.width&&!h.trim()||((!i||Math.abs(i.top-r.top)>r.height*.48)&&(i={text:"",left:r.left,right:r.right,top:r.top,height:r.height},d.push(i)),i.text+=h,i.left=Math.min(i.left,r.left),i.right=Math.max(i.right,r.right))}}return d}function A(o){const c=E(o);if(!c||!o.textContent.trim())return;const d=o.getBoundingClientRect(),a=getComputedStyle(o),i=Math.max(g.left,d.left+s(a.paddingLeft)),u=Math.min(g.left+g.width,d.right-s(a.paddingRight));if(u<=i||!d.height)return;e.save(),e.globalAlpha=c,e.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,e.direction=a.direction,e.textAlign="center",e.textBaseline="alphabetic","letterSpacing"in e&&(e.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),e.fillStyle=a.color;const p=a.textShadow.match(/^(.+?) ([-.\d]+)px ([-.\d]+)px ([.\d]+)px/);p&&(e.shadowColor=p[1],e.shadowOffsetX=s(p[2])*C,e.shadowOffsetY=s(p[3])*P,e.shadowBlur=s(p[4])*C);for(const h of R(o)){const r=h.top+h.height/2;if(r<g.top||r>g.top+g.height||r<d.top||r>d.bottom)continue;const f=e.measureText(h.text),w=Math.min(u-i,f.width),x=Math.min(u-w/2,Math.max(i+w/2,(h.left+h.right)/2)),k=(f.fontBoundingBoxAscent-f.fontBoundingBoxDescent)/2;e.fillText(h.text,x,r+(Number.isFinite(k)?k:s(a.fontSize)*.32),u-i)}e.restore()}return B().sort((o,c)=>s(getComputedStyle(o.parentElement).zIndex)-s(getComputedStyle(c.parentElement).zIndex)).forEach(S),document.querySelectorAll("#giftPrelude h1,#giftRecipient,#titleScript,#mobileRecipient,#starPoem,#starSignature").forEach(A),e.restore(),new Promise((o,c)=>{y.toBlob(d=>d?o(d):c(new Error("图片生成失败，请重试")),"image/png")})},window.starReady.then(L=>{if(!L)return;const{$:n,active:m,album:v,air:B,configuration:y,engine:e,fonts:W,colors:g,$27:C,$26:P,$25:s,$24:E,$28:S,notice:R,$23:A,expand:o,defaults:c,remake:d}=L,a=n("shareModal"),i=n("previewDialog"),u=`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#070e1b">
  <meta name="referrer" content="no-referrer">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <title>星光圣诞树 · Merry Christmas</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="assets/first-fonts.ed562d801c1d.css">
  <link rel="stylesheet" href="assets/site.63439636cb06.css">
  <!-- STYLE -->
  <link rel="stylesheet" href="assets/lake.7fb04095cd71.css">
  <script defer src="assets/lake-stage.99930887b06f.js" data-unit="lake-stage"><\/script>
<script defer src="assets/lake.b66aed01ff01.js" data-unit="lake"><\/script>
<script defer src="assets/launch.ce79af9a2c49.js" data-scope="starlit-watch"><\/script>
</head>
<body class="starlit viewer pending">
  <main id="starStage">
<canvas id="gl" aria-label="拖动旋转，滚轮或双指缩放"></canvas>
<button class="star-hit" type="button" aria-label="打开圣诞礼盒"></button>
<audio loop preload="metadata" playsinline></audio>
<span class="star-music-status" role="status"></span>
<div class="star-render-error" role="alert" hidden></div>
</main>
  <section id="lakeStatus" role="status"><div class="gleam">✦</div><p>正在点亮星光…</p><a href="/" hidden>返回礼物馆</a></section>
    <section id="giftPrelude" aria-label="圣诞礼物">
    <div class="gift-title">
      <div class="gift-ornament" aria-hidden="true"><svg width="32" height="32" viewBox="-16 -16 32 32" fill="currentColor"><path d="M0-16Q1-2 11 0Q1 2 0 16Q-1 2-11 0Q-1-2 0-16Z"/><path d="M-7-7L0-2 7-7 2 0 7 7 0 2-7 7-2 0Z" opacity=".82"/></svg></div>
      <h1 lang="en">Merry Christmas</h1>
      <div id="giftRecipient" dir="auto"></div>
    </div>
  </section>

  <section id="greetingPanel" aria-label="圣诞祝福">
    <div id="titleWrap"><h1 id="titleScript">Merry Christmas</h1><span id="writingSpark" aria-hidden="true"></span></div>
    <div id="mobileRecipient"></div>
    <div id="starPoem"></div>
    <div id="starSignature"></div>
  </section>
  <button id="btnMobileWishCard" type="button" aria-label="轻触拆信"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/></svg>轻触拆信</button>
  <dialog id="starLetter" aria-labelledby="letterTitle">
    <article>
      <button id="closeLetter" type="button" aria-label="关闭信笺">×</button>
      <h2 id="letterTitle">Merry Christmas</h2>
      <div class="star-divider">✦</div>
      <div id="letterRecipient"></div>
      <div id="letterPoem"></div>
      <div id="letterSignature"></div>
    </article>
  </dialog>
  <div id="starOrbit" role="group" aria-label="回忆相册，点击照片放大" hidden></div>
<dialog id="starManage" class="sa-dialog" aria-labelledby="saTitle">
  <header>
    <h2 id="saTitle">管理相册</h2>
    <span id="saCount"></span>
    <button id="saDone" type="button" autofocus>完成</button>
  </header>
  <div id="saGrid"></div>
  <p id="saNote" role="status"></p>
  <footer>
    <button id="saAdd" type="button">添加照片</button>
    <button id="saRestore" type="button">恢复默认</button>
    <button id="saClear" type="button">清空</button>
  </footer>
  <input id="saFiles" type="file" accept="image/*" multiple hidden>
</dialog>
<dialog id="starZoom" class="sa-dialog" aria-label="圣诞照片贺卡">
  <button type="button" id="saExit" aria-label="关闭照片贺卡" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
  <div id="saViewport">
    <canvas role="img" aria-hidden="true"></canvas>
    <canvas role="img" aria-hidden="true"></canvas>
    <span id="saPending" role="status" hidden></span>
    <span id="saPage" aria-live="polite" aria-atomic="true"></span>
    <button type="button" id="saPrev" aria-label="上一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
    <button type="button" id="saNext" aria-label="下一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
  </div>
  <footer id="saGreeting">
    <svg viewBox="0 0 84 74" aria-hidden="true" class="sa-sprig">
      <g id="saPine" fill="none" stroke-linecap="round">
        <path d="M4 72Q14 52 29 43T58 12M11 60Q31 58 72 49M14 56Q21 37 18 12" stroke="#93794c" stroke-width="1.4"/>
        <path d="M16 52 4 29M18 46 9 23M19 39 7 12M19 29 15 8M18 24 20 4M20 30 26 10M20 37 29 18M18 47 27 27M13 55 24 37" stroke="#487682" stroke-width="1.9"/>
        <path d="M29 43 34 23M36 37 43 15M44 30 50 11M49 25 60 8M46 28 66 16M38 35 60 26M32 40 53 36M24 46 43 44" stroke="#2d5367" stroke-width="1.8"/>
        <path d="M26 58 44 49M34 56 57 44M46 54 65 43M57 52 77 46M53 53 73 56M41 55 64 60M31 57 54 64M23 59 42 65" stroke="#558481" stroke-width="1.9"/>
        <g fill="#c29750" stroke="#f8edcf"><circle cx="25" cy="52" r="4"/><circle cx="31" cy="49" r="3"/><circle cx="31" cy="55" r="3.5"/></g>
      </g>
    </svg>
    <svg viewBox="0 0 84 74" aria-hidden="true" class="sa-sprig"><use href="#saPine"/></svg>
    <div class="sa-script">Merry Christmas</div>
    <p id="saWish" aria-live="polite" aria-atomic="true"></p>
    <span class="sa-star" aria-hidden="true">✦</span>
  </footer>
</dialog>

  <div id="editorDock" hidden>
    <button type="button" id="btnDockToggle" aria-label="展开工具栏" aria-expanded="false" aria-controls="controls">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m14.5 5-7 7 7 7"/></svg>
    </button>
    <div class="dock-track"><div id="controls" role="group" aria-label="播放控制" inert aria-hidden="true"></div></div>
  </div>
  <div id="quickPopover" role="group" aria-label="快捷选项"></div>
  <button id="btnRestoreUi" type="button">显示控制</button>
  <!-- EDITOR -->
  <div id="shareToast" role="status"></div>
</body></html>
`;function p(t,l){const b=document.createElement("a");b.href=URL.createObjectURL(t),b.download=l,document.body.append(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(b.href),3e4)}const h=()=>({config:y(),photos:v.get()});let r=!0;const f=(0,window.$10)({snapshot:h,$11:()=>v.$32(),$12:R,$13:p,$14:()=>document.fonts.ready,$15:()=>r||v.busy()}),w=[n("inputTo"),n("inputPoem"),n("inputSig")];function x(){w.forEach((t,l)=>t.value=m[["to","poem","sig"][l]]),n("size").value=Math.round(m.letterSize*100)}function k(){n("editorCode").setAttribute("aria-checked",String(m.showCode)),n("musicSwitch").setAttribute("aria-checked",String(!m.muted));const t=Math.round(m.letterSize*100);n("fontName").textContent=W[m.letterStyle]+" · "+(t===100?"标准字号":t+"%"),n("fontSize").textContent=t+"%",n("shareAlbumHint").textContent=r?"相册准备中…":`回忆相册 · ${v.get().length}/12 张`;for(const l of["editPhotos","previewGift","btnAlbum"])n(l).disabled=r;n("beforePublish").inert=r}function T(t=0){k(),a.classList.contains("open")&&f.refresh(t)}A(T),c.then(()=>{r=!1,T()}),s(n("fontChips"),W,"letterStyle"),s(n("treeStyles"),g,"treeStyle"),s(n("songChoices"),C,"music"),n("editorCode").onclick=()=>S({showCode:!m.showCode}),n("musicSwitch").onclick=()=>S({muted:!m.muted}),n("size").oninput=t=>S({letterSize:Number(t.target.value)/100},220),n("inputTo").oninput=t=>S({to:E(t.target.value)},280),n("inputTo").onblur=t=>t.target.value=m.to,n("inputSig").oninput=t=>S({sig:t.target.value},280),n("inputPoem").oninput=t=>{const l=t.target.value.split(`
`);l.length>6&&(t.target.value=l.slice(0,5).concat(l.slice(5).join(" ")).join(`
`).slice(0,160),R("祝福语最多 6 行，多出的换行已合并")),S({poem:t.target.value},280)};const M={};n("changePoem").onclick=()=>{const t=n("poemKind").value,l=P[t],b=(M[t]??-1)+1;M[t]=b%l.length,l[M[t]]===m.poem&&(M[t]=(M[t]+1)%l.length),n("inputPoem").value=l[M[t]],S({poem:n("inputPoem").value})};function N(){o(!1),x(),k(),document.body.classList.add("editing"),e().pause(!0),a.classList.add("open"),f.open(),n("btnCloseShare").focus({preventScroll:!0})}function D(){if(f.busy||i.open||v.busy()||a.querySelector("dialog[open]"))return;a.classList.remove("open"),document.body.classList.remove("editing"),e().pause(!1),(n("editorDock").hidden?document.querySelector(".star-hit"):n("btnDockToggle")).focus({preventScroll:!0})}n("btnShare").onclick=N,n("btnCloseShare").onclick=D,a.onclick=t=>{t.target===a&&D()},a.onkeydown=t=>{if(t.key==="Escape"&&!document.querySelector("dialog[open]")&&D(),t.key==="Tab"){const l=[...a.querySelectorAll("button:not(:disabled),a[href],input,textarea,select,summary")].filter(j=>j.getClientRects().length),b=l[0],O=l.at(-1);t.shiftKey&&t.target===b?(t.preventDefault(),O.focus()):!t.shiftKey&&t.target===O&&(t.preventDefault(),b.focus())}};function z(){const t=n("draftPlayer");t&&(t.contentWindow?.starEngine?.pause(!0),t.$17=null,t.remove()),i.close(),n("previewGift").focus({preventScroll:!0})}n("previewGift").onclick=()=>{if(r||i.open||f.busy||v.busy())return;const t=document.createElement("iframe");t.id="draftPlayer",t.title="好友收到的礼物",t.allow="autoplay",t.referrerPolicy="no-referrer",t.$17=h(),t.$18=z,t.srcdoc=u,i.showModal(),i.prepend(t)},i.oncancel=t=>{t.preventDefault(),z()},n("exitPreview").onclick=z,n("btnExportPng").onclick=async()=>{const t=n("btnExportPng");if(!(t.disabled||f.busy||v.busy())){t.disabled=!0,t.textContent="正在保存…";try{await document.fonts.ready;const l=await window.$22(y(),B,v);p(l,"星光圣诞树.png"),f.$16()}catch{R("画面还在准备中，请稍后重试")}finally{t.disabled=!1,t.textContent="保存圣诞树画面 · PNG"}}},x(),k(),(d||new URLSearchParams(location.search).get("edit")==="1")&&N()});

};
