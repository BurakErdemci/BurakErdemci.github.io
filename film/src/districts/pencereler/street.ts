import { rng } from '../../core/rand'

export const films = [
  ['slack','SLACK WATER'],
  ['yakamoz','YAKAMOZ'],
  ['huzur','HUZUR APARTMANI'],
  ['gemi','KÂĞIT GEMİ'],
] as const
export type Box = [number,number,number,number]
export const wide: Box[] = [[249,228,288,324],[58,487,190,190],[942,249,255,178],[1030,493,237,267]]
export const narrow: Box[] = [[8,232,142,158],[22,463,110,110],[234,226,144,101],[235,389,141,181]]
export const attic: Box = [600,305,255,200]
export const dormer: Box = [158,277,62,110]
const ink='#0a0a0a', bone='#f4f1ea', red='#e8001c'

const repeat = (count:number,draw:(i:number)=>string) => Array.from({length:count},(_,i)=>draw(i)).join('')
const svg = (w:number,h:number,body:string) => `<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" fill="${ink}">${body}</svg>`
export function sign() {
  return svg(520,165,`<path d="M28 11H491L509 28V138H363V165H156V140H12V27Z"/>
    <path d="M19 32L32 19H486L502 34V116H19Z" fill="none" stroke="#736f69" stroke-width="2"/>
    <path d="M1 105H519V117H1Z"/><path fill="${bone}" d="M12 108H508V111H12Z"/>
    ${repeat(3,i=>`<g transform="translate(${67+i*189} 0)"><path d="M-4 15V-8L-18 -14V-25H30V-14H2V15Z"/><path fill="${bone}" d="M-14 -22H27V-18H-14Z"/></g>`)}`)
}
export function lintel(w:number,h:number,i:number) {
  const c=['#63d4aa','#ffba46','#f4ada4','#8ee6f0'][i]
  const a=w/2
  const b=h+12
  const deck = `<path d="M-15 -21H${w+15}V${b+17}H-19Z"/>
    <path d="M-28 -26H${w+28}V-14H-28ZM-31 ${h+4}H${w+31}V${b+8}H-31Z"/>
    <path fill="${c}" d="M-24 -17H${w+22}V-14H-24ZM-16 -10H${w+16}V-7H-16ZM-11 ${h+4}H${w+14}V${h+7}H-11Z"/>
    <path fill="${c}" opacity=".23" d="M-17 -7L0 4V${h}L-17 ${b}ZM${w} 4L${w+12} -8V${b}L${w} ${h}Z"/>
    ${repeat(12,j=>`<path d="M${j*w/12} -24v6" stroke="#4b4b50" stroke-width="3"/>`)}
    <path d="M5 -26V-57H${w-4}V-26M6 -42H${w-4}" stroke="${ink}" fill="none" stroke-width="4"/>
    ${repeat(18,j=>`<path d="M${(j+1)*w/19} -56v29" stroke="${ink}" stroke-width="2"/>`)}`
  if(i===1)return svg(w,h,`<g transform="translate(${a} ${a})">
    ${[29,23,20,16,7,3].map((d,j)=>`<circle r="${a+d}" fill="${[ink,c,ink,'#553920',ink,c][j]}"/>`).join('')}
    ${repeat(16,j=>`<g transform="rotate(${j*22.5}) translate(0 ${a+13})"><circle r="5"/><path fill="${c}" d="M-3 0L-1 -3H2L3 0L1 3H-1Z"/></g>`)}

    <g class="bubbles">${repeat(6,j=>`<circle cx="${-a-15+j*5}" cy="${5-j*13}" r="${[4,8,3,5,2,3][j]}" stroke="#ffe0a4" stroke-width="2" fill="#392718"/>`)}</g>
  </g>`)
  return svg(w,h,deck)
}
export function scarf(){
  return svg(262,327,`<path d="M119 222C70 217 8 214 -72 178S-168 139 -284 167L-216 177L-270 210Q-137 167 -88 205Q-28 244 121 229Z"/>
  <path fill="${red}" d="M115 224Q-2 218 -91 173Q-161 140 -259 166L-188 173L-245 200Q-149 168 -87 200T115 227"/>
  <path fill="#ff5835" d="M96 224Q-10 212 -91 173Q-161 140 -259 166Q-140 151 -89 182Q-15 214 96 224"/>
  <path fill="#840018" d="M-149 156L-130 174L-154 184L-147 175L-165 156ZM-104 180Q-47 214 -13 215L-35 221Z"/>
  <path fill="${bone}" d="M-212 159L-184 173L-203 187L-193 173L-224 162Z"/>`)
}
export function tiles(){
  const tile=(x:number,y:number,k:number,j:number)=>`<g transform="translate(${x} ${y}) rotate(${j*9-25}) scale(${k} ${.82+j*.04})">
    <path d="M0 0H44V44H0Z" stroke="${ink}" stroke-width="6"/>
    <path fill="#ffcf69" d="M0 0H44V44H0Z"/><path fill="#892543" d="M0 0A22 22 0 0 0 44 0V44A22 22 0 0 0 0 44Z"/>
    <circle cx="22" cy="22" r="14" fill="${bone}"/><circle cx="22" cy="22" r="8" fill="#16766b"/><circle cx="19" cy="22" r="4"/></g>`
  return svg(272,191,`<g transform="translate(270 0)">${tile(-1,131,1,3)}${tile(4,74,.78,1)}${tile(2,19,.5,3)}${tile(53,117,.52,3)}${tile(64,47,1.16,5)}${tile(135,21,.52,7)}${tile(89,-36,.68,2)}${tile(120,138,.23,4)}${tile(161,80,.93,7)}</g>`)
}
export function flotilla(){
  const boat=(x:number,y:number,s:number,col:string)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-132 4L-60 -5L0 -64L36 -17L114 -35L69 13L-92 22Z" stroke="${ink}" stroke-width="7"/>
    <path fill="${bone}" d="M-126 2L-61 -3L0 -58L32 -12L106 -31L65 11L-90 19Z"/>
    <path fill="${col}" d="M-121 3L-8 2L102 -28L62 9L-91 17ZM-1 -55L-10 -3L-54 -4Z"/>
    <path fill="${ink}" opacity=".33" d="M-8 2L-90 17L62 9ZM0 -54L30 -10L-8 -2Z"/>
    <path fill="${col}" opacity=".5" d="M-81 25L62 14L92 26L-15 33L-91 36L-56 31ZM-44 42L29 34L61 41Z"/>
  </g>`
  return svg(240,260,`<path fill="#47b4c6" d="M2 216L240 207L459 267L310 261L495 323L-183 316L-82 281L-201 280Z"/>
    <path fill="#bdfaff" d="M0 240L268 222L402 251L246 239L321 263L187 256L-91 267ZM-254 324L74 296L19 315L265 289L167 311L406 299L137 332Z"/>
    ${boat(257,241,.42,'#ffce4c')}${boat(334,288,.62,'#f7a6da')}${boat(-154,269,.39,'#7dd5cf')}${boat(14,293,.99,'#ff411b')}`)
}

export function reflections(){
  const r=rng(83)
  return svg(1440,900,`
    <path d="M148 430H239V266H568V247H900V272H1197V472H1259V602H149Z"/>
    <g stroke="#373338" stroke-width="3" fill="none">
      <path d="M550 250V593H596V255M566 263V583M860 251V581H898V267M881 302V581M550 531H911M550 548H911M550 578H911"/>
      ${repeat(7,i=>`<path d="M543 ${276+37*i}h47M864 ${276+37*i}h56"/>`)}
      ${repeat(19,i=>`<path d="M${570+i*18} 531v47"/>`)}
    </g>
    <path fill="#784832" d="M569 298L588 310V511L569 522ZM866 313L884 299V521L866 508Z"/>
    ${repeat(13,i=>`<path fill="#201c19" d="M567 ${311+i*15}l22 4v5l-22 -4ZM865 ${315+i*15}l22 -4v5l-22 4Z"/>`)}
    <path fill="#ffce88" d="M565 523H891L885 528H573Z"/>
    ${repeat(28,()=>`<path fill="${r.pick(['#ffcf97','#62d4bc','#928469'])}" d="M${r.pick([r.r(236,546),r.r(895,1202)])} ${r.r(593,610)}h${r.r(2,14)}v4h-12Z"/>`)}
    <path style="opacity:var(--beam0)" fill="#3cbd94" fill-opacity=".35" d="M272 524L531 525L652 756L32 785Z"/>

    <path style="opacity:var(--beam2)" fill="#ff977b" fill-opacity=".18" d="M922 389L1197 389L1425 610L876 709Z"/>
    <path style="opacity:var(--beam3)" fill="#44d3ea" fill-opacity=".18" d="M1021 635L1249 635L1503 890L631 756Z"/>
    <g style="opacity:var(--beam1)">${repeat(31,()=>`<path fill="${r.pick(['#ffcc71','#77f5c9',bone])}" d="M${r.r(165,490)} ${r.r(638,767)}l${r.r(5,64)} -1l-5 3Z"/>`)}
    </g><g style="opacity:var(--beam3)">${repeat(36,()=>`<path fill="${r.pick(['#d5fffe','#5bcad5',bone])}" d="M${r.r(833,1394)} ${r.r(765,855)}l${r.r(6,76)} -2l-4 4Z"/>`)}</g>
  `)
}
