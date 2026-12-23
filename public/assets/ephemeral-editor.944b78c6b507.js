;(window.__mcUnits=window.__mcUnits||{})["ephemeral-editor"]=function(){
window.$33.then(S=>{if(!S)return;const{$:n,edition:O,initial:w,configuration:T,$34:R,engine:y,notice:j,expand:q,remake:U}=S,r=n("shareModal"),s=n("previewDialog"),h=n("atelier"),c=n("inputTo"),l=n("inputPoem"),k=n("inputSig"),f=n("adjustLook"),g=O==="rose",F=`<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
    <meta name="theme-color" content="#030714">
    <title>昙花一现 · 月色琉璃</title>
    <link rel="icon" type="image/svg+xml" href="assets/ephemeral-icon.8d0adb368901.svg">
  <meta name="referrer" content="no-referrer">
<link rel="stylesheet" href="assets/first-fonts.ed562d801c1d.css"><link rel="stylesheet" href="assets/site.63439636cb06.css"><link rel="stylesheet" href="assets/postcard.e48ed2f3307c.css"><link rel="stylesheet" href="assets/ephemeral-skin.f5ecff7c1f87.css"><script defer src="assets/ephemeral-stage.82e248b0cea2.js" data-unit="ephemeral-stage"><\/script>
<script defer src="assets/postcard.ab3669d357e9.js" data-unit="postcard"><\/script>
<script defer src="assets/flower-ui.ec12f91da9b2.js" data-unit="flower-ui"><\/script>
<script defer src="assets/launch.ce79af9a2c49.js" data-scope="ephemeral-watch"><\/script></head><body class="flower viewer opened pending" data-edition="ephemeral">
    <main>
      <canvas id="stage" aria-label="一枝琉璃昙花，拖动旋转，滚轮或双指缩放，长按后松开绽放"></canvas>
      <header>
        <h1>昙花一现<span>EPHEMERAL</span></h1>
        <nav aria-label="展示设置">
          <button class="round" id="palette" aria-label="光影调色" title="光影调色" aria-expanded="false" aria-controls="atelier">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.4 10.8c0-4.4-4.2-8-9.4-8a9.2 9.2 0 0 0 0 18.4c2.5 0 3.2-1.7 2.1-3.4-1-1.6-.3-3.2 1.9-3.2h1.5c2.3 0 3.9-1.4 3.9-3.8Z"/>
              <g fill="currentColor" stroke="none"><circle cx="7" cy="14" r="1.35"/><circle cx="7.8" cy="9" r="1.35"/><circle cx="12.4" cy="7" r="1.35"/><circle cx="16.9" cy="9.5" r="1.35"/></g>
            </svg>
          </button>
          <button class="round" id="sound" aria-pressed="false" aria-label="开启声音" title="开启声音">
            <svg viewBox="0 0 24 24" class="equalizer" aria-hidden="true">
              <path d="M2 10v4M6 7v10M10 3v18M14 8v8M18 5v14M22 10v4"/>
            </svg>
          </button>
          <button class="round" id="screen" aria-pressed="false" aria-label="全屏" title="全屏">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path class="expand" d="M3 9V4Q3 3 4 3H9 M15 3H20Q21 3 21 4V9 M21 15V20Q21 21 20 21H15 M9 21H4Q3 21 3 20V15"/>
              <path class="shrink" d="M9 3V9H3 M21 9H15V3 M15 21V15H21 M3 15H9V21"/>
            </svg>
          </button>
        </nav>
      </header>
      <aside id="atelier" aria-labelledby="panel-title" hidden>
        <div class="panel-top">
          <h2 id="panel-title">光影调色<small>LIGHT &amp; COLOR</small></h2>
          <button id="cycle-colors" aria-pressed="false" title="每款停留约 7 秒，手动调色时停止">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3q.6 8.2 8 9-7.4.7-8 9-.6-8.3-8-9 7.4-.8 8-9ZM19 2v6m-3-3h6"/></svg>
            自动幻彩
          </button>
          <button id="close-panel" title="关闭调色台" aria-label="关闭调色台">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
          </button>
        </div>
        <div class="panel-body">
          <div class="preset-heading">
            <strong id="look-name" aria-live="polite">寒月凝霜</strong>
            <button id="recall" hidden>我的配色</button>
          </div>
          <div id="looks" role="group" aria-label="主题配色"></div>
          <div id="tones" role="group" aria-label="花朵颜色"></div>
          <div id="color-editor" hidden></div>
          <div id="material-controls"></div>
          <details>
            <summary>环境设置<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
            <div id="environment-controls"></div>
          </details>
          <details>
            <summary>露珠设置<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
            <div id="dew-controls"></div>
          </details>
        </div>
        <div class="panel-actions">
          <button id="restore">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8a8 8 0 1 1-.5 7M5 3v5h5"/></svg>
            恢复默认
          </button>
          <button id="save">保存配色</button>
          <span id="save-message" role="status"></span>
        </div>
      </aside>
      <div class="gestures">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7.7C3.5 8.5 2 10 2 11.8c0 2.6 4.5 4.7 10 4.7s10-2.1 10-4.7c0-1.8-1.5-3.3-4-4.1M9 13.4l3 3.1-3 3M12 3.5v6"/></svg>
        拖动旋转<i></i>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.1"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/></svg>
        <span class="desktop">滚轮缩放</span><span class="mobile">双指缩放</span>
      </div>
      <button id="reset" title="重置视角">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 10a8.5 8.5 0 1 1 2.1 8M3.5 4.5V10H9"/></svg>
        <span>重置视角</span>
      </button>
      <button id="bloom" aria-label="长按绽放">
        <span class="dial">
          <svg viewBox="0 0 72 72" class="track" aria-hidden="true">
            <circle cx="36" cy="36" r="34" pathLength="1" />
          </svg>
          <img src="assets/ephemeral-icon.8d0adb368901.svg" alt="" draggable="false">
          <svg class="pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>
          <svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l13-8z"/></svg>
        </span>
      </button>
      <p id="notice" role="status" hidden></p>
    </main><section id="flowerLoad" role="status">
  <img src="assets/gallery-ephemeral-384.0dd703f0837e.webp" fetchpriority="high" alt="">
  <span aria-hidden="true">✧</span><p>正在准备你的花…</p><a href="/" hidden>返回礼物馆</a>
</section>
<img id="flowerCover" src="assets/gallery-ephemeral-384.0dd703f0837e.webp" data-full="assets/gallery-ephemeral-960.f16defbe08c7.webp" alt="" hidden>
<section id="flowerWords" aria-label="花语">
  <h2>Just For You</h2>
  <p id="flowerTo"></p>
  <p id="flowerPoem"></p>
  <p id="flowerSig"></p>
</section>
<button type="button" id="letterOpen" aria-haspopup="dialog" aria-controls="flowerLetter">
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2.7"/><path d="m3 6 9 7 9-7"/></svg>轻触拆信
</button>
<dialog id="flowerLetter" aria-labelledby="letterTitle">
  <button id="letterClose" type="button" aria-label="关闭信笺">×</button>
  <h2 id="letterTitle">Just For You</h2>
  <span class="letter-star" aria-hidden="true">✦</span>
  <p id="letterTo"></p><p id="letterPoem"></p><p id="letterSig"></p>
</dialog>
<div id="editorDock">
  <button id="btnDockToggle" type="button" aria-label="展开工具栏" aria-expanded="false" aria-controls="controls">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>
  </button>
  <div class="dock-track">
    <div id="controls" role="group" aria-label="赏花与分享" inert aria-hidden="true">
      <div class="dock-tools"></div>
    </div>
  </div>
</div>
<div id="shareToast" role="status"></div>
<div id="flowerPostcard" data-etching="assets/ephemeral-engraving.de9781368560.svg"><template id="letter">
  <section class="scene">
    <div class="sky" aria-hidden="true"></div>
    <div class="moonlight" aria-hidden="true"><i></i></div>
    <canvas class="atmosphere" aria-hidden="true"></canvas>
    <div class="shine" aria-hidden="true"></div>
    <button type="button" class="mail">
      <span class="paper">
        <span class="stock"></span>
        <svg class="fine" viewBox="0 0 380 520" aria-hidden="true">
          <defs>
            <g id="decoration" fill="none" stroke="currentColor">
              <path d="M10 96V28Q28 28 28 10H94"/>
              <path d="M15 70V33Q33 33 33 15H76" opacity=".62" stroke-width=".6"/>
              <path d="m17 10 1.7 5.5L24 17l-5.3 1.5L17 24l-1.6-5.5L10 17l5.4-1.5Z" fill="currentColor" stroke-width=".4"/>
              <circle cx="15" cy="74" r="1.3" fill="currentColor" stroke="none"/>
              <circle cx="80" cy="15" r="1.3" fill="currentColor" stroke="none"/>
            </g>
            <path id="jewel" d="M0-9Q.6-.9 6 0Q.7.8 0 9Q-.7.9-6 0Q-.6-1 0-9"/>
          </defs>
          <g opacity=".88" stroke-width="1.05">
            <use href="#decoration"/><use href="#decoration" transform="translate(380 0) scale(-1 1)"/>
            <use href="#decoration" transform="translate(0 520) scale(1 -1)"/><use href="#decoration" transform="translate(380 520) scale(-1 -1)"/>
            <path d="M93 10H287M10 95V425M370 95V425M93 510H287" fill="none" stroke="currentColor"/>
          </g>
          <g fill="currentColor">
            <use href="#jewel" x="190" y="10" transform="translate(0 5) scale(1 .5)"/>
            <use href="#jewel" transform="translate(10 260) scale(.6 1)"/>
            <use href="#jewel" transform="translate(370 260) scale(.6 1)"/>
            <g transform="translate(190 250)">
              <path d="M-113 0L-18-.6V.6ZM113 0L18-.6V.6Z"/>
              <use href="#jewel" transform="scale(1.12)"/>
              <circle cx="-12" r="1.4"/><circle cx="12" r="1.4"/>
            </g>
          </g>
        </svg>
        <svg class="filigree" viewBox="0 0 380 520" aria-hidden="true"></svg>
        <span class="heading">POSTCARD<span class="rail"><i></i></span></span>
        <span class="stamp" aria-hidden="true"><i></i><b></b></span>
        <svg class="seal" viewBox="0 0 144 84" aria-hidden="true"></svg>
        <span class="script"></span>
        <span class="to"><em>To:</em> <span></span></span>
        <span class="message"></span>
        <img class="engraving" alt="" draggable="false">
        <span class="from"><em>From:</em> <span></span></span>
        <span class="glaze"></span>
        <i class="glint glint-a"></i><i class="glint glint-b"></i>
      </span>
      <span class="invite"><i></i><span>轻触开启</span><i></i></span>
    </button>
  </section>
</template></div></body></html>`,Z={浪漫:g?[`这一朵玫瑰，
从想你的那天开始生长。`,`借了满天星光，
只够写下你的名字。`,`想和你一起看花，
也想陪你走过每个寻常的黄昏。`]:[`月亮知道我在等花开，
花知道我在想你。`,`只开一瞬的花，
也想和你看一辈子。`,`今夜的月光恰好，
我把第一朵花开的消息，
悄悄留给了你。`],友情:[`攒了好久的笑话，
等下次见面，一件件讲给你听。`,`有些话只说半句，你就懂了。
谢谢你一直都在。`,`隔着很远的路，
也想把今天看见的花递给你。`],家人:[`想念家里的灯，和那句“吃饭啦”。
这朵花，先替我回家。`,`愿你睡得香，吃得好，
每天都有出门看花的好心情。`,`谢谢你把最好的都留给我。
这一次，换我送花给你。`],生日:[`生日快乐！
许愿的时候，记得给自己留一个。`,`送你一朵不会错过花期的花，
祝你新一岁，自在又尽兴。`,`今天的第一束花是给你的。
愿新一岁的每个愿望，
都有回音。`],鼓励:[`花有自己的花期，
你也有自己的节奏。`,`走到这里已经很不容易了。
今晚的花，送给努力的你。`,`累了就歇一会儿。
明天还有风，还有阳光，
还有我为你加油。`]},E=()=>({config:T(),photos:[]}),m=()=>r.classList.contains("open"),o=e=>e?.focus({preventScroll:!0}),M=e=>e.trim().replace(/^(?:(?:to\s*[:：]|致(?:\s*[:：]|\s+))\s*)+/i,"").trim();let H,d=!1;function z(){const{look:e,autoCycle:t}=T();f.querySelector("span").textContent=n("look-name").textContent+(t?" · 自动变色":"");const a=f.querySelector("i");a.style.setProperty("--petal",g?e.petalTint:e.petalColor),a.style.setProperty("--rim",g?e.edgeTint:e.rimColor)}const p=new Map;window.$35=(e,t)=>{const a=JSON.stringify(e);if(a!==H&&(p.clear(),H=a),!p.has(t))try{p.set(t,y.artwork(t))}catch(i){if(!t)throw i;p.set(t,null)}return p.get(t)};const x=new Set;function V(e){x.delete(e)&&URL.revokeObjectURL(e)}function K(e,t){const a=URL.createObjectURL(e),i=document.createElement("a");x.add(a),i.download=t,i.href=a,document.body.append(i);try{i.click()}finally{i.remove(),setTimeout(()=>V(a),3e4)}}const v=(0,window.$10)({snapshot:E,$12:j,$13:K,$15:()=>d||s.open});c.value=M(w.to||""),l.value=w.poem||"",k.value=w.sig||"";function D(){const e=l.value.split(`
`);e.length>6&&(l.value=[...e.slice(0,5),e.slice(5).join(" ")].join(`
`),j("祝福语最多 6 行，多出的换行已合并")),R({to:M(c.value),poem:l.value,sig:k.value})}for(const e of[c,l,k])e.addEventListener("input",D);c.onblur=()=>{c.value=M(c.value)},n("changePoem").onclick=()=>{const e=Z[n("poemKind").value].filter(t=>t!==l.value);l.value=e[Math.floor(Math.random()*e.length)],D(),v.refresh()};function L(e=!1){m()||s.open||d||v.busy||(h.hidden||n("palette").click(),q(!1),y.pause(!0),z(),document.body.classList.add("editing"),r.classList.add("open"),v.open(),o(e===!0?f:n("btnCloseShare")))}function C(){return m()&&!v.busy&&!s.open&&!r.querySelector("dialog[open]")}function b(){C()&&(r.classList.remove("open"),document.body.classList.remove("editing"),y.pause(!1),d||o(n("btnDockToggle")))}n("btnShare").onclick=L,n("btnCloseShare").onclick=b,r.onclick=e=>{e.target===r&&b()},r.onkeydown=e=>{if(!r.querySelector("dialog[open]")){if(e.key==="Escape")e.preventDefault(),e.stopPropagation(),b();else if(e.key==="Tab"){const t=[...r.querySelectorAll("button:not(:disabled),a[href],input,textarea,select,iframe")].filter(B=>B.getClientRects().length&&!B.closest("[inert]")&&getComputedStyle(B).visibility==="visible"),a=t[0],i=t.at(-1);e.shiftKey&&e.target===a?(e.preventDefault(),o(i)):!e.shiftKey&&e.target===i&&(e.preventDefault(),o(a))}}};function Q(){!d||!h.hidden||(P.disconnect(),d=!1,L(!0))}const P=new MutationObserver(Q);f.onclick=()=>{if(!(!C()||d)){if(d=!0,b(),n("palette").click(),h.hidden)return Q();P.observe(h,{attributeFilter:["hidden"]}),o(n(g?"atelier-close":"close-panel"))}},matchMedia("(max-width:740px)").addEventListener("change",()=>{m()&&n("cardPanel").offsetWidth&&v.refresh()});function u(){const e=n("draftPlayer");if(e){e.$18=null,e.$17=null;try{e.contentWindow?.flowerEngine?.pause(!0)}finally{e.remove(),s.open&&s.close(),m()&&o(n("previewGift"))}}}n("previewGift").onclick=()=>{if(!C()||n("draftPlayer"))return;const e=document.createElement("iframe");e.id="draftPlayer",e.title="好友收到的礼物",e.allow="autoplay",e.referrerPolicy="no-referrer",e.$17=E(),e.$18=u,e.addEventListener("load",()=>{e.contentWindow?.addEventListener("keydown",t=>{t.key==="Escape"&&!t.defaultPrevented&&!e.contentDocument?.fullscreenElement&&(t.preventDefault(),u())})},{once:!0}),e.srcdoc=F,s.showModal(),s.prepend(e),o(n("exitPreview"))},s.oncancel=e=>{e.preventDefault(),u()},s.onclose=()=>{s.open||u()},n("exitPreview").onclick=u,window.addEventListener("pagehide",e=>{u();for(const t of x)V(t);e.persisted||(P.disconnect(),p.clear(),window.$35=null)}),(U||new URLSearchParams(location.search).get("edit")==="1")&&L()});

};
