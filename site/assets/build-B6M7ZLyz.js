import{o as e}from"./entry-B8xB078m.js";import{ca as t,da as n,la as r,o as i,s as a,sa as o,tr as s,ua as c}from"./districts-OKyWeoN4.js";import{n as l,t as u}from"./preview-Ls1XbCVp.js";var d=[[`slack`,`SLACK WATER`],[`yakamoz`,`YAKAMOZ`],[`huzur`,`HUZUR APARTMANI`],[`gemi`,`KÂĞIT GEMİ`]],f=[[249,228,288,324],[58,487,190,190],[942,249,255,178],[1030,493,237,267]],p=[[8,232,142,158],[22,463,110,110],[234,226,144,101],[235,389,141,181]],m=[600,305,255,200],h=[158,277,62,110],g=`#0a0a0a`,_=`#f4f1ea`,v=`#e8001c`,y=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),b=(e,t,n)=>`<svg aria-hidden="true" viewBox="0 0 ${e} ${t}" fill="${g}">${n}</svg>`,x=`#0a0a0a`,S=`#62676a`,C=`#f4f1ea`,w=`#ffbb45`;function T(e){return`<g transform="scale(${e})">
    <path fill="${x}" d="M-34 -15L-14 -35H16L35 -15V16L15 35H-15L-34 15Z"/>
    <path fill="${S}" d="M-29 -13L-12 -30H13L30 -13V13L13 30H-13L-29 12Z"/>
    <path fill="${C}" d="M-29 8V-13L-12 -30H13L21 -22H-7Z"/>
    <circle r="24"/><circle r="18" fill="${w}"/><circle r="14"/>
    <path fill="${C}" d="M-9 0L-5 -8H5L10 0L5 8H-5Z"/><path d="M-5 -1L5 -4L6 0L-4 3Z"/>
  </g>`}function E(){return`<path d="M3 -21L29 -31L62 -29L74 -18H142V15L54 26H14L0 16Z"/>
    <path fill="#9d9b96" d="M15 -19L31 -25H59L68 -15L61 17L25 20Z"/>
    <path fill="${C}" d="M21 -18L32 -24H59L67 -15L34 -11Z"/>
    <path fill="${S}" d="M27 -5H63L60 12H31Z"/>
    <path fill="${C}" d="M76 -13L139 -12V9H77Z"/>
    <path fill="${S}" d="M76 -5H132V5L76 9Z"/>
    <path fill="${w}" d="M66 -16H73V17H65Z"/>
    <path d="M75 -18H80V16H75ZM102 -16H109V15H102ZM32 -5H38V10H32ZM42 -5H48V10H42ZM52 -5H58V10H52Z"/>
    <path stroke="${x}" stroke-width="9" fill="none" d="M16 17Q46 54 98 31L143 7"/>
    <path stroke="${S}" stroke-width="2" fill="none" d="M16 17Q46 54 98 31L143 7"/>`}var D=`<svg class="arm" aria-hidden="true" fill="${x}">
  <defs><linearGradient id="shaft"><stop stop-color="#fff9bf" stop-opacity=".68"/><stop offset=".22" stop-color="#ffca58" stop-opacity=".26"/><stop offset=".6" stop-color="#ffb832" stop-opacity=".17"/><stop offset="1" stop-color="#ffbb45" stop-opacity="0"/></linearGradient></defs>
  <g class="crane">
    <g class="upper">${E()}</g>
    <g class="lower">${E()}</g>
    ${T(.86)}
    <g class="elbow">${T(1.18)}</g>
    <g class="wrist">
      <g class="lamp">
        <path fill="url(#shaft)" d="M68 -18L426 -163V161L68 18Z"/>
        <path fill="url(#shaft)" d="M71 -9L224 -29L217 9L72 6Z"/>
        <path d="M13 -20L40 -24L56 -33H74V32H54L39 23H10Z"/>
        <path fill="${S}" d="M17 -14H40L54 -26V23L39 15H17Z"/>
        <path fill="${C}" d="M23 -14H39L54 -26V-15L40 -6H20Z"/>
        <path fill="${w}" d="M60 -26H68V25H60Z"/>
        <path fill="#fff6bf" d="M72 -21H78V20H72Z"/>
        <path d="M-2 6L37 23L62 43L91 39L104 30L98 51L59 63L20 41L-3 36Z"/>
        <path fill="${S}" d="M4 16L36 30L61 50L91 44L74 53L58 55L30 37L2 31Z"/>
        <path fill="${C}" d="M39 32L62 46L93 42L64 51Z"/>
      </g>
      ${T(.78)}
    </g>
  </g>
</svg>`;async function O(e,r,i){let a=await(await fetch(i+`uykusuz.bin`)).arrayBuffer(),s=new DataView(a),l=[];for(let e=0;e<a.byteLength;){let t=s.getUint32(e+4,!0)+8,n=new Image;n.src=URL.createObjectURL(new Blob([new Uint8Array(a,e,t)],{type:`image/webp`})),l.push(n),e+=t}try{await Promise.all(l.map(e=>e.decode()))}finally{l.forEach(e=>URL.revokeObjectURL(e.src))}let u=e.querySelector(`canvas`),d=u.getContext(`2d`);u.width=l[0].width,u.height=l[0].height,r.width=u.width,r.height=u.height,r.getContext(`2d`).drawImage(l[4],0,0);let f=-1;return(r,i,a,s,[p,m,h,g])=>{let _=c(n(r,0,.3)),v=c(n(r,.58,1)),y=a/s<1.27||a<850,b=t(h,a,_),x=t(g,s,_),S=Math.round(4+(l.length-5)*n(r,.07,.95));S!==f&&(d.drawImage(l[S],0,0),f=S);let C=y?a/2360:Math.min(s/1990,a*1.06/3072),w=a-(y?455:640)*C,T=s-1490*C,E=Math.max(b/u.width,x/u.height),D=t(E,Math.max(a/1280,5.1*C,(s-T)/299,w/610),v),O=t((b-u.width*D)/2,o(w-610*D,b-u.width*D,0),v),k=t((x-u.height*D)/2,T-236*D,v);Object.assign(e.style,{clipPath:k>0?`inset(${k}px 0 0)`:``,width:b+`px`,height:x+`px`,transform:`translate(${p*(1-_)}px,${m*(1-_)}px) scaleY(${i})`}),u.style.transform=`translate(${O}px,${k}px) scale(${D})`}}var k=`/districts/klip/`,A=(e,[t,n,r,i])=>{Object.assign(e.style,{left:t+`px`,top:n+`px`,width:r+`px`,height:i+`px`})};async function j(e){let{width:t,height:n}=e.viewBox.baseVal,r=document.createElement(`div`),i=document.createElement(`canvas`);r.className=`print`,r.append(i);let[a,o,s,c]=e.closest(`.gemi`)?[-260,160,760,200]:e.closest(`.huzur`)?[240,-60,250,270]:[-290,130,420,125];e.replaceWith(r);let l=new Image;e.setAttribute(`viewBox`,[a,o,s,c].join(` `)),e.setAttribute(`width`,String(s*3)),e.setAttribute(`height`,String(c*3)),l.src=`data:image/svg+xml,`+encodeURIComponent(new XMLSerializer().serializeToString(e)),await l.decode(),i.width=l.width,i.height=l.height,i.getContext(`2d`).drawImage(l,0,0),Object.assign(i.style,{left:a/t*100+`%`,top:o/n*100+`%`,width:s/t*100+`%`,height:c/n*100+`%`})}async function M(o,x){let S=document.createElement(`section`);S.id=`pencereler`,S.hidden=!0,S.setAttribute(`aria-label`,e.windows);let C=[b(262,327,`<path d="M119 222C70 217 8 214 -72 178S-168 139 -284 167L-216 177L-270 210Q-137 167 -88 205Q-28 244 121 229Z"/>
  <path fill="${v}" d="M115 224Q-2 218 -91 173Q-161 140 -259 166L-188 173L-245 200Q-149 168 -87 200T115 227"/>
  <path fill="#ff5835" d="M96 224Q-10 212 -91 173Q-161 140 -259 166Q-140 151 -89 182Q-15 214 96 224"/>
  <path fill="#840018" d="M-149 156L-130 174L-154 184L-147 175L-165 156ZM-104 180Q-47 214 -13 215L-35 221Z"/>
  <path fill="${_}" d="M-212 159L-184 173L-203 187L-193 173L-224 162Z"/>`),``,function(){let e=(e,t,n,r)=>`<g transform="translate(${e} ${t}) rotate(${r*9-25}) scale(${n} ${.82+r*.04})">
    <path d="M0 0H44V44H0Z" stroke="${g}" stroke-width="6"/>
    <path fill="#ffcf69" d="M0 0H44V44H0Z"/><path fill="#892543" d="M0 0A22 22 0 0 0 44 0V44A22 22 0 0 0 0 44Z"/>
    <circle cx="22" cy="22" r="14" fill="${_}"/><circle cx="22" cy="22" r="8" fill="#16766b"/><circle cx="19" cy="22" r="4"/></g>`;return b(272,191,`<g transform="translate(270 0)">${e(-1,131,1,3)}${e(4,74,.78,1)}${e(2,19,.5,3)}${e(53,117,.52,3)}${e(64,47,1.16,5)}${e(135,21,.52,7)}${e(89,-36,.68,2)}${e(120,138,.23,4)}${e(161,80,.93,7)}</g>`)}(),function(){let e=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})">
    <path d="M-132 4L-60 -5L0 -64L36 -17L114 -35L69 13L-92 22Z" stroke="${g}" stroke-width="7"/>
    <path fill="${_}" d="M-126 2L-61 -3L0 -58L32 -12L106 -31L65 11L-90 19Z"/>
    <path fill="${r}" d="M-121 3L-8 2L102 -28L62 9L-91 17ZM-1 -55L-10 -3L-54 -4Z"/>
    <path fill="${g}" opacity=".33" d="M-8 2L-90 17L62 9ZM0 -54L30 -10L-8 -2Z"/>
    <path fill="${r}" opacity=".5" d="M-81 25L62 14L92 26L-15 33L-91 36L-56 31ZM-44 42L29 34L61 41Z"/>
  </g>`;return b(240,260,`<path fill="#47b4c6" d="M2 216L240 207L459 267L310 261L495 323L-183 316L-82 281L-201 280Z"/>
    <path fill="#bdfaff" d="M0 240L268 222L402 251L246 239L321 263L187 256L-91 267ZM-254 324L74 296L19 315L265 289L167 311L406 299L137 332Z"/>
    ${e(257,241,.42,`#ffce4c`)}${e(334,288,.62,`#f7a6da`)}${e(-154,269,.39,`#7dd5cf`)}${e(14,293,.99,`#ff411b`)}`)}()];S.innerHTML=`<div class="street">${function(){let e=r(713),t=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),n=`M-400 171L37 121L18 102L93 112L66 85L122 96L162 79L137 63L201 71L257 41L235 16L292 35L349 19L321 4L393 10L477 36L440 35L502 62L454 56L529 119L625 150L556 155L637 218L728 383L691 554L-400 510Z`;return`<svg class="tide" viewBox="0 0 650 560" aria-hidden="true">
    <defs>
      <linearGradient id="depth" x2=".24" y2="1">
        <stop stop-color="#fff4af"/><stop offset=".16" stop-color="#79e8bc"/>
        <stop offset=".43" stop-color="#059f85"/><stop offset="1" stop-color="#042f38"/>
      </linearGradient>
      <clipPath id="breaker"><path d="${n}"/></clipPath>
    </defs>
    <path fill="#f4f1ea" stroke="#0a0a0a" stroke-width="7" d="${n}"/>
    <g clip-path="url(#breaker)">
      <path d="${n}" fill="url(#depth)" transform="translate(0 13)"/>
      <path fill="#035755" d="M-300 172L59 150L147 128L90 160L236 87L167 184L432 71L354 186L475 133L568 304L578 527H-300Z" opacity=".38"/>
      <path fill="#c5ffcc" opacity=".61" d="M366 14L111 366L431 39L157 422L547 46L456 1ZM214 44L-43 234L25 211L167 116L64 252L289 41Z"/>
      <path fill="#03655e" d="M-40 274L51 172L39 234L105 159L70 255L164 154L118 299L172 250L93 444L20 509L-40 467Z"/>
      ${t(52,()=>{let t=e.i(1,570),n=e.i(22,131),r=e.i(32,244);return`<path fill="#e1ffd1" opacity="${e.r(.08,.35)}" d="M${t} ${n}l${-r*.46} ${r}l${r*.46+6} -${r+16}Z"/>`})}
      <g class="whale">
        <path fill="#062f34" d="M71 153Q96 125 163 106Q230 84 287 92L310 78L310 92Q354 97 389 77L414 50Q424 40 428 61Q459 40 498 62L469 68L448 81L418 79Q387 108 365 115Q324 132 255 142L213 168Q145 195 88 180L70 171L63 159Z"/>
        <path fill="#0c4b4b" d="M68 165Q135 175 259 126L219 162Q173 188 96 181L77 175Z"/>
        <path fill="#032830" d="M196 142Q236 163 310 175L358 198L313 193L298 196L257 187L225 186L174 154ZM200 104L240 78L280 75L252 93Z"/>
        <path fill="#87d9a6" d="M88 144Q152 92 266 94Q174 96 88 144M421 61Q450 38 488 59L465 54Z"/>
        <path d="M68 163Q113 168 168 147M93 174Q122 175 157 161M111 180L171 166" stroke="#52ae92" stroke-width="1.7" fill="none"/>
        <circle cx="162" cy="141" r="3.1" fill="#fff6af"/>
        ${t(15,()=>`<circle cx="${e.i(180,273)}" cy="${e.i(104,127)}" r="${e.r(.6,1.8)}" fill="#267464"/>`)}
      </g>
      ${t(20,()=>`<path fill="#063537" d="M0 0Q7 -6 17 0L23 -4L22 5L16 1Q7 6 0 0" transform="translate(${e.i(14,430)} ${e.i(181,274)}) rotate(-17) scale(${e.r(.42,1.17)})"/>`)}
      <path fill="#8edbb6" d="M-160 509L-32 254L34 204L-12 313L73 269L-44 465L157 301L52 480Z"/>
      <path fill="#004344" d="M-320 301L-49 259L0 218L-10 409L104 287L78 366L167 304L279 521L-300 513Z"/>
      ${t(112,()=>`<path fill="#e6ffd3" opacity="${e.r(.3,.95)}" d="M${e.i(0,527)} ${e.i(0,394)}l${e.r(1,6)} -3l-2 5Z"/>`)}
    </g>
    ${t(36,()=>{let t=e.i(40,315);return`<path fill="#c3ffe0" d="M${t} ${99-t*.28-e.r(1,50)}l-11 -6l14 2Z"/>`})}
  </svg>`}()}<div class="houses">${function(){let e=r(83);return b(1440,900,`
    <path d="M148 430H239V266H568V247H900V272H1197V472H1259V602H149Z"/>
    <g stroke="#373338" stroke-width="3" fill="none">
      <path d="M550 250V593H596V255M566 263V583M860 251V581H898V267M881 302V581M550 531H911M550 548H911M550 578H911"/>
      ${y(7,e=>`<path d="M543 ${276+37*e}h47M864 ${276+37*e}h56"/>`)}
      ${y(19,e=>`<path d="M${570+e*18} 531v47"/>`)}
    </g>
    <path fill="#784832" d="M569 298L588 310V511L569 522ZM866 313L884 299V521L866 508Z"/>
    ${y(13,e=>`<path fill="#201c19" d="M567 ${311+e*15}l22 4v5l-22 -4ZM865 ${315+e*15}l22 -4v5l-22 4Z"/>`)}
    <path fill="#ffce88" d="M565 523H891L885 528H573Z"/>
    ${y(28,()=>`<path fill="${e.pick([`#ffcf97`,`#62d4bc`,`#928469`])}" d="M${e.pick([e.r(236,546),e.r(895,1202)])} ${e.r(593,610)}h${e.r(2,14)}v4h-12Z"/>`)}
    <path style="opacity:var(--beam0)" fill="#3cbd94" fill-opacity=".35" d="M272 524L531 525L652 756L32 785Z"/>

    <path style="opacity:var(--beam2)" fill="#ff977b" fill-opacity=".18" d="M922 389L1197 389L1425 610L876 709Z"/>
    <path style="opacity:var(--beam3)" fill="#44d3ea" fill-opacity=".18" d="M1021 635L1249 635L1503 890L631 756Z"/>
    <g style="opacity:var(--beam1)">${y(31,()=>`<path fill="${e.pick([`#ffcc71`,`#77f5c9`,_])}" d="M${e.r(165,490)} ${e.r(638,767)}l${e.r(5,64)} -1l-5 3Z"/>`)}
    </g><g style="opacity:var(--beam3)">${y(36,()=>`<path fill="${e.pick([`#d5fffe`,`#5bcad5`,_])}" d="M${e.r(833,1394)} ${e.r(765,855)}l${e.r(6,76)} -2l-4 4Z"/>`)}</g>
  `)}()}</div>
    <header>${b(520,165,`<path d="M28 11H491L509 28V138H363V165H156V140H12V27Z"/>
    <path d="M19 32L32 19H486L502 34V116H19Z" fill="none" stroke="#736f69" stroke-width="2"/>
    <path d="M1 105H519V117H1Z"/><path fill="${_}" d="M12 108H508V111H12Z"/>
    ${y(3,e=>`<g transform="translate(${67+e*189} 0)"><path d="M-4 15V-8L-18 -14V-25H30V-14H2V15Z"/><path fill="${_}" d="M-14 -22H27V-18H-14Z"/></g>`)}`)}<h2>${e.windows}</h2><p>${e.four}</p></header>
    ${d.map(([t,n],r)=>`<button class="${t}" type="button" aria-label="${e.watchFilm.replace(`%s`,n)}" style="--cast:${[`#63d4aa`,`#ffba46`,`#f4ada4`,`#8ee6f0`][r]}">
      ${function(e,t,n){let r=[`#63d4aa`,`#ffba46`,`#f4ada4`,`#8ee6f0`][n],i=e/2,a=t+12,o=`<path d="M-15 -21H${e+15}V${a+17}H-19Z"/>
    <path d="M-28 -26H${e+28}V-14H-28ZM-31 ${t+4}H${e+31}V${a+8}H-31Z"/>
    <path fill="${r}" d="M-24 -17H${e+22}V-14H-24ZM-16 -10H${e+16}V-7H-16ZM-11 ${t+4}H${e+14}V${t+7}H-11Z"/>
    <path fill="${r}" opacity=".23" d="M-17 -7L0 4V${t}L-17 ${a}ZM${e} 4L${e+12} -8V${a}L${e} ${t}Z"/>
    ${y(12,t=>`<path d="M${t*e/12} -24v6" stroke="#4b4b50" stroke-width="3"/>`)}
    <path d="M5 -26V-57H${e-4}V-26M6 -42H${e-4}" stroke="${g}" fill="none" stroke-width="4"/>
    ${y(18,t=>`<path d="M${(t+1)*e/19} -56v29" stroke="${g}" stroke-width="2"/>`)}`;return n===1?b(e,t,`<g transform="translate(${i} ${i})">
    ${[29,23,20,16,7,3].map((e,t)=>`<circle r="${i+e}" fill="${[g,r,g,`#553920`,g,r][t]}"/>`).join(``)}
    ${y(16,e=>`<g transform="rotate(${e*22.5}) translate(0 ${i+13})"><circle r="5"/><path fill="${r}" d="M-3 0L-1 -3H2L3 0L1 3H-1Z"/></g>`)}

    <g class="bubbles">${y(6,e=>`<circle cx="${-i-15+e*5}" cy="${5-e*13}" r="${[4,8,3,5,2,3][e]}" stroke="#ffe0a4" stroke-width="2" fill="#392718"/>`)}</g>
  </g>`):b(e,t,o)}(f[r][2],f[r][3],r)}
      <div class="face"><img alt="" src="${k+t}.webp"><canvas hidden></canvas><video hidden muted playsinline loop></video></div>
      <div class="escape">${C[r]}</div><span lang="${r===0?`en`:`tr`}">${n}${r===0?`<b>`+e.watch+`</b>`:``}</span></button>`).join(``)}
    <div class="light"></div>${D}<canvas class="echo" hidden></canvas></div>
    <div class="snow"><canvas role="img" aria-label="${e.snow}"></canvas></div>`;let w=e=>S.querySelector(e),T=w(`.street`),E=w(`header`),M=w(`.houses`),N=w(`.light`),P=w(`.snow`),F=S.querySelector(`.tide`),I=S.querySelector(`.arm`),L=function(e){let r=t=>e.querySelector(`.`+t),i=r(`crane`),a=r(`upper`),o=r(`lower`),s=r(`elbow`),l=r(`wrist`);return(e,r)=>{let u=c(n(r,0,.84)),d=c(n(r,.38,1)),f=t(88,e?121:40,u)*Math.PI/180,p=t(-85,e?4:-21,u)*Math.PI/180,m=e?258:168,h=e?116:154,g=m*Math.cos(f),_=m*Math.sin(f),v=g+h*Math.cos(p),y=_+h*Math.sin(p),b=t(44,e?9:-2,d)-12*Math.sin(d*Math.PI);i.setAttribute(`transform`,`translate(${e?`103 539`:`195 613`}) scale(${(e?.48:1)*c(n(r,0,.42))})`),a.setAttribute(`transform`,`rotate(${f*180/Math.PI}) scale(${m/144} 1)`),o.setAttribute(`transform`,`translate(${g} ${_}) rotate(${p*180/Math.PI}) scale(${h/144} 1)`),s.setAttribute(`transform`,`translate(${g} ${_})`),l.setAttribute(`transform`,`translate(${v} ${y}) rotate(${b})`)}}(I),R=S.querySelector(`.echo`),[z]=await Promise.all([O(P,R,k),...Array.from(S.querySelectorAll(`.escape svg`),j)]),B=Array.from(S.querySelectorAll(`button`)),V=B.map(e=>({button:e,pending:0,video:e.querySelector(`video`),surface:e.querySelector(`canvas`),face:e.querySelector(`.face`),escape:e.querySelector(`.escape`)}));document.querySelector(`main`).prepend(S);let H=``,U=(e,t)=>{let n=V[e],{video:r,surface:i}=n;if(t!==r.hasAttribute(`src`)){if(t){r.muted=!0;let t=i.getContext(`2d`),a=()=>{!r.paused&&r.hasAttribute(`src`)&&(r.readyState>=2&&((i.width!==r.videoWidth||i.height!==r.videoHeight)&&(i.width=r.videoWidth,i.height=r.videoHeight),t.drawImage(r,0,0),i.hidden=!1),n.pending=r.requestVideoFrameCallback?.(a)??requestAnimationFrame(a))};r.onplaying=()=>{r.onplaying=null,a()},r.src=k+d[e][0]+`-loop.mp4`,l(r,0)}else r.cancelVideoFrameCallback?r.cancelVideoFrameCallback(n.pending):cancelAnimationFrame(n.pending),i.hidden=!0,r.onplaying=null,u(r),r.removeAttribute(`src`),r.load()}};document.addEventListener(`visibilitychange`,()=>{document.hidden&&V.forEach((e,t)=>U(t,!1)),H=``});let W=w(`button b`);try{W.hidden=sessionStorage.getItem(`windows-seen`)===`yes`}catch{}for(let e of B){e.addEventListener(`touchstart`,()=>e.classList.add(`pressed`),{passive:!0});for(let t of[`touchend`,`touchcancel`,`touchmove`])e.addEventListener(t,()=>e.classList.remove(`pressed`),{passive:!0});e.addEventListener(`click`,()=>{W.hidden=!0;try{sessionStorage.setItem(`windows-seen`,`yes`)}catch{}},{once:!0})}let G=function(t,n,r,i){let a=document.createElement(`dialog`);a.id=`showing`,a.setAttribute(`aria-labelledby`,`film-name`),a.innerHTML=`<video controls playsinline preload="none"></video>
    <div><h2 id="film-name"></h2><button type="button"></button><button type="button">${e.close} ×</button></div>`,document.body.append(a);let o=a.querySelector(`video`),s=a.querySelector(`h2`),[c,l]=a.querySelectorAll(`button`),u=matchMedia(`(prefers-reduced-motion: reduce)`),f=0,p=!1,m=!1;function h(e){let n=t[f].getBoundingClientRect(),r=o.getBoundingClientRect(),i=[{transform:`translate(${n.x+n.width/2-r.x-r.width/2}px,${n.y+n.height/2-r.y-r.height/2}px) scale(${n.width/r.width},${n.height/r.height})`,borderRadius:f===1?`50%`:`0`},{transform:`none`,borderRadius:`0`}];return a.classList.toggle(`closing`,e),o.animate(i,{duration:u.matches?0:e?280:410,direction:e?`reverse`:`normal`,easing:`cubic-bezier(.22,.74,.22,1)`})}let g=e=>window.dispatchEvent(new CustomEvent(`windows:`+e,{detail:{id:d[f][0]}}));function _(){a.open&&!p&&(p=!0,o.pause(),h(!0).onfinish=()=>{a.close(),o.removeAttribute(`src`),o.load(),i(),t[f].focus({preventScroll:!0}),g(`close`),p=m=!1})}function v(){!a.open||p||m||(m=!0,history.state?.showing===d[f][0]?history.back():_())}window.addEventListener(`popstate`,_),a.oncancel=e=>{e.preventDefault(),v()},l.onclick=v;let y=()=>{c.textContent=o.muted?e.unmute:e.mute};o.onvolumechange=y,c.onclick=()=>{o.muted=!o.muted,y()},a.onkeydown=e=>{e.stopPropagation(),e.key.toLowerCase()===`m`&&!e.metaKey&&!e.ctrlKey&&(e.preventDefault(),c.click()),[`ArrowUp`,`ArrowDown`,`Home`,`End`,`PageUp`,`PageDown`,` `].includes(e.key)&&e.target===a&&e.preventDefault()},a.onwheel=e=>{e.stopPropagation(),e.ctrlKey||e.preventDefault()};for(let e of[`touchstart`,`touchmove`,`touchend`,`touchcancel`])a.addEventListener(e,e=>e.stopPropagation());return t.forEach((e,t)=>e.onclick=()=>{if(a.open)return;document.getElementById(`cv`)?.hidePopover?.(),f=t,i();let[e,c]=d[t];history.pushState({...history.state,showing:e},``),g(`open`),s.textContent=c,s.lang=t===0?`en`:`tr`,o.style.aspectRatio=t===1?`16 / 9`:`4 / 5`,o.muted=!r(),y(),o.poster=n+e+`.webp`,o.src=n+e+`.mp4`,a.showModal(),l.focus({preventScroll:!0}),h(!1),o.play().catch(()=>{!p&&a.open&&!o.muted&&(o.muted=!0,o.play().catch(()=>{}))})}),a}(B,k,o,x);return{frame:function(e,t,r,o,s,l){let u=G.open,d=e>i.start&&e<i.blink,g=d?a.hold:e;if(!(g>a.strike&&g<=a.end)){S.hidden||(S.hidden=!0,H=``,V.forEach((e,t)=>U(t,!1)));return}let _=[g,t,r,o,l,u,document.hidden].join(`/`);if(H===_)return;H=_,S.hidden=!1;let v=d||g<a.lit||g>a.leave;v&&S.contains(document.activeElement)&&document.getElementById(`plain`)?.focus({preventScroll:!0}),S.inert=v;let y=n(g,a.strike,a.lit),b=n(g,a.leave,a.end),x=r;d&&s&&(r=t/s);let C=t/r<1.12,w=C?p:f,D=C?Math.min(t/390,r/750):Math.min(t/1440,r/840),O=(t-(C?390:1440)*D)/2,k=(r-(C?844:900)*D)/2;S.style.height=r+`px`,S.style.transform=d?o+` scaleY(`+x/r+`)`:``,S.classList.toggle(`portrait`,C),T.classList.toggle(`small`,C);let j=C&&b>.5,B=1+1.35*c(n(b,0,.3));T.style.transform=`translate(${t/2+(O-t/2)*B}px,${r/2+(k-r/2)*B}px) scale(${D*B})`,R.hidden=!j,j&&(T.style.transform=`translate(${t/2}px,0) scale(${Math.min(t/390,r/1330)}) translate(-195px,0)`);let W=c(n(y,0,.31)),K=c(n(y,.31,.86));F.style.transform=`translateY(${(1-W)*65}%) scaleY(${W*(1.14-.14*K)})`,F.style.clipPath=`inset(0 0 ${(1-W)*100}% -70%)`,I.setAttribute(`viewBox`,C?`0 0 390 844`:`0 0 1440 900`),L(C,n(y,.36,.95));let q=c(n(y,.18,.64));A(M,C?[28,202,335,342]:[0,0,1440,900]),M.style.transform=`scaleX(${q})`,E.style.transform=`translate(${C?-65:470}px,${C?-1:84}px) scale(${(C?.55:1)*c(n(y,.2,.51))})`,V.forEach(({button:e,face:t,escape:r},i)=>{let a=[.04,.3,.465,.635][i],o=c(n(y,a,a+(i===0?.31:.185))),[s,,f]=w[i];A(e,w[i]),e.hidden=o===0;let p=((C?195:728)-s-f/2)*(1-o)*.77;e.style.transform=i===1?`scale(${o})`:`translateX(${p}px) scaleX(${.45+.55*o})`,e.style.clipPath=o===1||i===1?``:`inset(${(1-o)*105-5}% -115% -100%)`;let m=c(n(o,0,.49));t.style.clipPath=i===1?`circle(${m*50}%)`:`inset(${(1-m)*100}% 0 0)`;let h=c(n(o,.46,1));i===1?e.style.setProperty(`--surface`,String(h)):h===1?r.style.transform=`none`:i===0?r.style.transform=`scaleX(${h}) rotate(${(1-h)*16}deg)`:i===2?r.style.transform=`perspective(480px) rotateY(${(1-h)*87}deg) scaleX(${h})`:i===3&&(r.style.transform=`translateY(${(h-1)*19}%) scale(${h})`),M.style.setProperty(`--beam`+i,String(m)),U(i,m>0&&b<(i===1?.18:.23)&&!d&&!l&&!u&&!document.hidden)});let[J,Y,X,Z]=C?h:m,Q=c(n(y,.83,1));A(N,C?[69,389,241,328]:[491,523,441,274]),N.style.clipPath=C?`polygon(37% 0,63% 0,85% 100%,0 100%)`:`polygon(25% 0,83% 0,70% 100%,0 100%)`,N.style.transform=`scaleY(${Q})`,P.hidden=!Q,Q&&z(b,Q,t,r,[O+J*D,k+Y*D,X*D,Z*D])},chunks:[],textures:[],extra:new s,get watching(){return G.open}}}export{M as build};