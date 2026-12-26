import { mix, smooth, span } from '../core/rand'
import { bone, ink, red, type Pen, type Point } from './city'

export function line(a: Point, b: Point, tall: boolean) {
  const bend = tall ? Math.abs(b.x - a.x) : Math.abs(b.y - a.y)
  const dx = tall ? (b.x - a.x) / 2 : bend / 2, dy = tall ? bend / 2 : (b.y - a.y) / 2
  const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2
  return [{ x: x - dx, y: y - dy }, { x: x + dx, y: y + dy }, b]
}

export function rail(g: Pen, route: Point[], width: number, color: string, t = 1) {
  g.beginPath()
  let left = route.slice(1).reduce((d, b, i) => d + Math.hypot(b.x-route[i].x,b.y-route[i].y), 0) * t
  let at = route[0]
  g.moveTo(at.x,at.y)
  for (const b of route.slice(1)) {
    const d = Math.hypot(b.x-at.x,b.y-at.y), k = Math.min(1, left / (d || 1))
    at = { x: mix(at.x,b.x,k), y: mix(at.y,b.y,k) }
    g.lineTo(at.x,at.y)
    if ((left -= d) <= 0) break
  }
  g.strokeStyle = color; g.lineWidth = width; g.lineJoin = g.lineCap = 'round'; g.stroke()
  return at
}

/** The last metre of rail swings down into the street; the same paper fills the lens. */
export function road(g: Pen, w: number, h: number, t: number) {
  const k = smooth(t), x = w / 2, y = h * (.5 - .52*k)
  const top = w * (.006 + .52*k**4), foot = w * (.05 + 1.3*k)
  g.fillStyle = bone
  const edge = new Path2D(`M${x-top} ${y}H${x+top}L${x+foot} ${h}H${x-foot}Z`)
  g.strokeStyle = ink; g.lineWidth = 14; g.stroke(edge); g.fill(edge)
  g.fillStyle = ink
  for (let i = 0; i < 8; i++) {
    const z = ((i/8 + t*.65) % 1) ** 2
    g.fillRect(x - z*w*.01, y + z*h, z*w*.02, h*.11*z*(1-k))
  }
}

// The two traces race into the same collar pin as the one on the horse.
// Its eye opens straight onto the live picture, even on a narrow screen.
function buckle(g: Pen, w: number, h: number, t: number) {
  const s = Math.min(w,h), far = Math.hypot(w,h)
  const lock = smooth(span(t,0,.36)), open = smooth(span(t,.36,1))
  const x = w/2 + Math.min(w*.17,h*.27)*lock, y = h*(.5-.055*lock)
  g.fillStyle = bone
  g.fillRect(0,0,w,h)
  g.save()
  g.translate(x,y)
  const strap = (angle:number) => {
    g.save()
    g.rotate(angle)
    g.translate(far*(1-lock),0)
    for (const [width, color] of [[.105,ink],[.078,bone],[.063,red]] as const) {
      g.fillStyle = color
      g.fillRect(0,-s*width/2,far,s*width)
    }
    g.fillStyle = ink
    for(let d=s*.19;d<far;d+=s*.094)g.fillRect(d,-s*.012,s*.026,s*.024)
    g.restore()
  }
  strap(Math.PI-.43)
  strap(-2.22)
  const r = s*.14*lock + far*open
  for (const [k, color] of [[1,ink],[.86,bone],[.76,ink],[.59,red]] as const) {
    g.beginPath(); g.arc(0,0,k*r,0,Math.PI*2); g.fillStyle=color; g.fill()
  }
  g.beginPath()
  g.arc(0,0,s*.034*lock+far*open,0,Math.PI*2)
  g.clip()
  g.clearRect(-far,-far,far*2,far*2)
  g.restore()
}

export function arrive(g: Pen, w: number, h: number, id: string, t: number, film: HTMLElement) {
  const k = smooth(t), s = Math.min(w,h), x = w/2, y = h/2
  const rect = (c: string, a: number, b: number, l: number, m: number) => { g.fillStyle = c; g.fillRect(a,b,l,m) }
  if (!id) {
    // The first picture is made of splinters: they close, and fly apart round his finger.
    const far = Math.hypot(w,h), open = smooth(span(t,.16,1)), n = 22
    for (let i=0;i<n;i++) {
      const a = i/n*Math.PI*2+.13, b = (i+1)/n*Math.PI*2+.13, own = .55+.45*Math.abs(Math.sin(i*7.3)), d = open**(1+own)*far
      const mid = (a+b)/2, cx = x+Math.cos(mid)*d, cy = y+Math.sin(mid)*d, turn = open*(i%2 ? .5 : -.5)*own
      g.fillStyle = [red,ink,bone][i%3]
      g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx+Math.cos(a+turn)*far,cy+Math.sin(a+turn)*far); g.lineTo(cx+Math.cos(b+turn)*far,cy+Math.sin(b+turn)*far); g.closePath(); g.fill()
    }
    const near = 1+.16*(1-k)
    film.style.transform = `translate(${x*(1-near)}px,${y*(1-near)}px) scale(${near})`
  } else if (id === 'gamachine') {
    const hit = smooth(span(t,.18,.42)), zoom = smooth(span(t,.4,1)), size = s * (.32*smooth(span(t,0,.18)) - .07*hit) + Math.max(w,h)*1.4*zoom
    rect(bone,0,0,w,h)
    g.save(); g.translate(x,y + s*.045*hit); g.scale(size,size)
    rect(ink,-.62,-.5,1.24,1.13)
    rect('#414145',-.58,-.46,1.16,1.04-.1*hit)
    rect(bone,-.53,-.41,1.06,.84)
    g.fillStyle = red; g.fill(new Path2D('M.29 -.23V.11H-.1V.25L-.34 .04L-.1 -.17V-.03H.15V-.23Z'))
    if (zoom) g.clearRect(-.53*zoom,-.41*zoom,1.06*zoom,.84*zoom)
    g.restore()
    film.style.transform = `translate(${-x*.13*(1-zoom)}px,${-y*.13*(1-zoom)}px) scale(${1+.13*(1-zoom)})`
  } else if (id === 'pop-up-racers') {
    for (const side of [-1,1]) {
      g.save(); g.translate(x,0); g.scale(side,1)
      const fold = Math.sin(Math.PI*t), edge = x*k, curl = x*.25*fold
      const leaf = new Path2D(`M${edge+curl} 0H${x*2}V${h}H${edge-curl}Q${edge+curl} ${y} ${edge+curl} 0Z`)
      g.fillStyle = bone; g.fill(leaf)
      g.strokeStyle = ink; g.lineWidth = 3*fold; g.stroke(leaf)
      g.fillStyle = '#414145'
      g.fill(new Path2D(`M${edge+curl} 0Q${edge+curl} ${y} ${edge-curl} ${h}L${edge+curl*1.9} ${h-y*fold}Z`))
      g.strokeStyle = red; g.lineWidth = 6*fold
      g.beginPath(); g.moveTo(edge-curl,h); g.lineTo(edge+curl*1.9,h-y*fold); g.stroke()
      g.restore()
    }
    film.style.transform = `translate(${x}px,${y}px) perspective(${h}px) scale(${1+1.15*(1-k)}) rotateX(${(1-k)*38}deg) translate(${-x}px,${-y}px)`
  } else if (id === 'klipler') {
    const cols = w > h ? 5 : 3, rows = w > h ? 3 : 5
    for (let i=0;i<cols;i++) for (let j=0;j<rows;j++) {
      const d = Math.abs(i-(cols-1)/2)+Math.abs(j-(rows-1)/2)
      const a = span(t,d*.115,d*.115+.64), u = w/cols, v = h/rows
      const gap = smooth(span(a,.25,1)) * v / 2
      g.fillStyle = a < .09 ? bone : a < .23 ? red : ink
      if (a === 1) continue
      g.fillRect(i*u,j*v,u+1,v/2-gap); g.fillRect(i*u,j*v+v/2+gap,u+1,v/2-gap+1)
    }
  } else if (id === 'harness') {
    buckle(g,w,h,t)
  } else if (id === 'kaynak') {
    for (const side of [-1,1]) {
      g.save(); g.translate(x,0); g.scale(side,1)
      const a = k*(x+100)
      rect(bone,a,0,x,h)
      rect(ink,a,0,42,h)
      for (let j=-1;j<20;j++) rect(bone,a+9,h*(j+k)/18,24,h*.028)
      g.fillStyle = red; g.fill(new Path2D(`M${a+42} ${h*.7}l${x} ${-h*.65}v32L${a+42} ${h*.7+32}Z`))
      g.restore()
    }
  } else {
    // The road recedes to the monitor bezel. Its glass already fills the lens on the first cut.
    const cx = w > h*1.27 ? w*.32 : x, cy = h*.38
    const scale = 1 + 1.12*(1-k)
    film.style.transform = `translate(${(1-scale)*cx}px,${(1-scale)*cy}px) scale(${scale})`
    const reveal = smooth(span(t,0,.24)), pull = smooth(span(t,.06,.84))
    const l = w*(.39 + .39*pull), m = h*(.26 + .47*pull)
    const u = mix(x,cx,pull), v = mix(y,cy,pull)
    rect(ink,0,0,w,h)
    rect(bone,u-l-10,v-m-10,l*2+20,m*2+20)
    rect(ink,u-l,v-m,l*2,m*2)
    rect(red,u-l+12,v-3,2*l-24,6)
    g.clearRect(u-l+12,v-(m-12)*reveal,2*l-24,2*(m-12)*reveal)
  }
}
