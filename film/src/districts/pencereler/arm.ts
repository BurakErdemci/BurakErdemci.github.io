import { mix, smooth, span } from '../../core/rand'

const ink='#0a0a0a', steel='#62676a', bone='#f4f1ea', gold='#ffbb45'

function axle(size:number) {
  return `<g transform="scale(${size})">
    <path fill="${ink}" d="M-34 -15L-14 -35H16L35 -15V16L15 35H-15L-34 15Z"/>
    <path fill="${steel}" d="M-29 -13L-12 -30H13L30 -13V13L13 30H-13L-29 12Z"/>
    <path fill="${bone}" d="M-29 8V-13L-12 -30H13L21 -22H-7Z"/>
    <circle r="24"/><circle r="18" fill="${gold}"/><circle r="14"/>
    <path fill="${bone}" d="M-9 0L-5 -8H5L10 0L5 8H-5Z"/><path d="M-5 -1L5 -4L6 0L-4 3Z"/>
  </g>`
}

function piston(){
  return `<path d="M3 -21L29 -31L62 -29L74 -18H142V15L54 26H14L0 16Z"/>
    <path fill="#9d9b96" d="M15 -19L31 -25H59L68 -15L61 17L25 20Z"/>
    <path fill="${bone}" d="M21 -18L32 -24H59L67 -15L34 -11Z"/>
    <path fill="${steel}" d="M27 -5H63L60 12H31Z"/>
    <path fill="${bone}" d="M76 -13L139 -12V9H77Z"/>
    <path fill="${steel}" d="M76 -5H132V5L76 9Z"/>
    <path fill="${gold}" d="M66 -16H73V17H65Z"/>
    <path d="M75 -18H80V16H75ZM102 -16H109V15H102ZM32 -5H38V10H32ZM42 -5H48V10H42ZM52 -5H58V10H52Z"/>
    <path stroke="${ink}" stroke-width="9" fill="none" d="M16 17Q46 54 98 31L143 7"/>
    <path stroke="${steel}" stroke-width="2" fill="none" d="M16 17Q46 54 98 31L143 7"/>`
}

export const arm = `<svg class="arm" aria-hidden="true" fill="${ink}">
  <defs><linearGradient id="shaft"><stop stop-color="#fff9bf" stop-opacity=".68"/><stop offset=".22" stop-color="#ffca58" stop-opacity=".26"/><stop offset=".6" stop-color="#ffb832" stop-opacity=".17"/><stop offset="1" stop-color="#ffbb45" stop-opacity="0"/></linearGradient></defs>
  <g class="crane">
    <g class="upper">${piston()}</g>
    <g class="lower">${piston()}</g>
    ${axle(.86)}
    <g class="elbow">${axle(1.18)}</g>
    <g class="wrist">
      <g class="lamp">
        <path fill="url(#shaft)" d="M68 -18L426 -163V161L68 18Z"/>
        <path fill="url(#shaft)" d="M71 -9L224 -29L217 9L72 6Z"/>
        <path d="M13 -20L40 -24L56 -33H74V32H54L39 23H10Z"/>
        <path fill="${steel}" d="M17 -14H40L54 -26V23L39 15H17Z"/>
        <path fill="${bone}" d="M23 -14H39L54 -26V-15L40 -6H20Z"/>
        <path fill="${gold}" d="M60 -26H68V25H60Z"/>
        <path fill="#fff6bf" d="M72 -21H78V20H72Z"/>
        <path d="M-2 6L37 23L62 43L91 39L104 30L98 51L59 63L20 41L-3 36Z"/>
        <path fill="${steel}" d="M4 16L36 30L61 50L91 44L74 53L58 55L30 37L2 31Z"/>
        <path fill="${bone}" d="M39 32L62 46L93 42L64 51Z"/>
      </g>
      ${axle(.78)}
    </g>
  </g>
</svg>`

export function rig(svg:SVGSVGElement){
  const joint=(name:string)=>svg.querySelector<SVGGElement>('.'+name)!
  const crane=joint('crane'),upper=joint('upper'),lower=joint('lower'),elbow=joint('elbow'),wrist=joint('wrist')
  return (small:boolean,t:number)=>{
    const reach=smooth(span(t,0,.84)), turn=smooth(span(t,.38,1))
    const angle=mix(88,small?121:40,reach)*Math.PI/180
    const fore=mix(-85,small?4:-21,reach)*Math.PI/180
    const a=small?258:168, b=small?116:154
    const x=a*Math.cos(angle),y=a*Math.sin(angle)
    const handX=x+b*Math.cos(fore), handY=y+b*Math.sin(fore)
    const beam=mix(44,small?9:-2,turn)-12*Math.sin(turn*Math.PI)
    crane.setAttribute('transform',`translate(${small?'103 539':'195 613'}) scale(${(small?.48:1)*smooth(span(t,0,.42))})`)
    upper.setAttribute('transform',`rotate(${angle*180/Math.PI}) scale(${a/144} 1)`)
    lower.setAttribute('transform',`translate(${x} ${y}) rotate(${fore*180/Math.PI}) scale(${b/144} 1)`)
    elbow.setAttribute('transform',`translate(${x} ${y})`)
    wrist.setAttribute('transform',`translate(${handX} ${handY}) rotate(${beam})`)
  }
}
