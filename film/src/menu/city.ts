import { rng } from '../core/rand'

export const ink = '#0a0a0a', bone = '#f4f1ea', red = '#e8001c'
export type Point = { x: number; y: number }
export type Pen = CanvasRenderingContext2D

export function paper(c: HTMLCanvasElement, w: number, h: number) {
  const d = Math.min(devicePixelRatio, 2)
  c.width = Math.round(w * d); c.height = Math.round(h * d)
  const g = c.getContext('2d')!
  g.scale(d, d)
  return g
}

export function city(g: Pen, w: number, h: number, tall: boolean) {
  const dice = rng(34), unit = tall ? h / 1100 : Math.min(w / 1360, h / 800)
  g.fillStyle = ink; g.fillRect(0, 0, w, h)
  g.save()
  g.translate(w / 2, h / 2); g.scale(unit, unit)
  // The boundary follows the channel under the water, never across a block.
  const W = w / unit, H = h / unit, extent = Math.hypot(W,H)
  const bank = new Path2D('M-850 -860 L-545 -535 L-500 -396 L-235 -248 L-112 -196 L-30 -100 L108 128 L165 165 L318 200 L440 300 L480 465 L900 900')
  const river = new DOMMatrix()
  if (tall) river.translateSelf(W*.34,0).rotateSelf(.45*180/Math.PI)
  for (const side of [-1, 1]) {
    g.save()
    const clip = new Path2D(bank)
    clip.lineTo(extent*side,extent)
    clip.lineTo(extent*side,-extent)
    clip.closePath()
    const shore = new Path2D()
    shore.addPath(clip,river); g.clip(shore)
    g.rotate(side * .32)
    for (let y = -extent; y < extent; y += 95) for (let x = -extent; x < extent; x += 129) {
      const dx = Math.floor(y / 95) % 3 * 18
      g.fillStyle = '#252527'; g.fillRect(x + dx, y, 119, 86)
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        if (dice.chance(.18)) continue
        const a = x + dx + 3 + i * 38, b = y + 3 + j * 41, l = dice.i(19, 36), m = dice.i(20, 38)
        g.fillStyle = ink; g.fillRect(a + 4, b + 5, l, m)
        g.fillStyle = dice.pick(['#303033','#414145','#252527']); g.fillRect(a, b, l, m)
        g.fillStyle = '#252527'; g.fillRect(a + 3, b + 3, l - 6, m - 6)
        if (dice.chance(.34)) { g.fillStyle = '#414145'; g.fillRect(a + 5, b + 6, 7, 8) }
      }
    }
    g.restore()
  }
  g.save()
  g.transform(river.a,river.b,river.c,river.d,river.e,river.f)
  g.lineJoin = 'round'
  for (const [width, color] of [[227, ink], [211, '#414145'], [206, ink], [190, red]] as const) {
    g.lineWidth = width; g.strokeStyle = color; g.stroke(bank)
  }
  for (const [x, y, a] of [[-315, -289, .5], [238, 181, .28], [422, 317, 1.13]]) {
    g.save(); g.translate(x,y); g.rotate(a)
    for (let i = 0; i < 65; i++) {
      g.fillStyle = dice.chance(.15) ? bone : ink
      g.fillRect(dice.r(-83, 74), dice.r(-70, 70), dice.r(2, 21), dice.r(.6, 1.5))
    }
    g.fillStyle = ink
    g.fill(new Path2D('M-137 -23L3 -14L48 0L3 14L-137 23L-38 6L-38 -6Z'))
    g.fillStyle = bone
    g.fill(new Path2D('M-38 -9H13L36 0L13 9H-38Z'))
    g.fillStyle = ink; g.fillRect(-32,-6,49,12)
    g.fillStyle = bone; g.fillRect(-23,-4,23,8)
    g.restore()
  }
  // Suspension towers, trusses and the two tapered shadows on the strait.
  g.translate(-55,-111); g.rotate(-.55)
  g.fillStyle = ink; g.fillRect(-168,-16,336,32)
  g.strokeStyle = bone; g.lineWidth = 1.4
  for (const s of [-1,1]) {
    g.save(); g.scale(1,s)
    g.beginPath(); g.moveTo(-152,12); g.lineTo(152,12); g.stroke()
    g.setLineDash([8,7]); g.beginPath(); g.moveTo(-152,3); g.lineTo(152,3); g.stroke(); g.setLineDash([])
    for (const x of [-84,84]) {
      g.fillStyle = ink; g.fill(new Path2D(`M${x-6} 14l77 58h14l-79 -60Z`))
      g.fillStyle = bone; g.fillRect(x-5,8,10,14); g.fillStyle = ink; g.fillRect(x-3,10,6,9)
    }
    g.restore()
  }
  g.restore(); g.restore()
}

/** The round tower from the name shot, with its shadow crossing the smaller roofs. */
export function tower(g: Pen, w: number, h: number) {
  g.save()
  g.translate(w * .873, h * .813); g.scale(h/850,h/850)
  g.fillStyle = ink; g.fill(new Path2D('M-29 10L-174 144L-138 177L27 25Z'))
  for (const [x,y,r] of [[0,0,55],[9,-15,43],[20,-32,48],[24,-38,43]]) {
    g.beginPath(); g.arc(x,y,r,0,2*Math.PI)
    g.fillStyle = ink; g.fill()
    g.strokeStyle = '#414145'; g.lineWidth = 5; g.stroke()
    g.strokeStyle = bone; g.lineWidth = 1.2; g.stroke()
  }
  for (let i=0;i<24;i++) {
    const a = i*Math.PI/12
    g.beginPath(); g.moveTo(24+41*Math.cos(a),-38+41*Math.sin(a))
    g.lineTo(41,-65)
    g.strokeStyle = i===0 || i===8 ? bone : '#414145'; g.stroke()
  }
  g.fillStyle = red; g.fill(new Path2D('M41 -65L5 -2L-17 -29Z'))
  g.strokeStyle = bone; g.lineWidth = 2
  g.beginPath(); g.moveTo(41,-65); g.lineTo(54,-86); g.stroke()
  g.beginPath(); g.arc(54,-86,4,0,2*Math.PI); g.fill()
  g.restore()
}
