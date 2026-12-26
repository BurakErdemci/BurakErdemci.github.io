import { words } from '../../words'
import { Vector3, type PerspectiveCamera } from 'three'
import type { Quad } from '../../sheet'
import { css, square } from '../../core/pin'
import { K, at, spot } from './score'
import './type.css'

// The same links are the type for the press and the complete list in the document.
function rows(id: string, icons: string[]) {
  return [...document.querySelectorAll<HTMLAnchorElement>(id + ' li a')].map((a,i) =>
    [a.querySelector('strong')!.textContent!, a.querySelector('span')!.textContent!, a.href, icons[i]])
}
const projects = rows('#contributions', [
  'M3 6H33V30H3Z M3 11H33M3 25H33M15 14L22 18L15 22Z M9 6V11M18 6V11M27 6V11M9 25V30M18 25V30M27 25V30',
  'M5 4H15V13H5ZM10 13V26H20M20 20H32V32H20ZM15 9H26V16',
  'M3 7H33V29H3ZM12 7V29M16 18L21 23L29 13',
  'M3 29V7H14L17 11H33V29ZM4 15H33M16 26L21 18',
  'M4 6H32V30H4ZM25 12V21H11M16 16L11 21L16 26',
  'M7 15H29V31H7ZM11 15V11A7 7 0 0 1 25 11V15M18 20V26',
])
const tools = rows('#tools', [
  'M4 11H30L23 4M32 25H6L13 32',
  'M3 12L18 4L33 12L18 20ZM3 18L18 26L33 18M3 24L18 32L33 24',
  'M5 4L26 20H18L23 30L18 32L13 22L7 28ZM22 9L26 13L33 5',
])

export function lettering(choose: (i: number) => void) {
  const el = document.createElement('section')
  el.id = 'source'
  el.hidden = true
  document.querySelector('main')!.append(el)
  el.innerHTML = `<h2></h2><p></p><div class="keys"></div>
    <a class="copy" aria-live="polite"><h3></h3><strong>${words.github} <span aria-hidden="true">↗</span></strong><p></p></a>`
  const title=el.querySelector('h2')!, link=el.querySelector('a')!, line=el.querySelector('.copy p')!, keys=el.querySelector('.keys')!
  // The two Unity dies share one engraved name above their separate keys.
  const names = [...new Set(projects.map(([name]) => name.split(' ')[0]))].map(name => {
    const label = document.createElement('span')
    label.textContent = name
    return label
  })
  function press(onTools: boolean) {
    const rows=onTools ? tools : projects
    const select = (i: number) => {
      choose(i)
      const [name,copy,url]=rows[i]
      link.querySelector('h3')!.textContent=name
      link.href=url
      line.textContent=copy
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
    }
    const buttons=rows.map(([name,,,icon],i)=>{
      const b=document.createElement('button')
      b.type='button'; b.setAttribute('aria-label',name); b.title=name
      // A projected SVG can cache the raster scale of the last approach.
      // Ink each key once at a fixed resolution so both directions sample the same strokes.
      const face = document.createElement('canvas')
      face.width = face.height = 144
      face.setAttribute('aria-hidden','true')
      const g = face.getContext('2d')!
      g.scale(4,4)
      g.lineWidth = 2.4
      g.lineJoin = 'bevel'
      g.strokeStyle = '#f4f1ea'
      g.stroke(new Path2D(icon))
      b.append(face)
      b.onclick = () => select(i)
      return b
    })
    return () => {
      const copy = document.querySelector(onTools ? '#tools' : '#contributions')!
      title.textContent=copy.querySelector('h2')!.textContent
      el.querySelector('p')!.textContent=copy.querySelector('p')!.textContent
      keys.classList.toggle('projects', !onTools)
      keys.replaceChildren(...(onTools ? buttons : [...names, ...buttons]))
      select(0)
    }
  }
  const contributions = press(false), instruments = press(true)
  const v=new Vector3(), from=square([[0,0],[456,0],[456,266],[0,266]]).invert()
  let current=0, lastTransform = ''
  return (p:number,cam:PerspectiveCamera,tall:boolean,y:number)=>{
    // On a phone the strip has no physical occluder. Only show it at reading height.
    const first = tall ? p >= K.open-.003 && p < K.leave+.004 : p >= at(.065) && p < at(.106)
    const second = tall ? p>=K.audit && p<K.go+.003 : p>at(.14) && p<at(.178)
    const mode = first ? 1 : second ? 2 : 0
    if(mode!==current) {
      if (el.contains(document.activeElement)) document.getElementById('plain')?.focus({ preventScroll: true })
      el.hidden=!mode
      if (mode===1) contributions()
      else if (mode===2) instruments()
      else choose(0)
      current=mode
    }
    if(!mode) return null
    const mask = !tall && first && y < 14 ? `inset(0 0 ${Math.min(100, (14-y)*100/25.6)}% 0)` : ''
    if (el.style.clipPath !== mask) el.style.clipPath = mask
    const heading = tall ? '' : 'sr'
    if (title.className !== heading) title.className = heading
    const q=(x:number,h:number):[number,number]=>{
      v.set(...(mode===1 ? spot(61+x,y+h,.15) : spot(230+x*.9,y+h*.9,.15))).project(cam)
      return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]
    }
    if (tall) {
      if (lastTransform) { el.style.transform = lastTransform = ''; el.inert = false }
      return el.getBoundingClientRect()
    }
    const corners: Quad = [q(-22,27.8),q(22,27.8),q(22,2.2),q(-22,2.2)]
    const transform = css(square(corners).multiply(from))
    if (transform !== lastTransform) el.style.transform = lastTransform = transform
    // Use the projection for the cursor mask. Reading layout here would flush every moving frame.
    const xs = corners.map(q=>q[0]), ys = corners.map(q=>q[1])
    const left = Math.min(...xs), top = Math.min(...ys)
    const outside = !!mask || Math.max(...xs) <= 0 || left >= innerWidth || Math.max(...ys) <= 0 || top >= innerHeight
    if (outside && el.contains(document.activeElement)) document.getElementById('plain')?.focus({ preventScroll: true })
    if (el.inert !== outside) el.inert = outside
    return new DOMRect(left,top,Math.max(...xs)-left,Math.max(...ys)-top)
  }
}
