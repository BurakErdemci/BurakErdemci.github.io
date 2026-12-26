import { rng } from '../../core/rand'

export function tide(){
  const r=rng(713)
  const marks=(n:number,draw:(i:number)=>string)=>Array.from({length:n},(_,i)=>draw(i)).join('')
  const crest='M-400 171L37 121L18 102L93 112L66 85L122 96L162 79L137 63L201 71L257 41L235 16L292 35L349 19L321 4L393 10L477 36L440 35L502 62L454 56L529 119L625 150L556 155L637 218L728 383L691 554L-400 510Z'
  return `<svg class="tide" viewBox="0 0 650 560" aria-hidden="true">
    <defs>
      <linearGradient id="depth" x2=".24" y2="1">
        <stop stop-color="#fff4af"/><stop offset=".16" stop-color="#79e8bc"/>
        <stop offset=".43" stop-color="#059f85"/><stop offset="1" stop-color="#042f38"/>
      </linearGradient>
      <clipPath id="breaker"><path d="${crest}"/></clipPath>
    </defs>
    <path fill="#f4f1ea" stroke="#0a0a0a" stroke-width="7" d="${crest}"/>
    <g clip-path="url(#breaker)">
      <path d="${crest}" fill="url(#depth)" transform="translate(0 13)"/>
      <path fill="#035755" d="M-300 172L59 150L147 128L90 160L236 87L167 184L432 71L354 186L475 133L568 304L578 527H-300Z" opacity=".38"/>
      <path fill="#c5ffcc" opacity=".61" d="M366 14L111 366L431 39L157 422L547 46L456 1ZM214 44L-43 234L25 211L167 116L64 252L289 41Z"/>
      <path fill="#03655e" d="M-40 274L51 172L39 234L105 159L70 255L164 154L118 299L172 250L93 444L20 509L-40 467Z"/>
      ${marks(52,()=>{const x=r.i(1,570), y=r.i(22,131), h=r.i(32,244)
        return `<path fill="#e1ffd1" opacity="${r.r(.08,.35)}" d="M${x} ${y}l${-h*.46} ${h}l${h*.46+6} -${h+16}Z"/>`})}
      <g class="whale">
        <path fill="#062f34" d="M71 153Q96 125 163 106Q230 84 287 92L310 78L310 92Q354 97 389 77L414 50Q424 40 428 61Q459 40 498 62L469 68L448 81L418 79Q387 108 365 115Q324 132 255 142L213 168Q145 195 88 180L70 171L63 159Z"/>
        <path fill="#0c4b4b" d="M68 165Q135 175 259 126L219 162Q173 188 96 181L77 175Z"/>
        <path fill="#032830" d="M196 142Q236 163 310 175L358 198L313 193L298 196L257 187L225 186L174 154ZM200 104L240 78L280 75L252 93Z"/>
        <path fill="#87d9a6" d="M88 144Q152 92 266 94Q174 96 88 144M421 61Q450 38 488 59L465 54Z"/>
        <path d="M68 163Q113 168 168 147M93 174Q122 175 157 161M111 180L171 166" stroke="#52ae92" stroke-width="1.7" fill="none"/>
        <circle cx="162" cy="141" r="3.1" fill="#fff6af"/>
        ${marks(15,()=>`<circle cx="${r.i(180,273)}" cy="${r.i(104,127)}" r="${r.r(.6,1.8)}" fill="#267464"/>`)}
      </g>
      ${marks(20,()=>{const x=r.i(14,430),y=r.i(181,274),s=r.r(.42,1.17)
        return `<path fill="#063537" d="M0 0Q7 -6 17 0L23 -4L22 5L16 1Q7 6 0 0" transform="translate(${x} ${y}) rotate(-17) scale(${s})"/>`})}
      <path fill="#8edbb6" d="M-160 509L-32 254L34 204L-12 313L73 269L-44 465L157 301L52 480Z"/>
      <path fill="#004344" d="M-320 301L-49 259L0 218L-10 409L104 287L78 366L167 304L279 521L-300 513Z"/>
      ${marks(112,()=>`<path fill="#e6ffd3" opacity="${r.r(.3,.95)}" d="M${r.i(0,527)} ${r.i(0,394)}l${r.r(1,6)} -3l-2 5Z"/>`)}
    </g>
    ${marks(36,()=>{const x=r.i(40,315),y=99-x*.28-r.r(1,50)
      return `<path fill="#c3ffe0" d="M${x} ${y}l-11 -6l14 2Z"/>`})}
  </svg>`
}
