;(window.__mcUnits=window.__mcUnits||{})["rose-editor"]=function(){
window.$33.then(j=>{if(!j)return;const{$:n,edition:R,initial:w,configuration:T,$34:Q,engine:y,notice:B,expand:q,remake:U}=j,r=n("shareModal"),s=n("previewDialog"),v=n("atelier"),c=n("inputTo"),o=n("inputPoem"),k=n("inputSig"),h=n("adjustLook"),g=R==="rose",F=`<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
    <meta name="theme-color" content="#070e26">
    <title>星河玫瑰 · 星海永恒</title>
    <link rel="icon" href="assets/rose-icon.9bc019f46794.svg">
  <meta name="referrer" content="no-referrer">
<link rel="stylesheet" href="assets/first-fonts.ed562d801c1d.css"><link rel="stylesheet" href="assets/site.63439636cb06.css"><link rel="stylesheet" href="assets/postcard.e48ed2f3307c.css"><link rel="stylesheet" href="assets/rose-skin.fc9ad847fd94.css"><script defer src="assets/rose-stage.612174e97a66.js" data-unit="rose-stage"><\/script>
<script defer src="assets/postcard.ab3669d357e9.js" data-unit="postcard"><\/script>
<script defer src="assets/flower-ui.ec12f91da9b2.js" data-unit="flower-ui"><\/script>
<script defer src="assets/launch.ce79af9a2c49.js" data-scope="rose-watch"><\/script></head><body class="flower viewer opened pending" data-edition="rose">
    <main>
      <canvas id="sky" aria-label="星河中的水晶玫瑰。点击底部按钮重新生长，长按后松开绽放，拖动旋转，滚轮或双指缩放"></canvas>
      <header>
        <h1>星河玫瑰<small>STELLAR ROSE</small></h1>
        <nav aria-label="展示设置">
          <button id="palette" class="circle" aria-label="光影调色" aria-expanded="false" aria-controls="atelier" title="光影调色">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.1 10.8c0-4.3-4.5-8-9.3-8a9.2 9.2 0 0 0 0 18.4c2.5 0 3.2-1.6 2.2-3.3-1.1-1.8-.1-3.2 1.8-3.2h1.6c2.2 0 3.7-1.5 3.7-3.9Z"/>
              <g fill="currentColor" stroke="none"><circle cx="7" cy="14" r="1.32"/><circle cx="7.8" cy="9" r="1.32"/><circle cx="12.5" cy="7" r="1.32"/><circle cx="16.9" cy="9.5" r="1.32"/></g>
            </svg>
          </button>
          <button id="audio" class="circle" aria-label="开启声音" title="开启声音" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10v4M6 7v10M10 3v18M14 8v8M18 5v14M22 10v4"/></svg>
          </button>
          <button id="screen" class="circle" aria-label="全屏" title="全屏" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path class="expand" d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/>
              <path class="shrink" d="M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3"/>
            </svg>
          </button>
        </nav>
      </header>
      <aside id="atelier" aria-labelledby="atelier-title" hidden>
        <div class="atelier-top">
          <h2 id="atelier-title">光影调色<small>LIGHT &amp; COLOR</small></h2>
          <button id="atelier-close" aria-label="关闭调色台" title="关闭调色台">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg>
          </button>
        </div>
        <div class="atelier-scroll">
          <div class="looks-head">
            <strong id="look-name" aria-live="polite">星河冰蓝</strong>
            <button id="restore-look" hidden>我的配色</button>
          </div>
          <div id="looks" role="group" aria-label="色彩预设"></div>
          <div id="tones" role="group" aria-label="玻璃配色"></div>
          <div id="levels" role="group" aria-label="光影强度"></div>
          <details id="environment">
            <summary>环境设置<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
            <div id="extra-levels"></div>
          </details>
        </div>
        <div class="atelier-actions">
          <button id="defaults">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8a8 8 0 1 1-.5 7M5 3v5h5"/></svg>
            恢复默认
          </button>
          <button id="save-look">保存配色</button>
          <span id="look-message" role="status"></span>
        </div>
      </aside>
      <footer>
        <div class="hint">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8Q-1 12 5 16Q12 20 19 16Q25 12 19 8M8 14l3.5 3.5L8 21M12 3v8"/></svg>
          拖动旋转<i></i>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.1"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/></svg>
          <span class="wheel">滚轮缩放</span><span class="pinch">双指缩放</span>
        </div>
        <button id="reset" title="重置视角">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 10a8.5 8.5 0 1 1 2.1 8M3.5 4.5V10H9"/></svg>
          重置视角
        </button>
      </footer>
      <button id="bloom" data-mode="idle" aria-label="重新生长" aria-description="点击重新生长，长按收拢，松开绽放">
        <span class="jewel">
          <svg viewBox="0 0 72 72" class="track" aria-hidden="true"><circle cx="36" cy="36" r="34" pathLength="1"/></svg>
          <img src="assets/rose-icon.9bc019f46794.svg" draggable="false" alt="">
        </span>
      </button>
      <p id="notice" role="status" hidden></p>
    </main><section id="flowerLoad" role="status">
  <img src="assets/gallery-rose-384.e2df79bd74ea.webp" fetchpriority="high" alt="">
  <span aria-hidden="true">✧</span><p>正在准备你的花…</p><a href="/" hidden>返回礼物馆</a>
</section>
<img id="flowerCover" src="assets/gallery-rose-384.e2df79bd74ea.webp" data-full="assets/gallery-rose-960.33f46d45f4c6.webp" alt="" hidden>
<section id="flowerWords" aria-label="花语">
  <h2>For You</h2>
  <p id="flowerTo"></p>
  <p id="flowerPoem"></p>
  <p id="flowerSig"></p>
</section>
<button type="button" id="letterOpen" aria-haspopup="dialog" aria-controls="flowerLetter">
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2.7"/><path d="m3 6 9 7 9-7"/></svg>轻触拆信
</button>
<dialog id="flowerLetter" aria-labelledby="letterTitle">
  <button id="letterClose" type="button" aria-label="关闭信笺">×</button>
  <h2 id="letterTitle">For You</h2>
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
<div id="flowerPostcard" data-etching="assets/rose-engraving.4322239c3da7.svg"><template id="letter">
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
</template></div></body></html>`,K={浪漫:g?[`这一朵玫瑰，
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
还有我为你加油。`]},V=()=>({config:T(),photos:[]}),m=()=>r.classList.contains("open"),l=e=>e?.focus({preventScroll:!0}),M=e=>e.trim().replace(/^(?:(?:to\s*[:：]|致(?:\s*[:：]|\s+))\s*)+/i,"").trim();let E,d=!1;function W(){const{look:e,autoCycle:t}=T();h.querySelector("span").textContent=n("look-name").textContent+(t?" · 自动变色":"");const a=h.querySelector("i");a.style.setProperty("--petal",g?e.petalTint:e.petalColor),a.style.setProperty("--rim",g?e.edgeTint:e.rimColor)}const p=new Map;window.$35=(e,t)=>{const a=JSON.stringify(e);if(a!==E&&(p.clear(),E=a),!p.has(t))try{p.set(t,y.artwork(t))}catch(i){if(!t)throw i;p.set(t,null)}return p.get(t)};const x=new Set;function H(e){x.delete(e)&&URL.revokeObjectURL(e)}function Z(e,t){const a=URL.createObjectURL(e),i=document.createElement("a");x.add(a),i.download=t,i.href=a,document.body.append(i);try{i.click()}finally{i.remove(),setTimeout(()=>H(a),3e4)}}const f=(0,window.$10)({snapshot:V,$12:B,$13:Z,$15:()=>d||s.open});c.value=M(w.to||""),o.value=w.poem||"",k.value=w.sig||"";function D(){const e=o.value.split(`
`);e.length>6&&(o.value=[...e.slice(0,5),e.slice(5).join(" ")].join(`
`),B("祝福语最多 6 行，多出的换行已合并")),Q({to:M(c.value),poem:o.value,sig:k.value})}for(const e of[c,o,k])e.addEventListener("input",D);c.onblur=()=>{c.value=M(c.value)},n("changePoem").onclick=()=>{const e=K[n("poemKind").value].filter(t=>t!==o.value);o.value=e[Math.floor(Math.random()*e.length)],D(),f.refresh()};function L(e=!1){m()||s.open||d||f.busy||(v.hidden||n("palette").click(),q(!1),y.pause(!0),W(),document.body.classList.add("editing"),r.classList.add("open"),f.open(),l(e===!0?h:n("btnCloseShare")))}function C(){return m()&&!f.busy&&!s.open&&!r.querySelector("dialog[open]")}function b(){C()&&(r.classList.remove("open"),document.body.classList.remove("editing"),y.pause(!1),d||l(n("btnDockToggle")))}n("btnShare").onclick=L,n("btnCloseShare").onclick=b,r.onclick=e=>{e.target===r&&b()},r.onkeydown=e=>{if(!r.querySelector("dialog[open]")){if(e.key==="Escape")e.preventDefault(),e.stopPropagation(),b();else if(e.key==="Tab"){const t=[...r.querySelectorAll("button:not(:disabled),a[href],input,textarea,select,iframe")].filter(S=>S.getClientRects().length&&!S.closest("[inert]")&&getComputedStyle(S).visibility==="visible"),a=t[0],i=t.at(-1);e.shiftKey&&e.target===a?(e.preventDefault(),l(i)):!e.shiftKey&&e.target===i&&(e.preventDefault(),l(a))}}};function O(){!d||!v.hidden||(P.disconnect(),d=!1,L(!0))}const P=new MutationObserver(O);h.onclick=()=>{if(!(!C()||d)){if(d=!0,b(),n("palette").click(),v.hidden)return O();P.observe(v,{attributeFilter:["hidden"]}),l(n(g?"atelier-close":"close-panel"))}},matchMedia("(max-width:740px)").addEventListener("change",()=>{m()&&n("cardPanel").offsetWidth&&f.refresh()});function u(){const e=n("draftPlayer");if(e){e.$18=null,e.$17=null;try{e.contentWindow?.flowerEngine?.pause(!0)}finally{e.remove(),s.open&&s.close(),m()&&l(n("previewGift"))}}}n("previewGift").onclick=()=>{if(!C()||n("draftPlayer"))return;const e=document.createElement("iframe");e.id="draftPlayer",e.title="好友收到的礼物",e.allow="autoplay",e.referrerPolicy="no-referrer",e.$17=V(),e.$18=u,e.addEventListener("load",()=>{e.contentWindow?.addEventListener("keydown",t=>{t.key==="Escape"&&!t.defaultPrevented&&!e.contentDocument?.fullscreenElement&&(t.preventDefault(),u())})},{once:!0}),e.srcdoc=F,s.showModal(),s.prepend(e),l(n("exitPreview"))},s.oncancel=e=>{e.preventDefault(),u()},s.onclose=()=>{s.open||u()},n("exitPreview").onclick=u,window.addEventListener("pagehide",e=>{u();for(const t of x)H(t);e.persisted||(P.disconnect(),p.clear(),window.$35=null)}),(U||new URLSearchParams(location.search).get("edit")==="1")&&L()});

};
