import * as THREE from 'three'

/** The first edition: two pages of flat ink drawings, drawn here with a pen that is never quite steady. */
const W = 2048, H = Math.round((W * 52) / 70)
type P = [number, number]
function sheet(draw: (g: CanvasRenderingContext2D, pen: (pts: P[], w: number, close?: boolean, fill?: 'ink' | 'paper') => void) => void) {
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d')!; let s = 7
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5 }
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.lineJoin = 'round'; g.lineCap = 'round'
  const pen = (pts: P[], w: number, close = false, fill?: 'ink' | 'paper') => {
    g.beginPath()
    pts.forEach(([x, y], i) => { const a = x + r() * 3, b = y + r() * 3; if (i) g.lineTo(a, b); else g.moveTo(a, b) })
    if (close) g.closePath()
    if (fill) { g.fillStyle = fill === 'ink' ? '#000' : '#fff'; g.fill() }
    g.strokeStyle = '#000'; g.lineWidth = w; g.stroke()
  }
  draw(g, pen)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter
  // v runs away from the reader, as the page lies.
  t.flipY = true
  return t
}
const ell = (x: number, y: number, a: number, b: number, n = 60, f = 0, t = 6.2832): P[] => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(f + (t * i) / n) * a, y + Math.sin(f + (t * i) / n) * b])

export const rightPage = () => sheet((g, pen) => {
  // Hills and sun behind.
  pen(Array.from({ length: 60 }, (_, i) => [i * 35, 470 - 90 * Math.sin(i * 0.17 + 0.6) - 30 * Math.sin(i * 0.5)] as P), 9)
  pen(Array.from({ length: 60 }, (_, i) => [i * 35, 590 - 60 * Math.sin(i * 0.12 + 2.4)] as P), 9)
  for (let i = 0; i < 46; i++) pen([[i * 46, 610 + 14 * Math.sin(i)], [i * 46 - 34, 676 + 14 * Math.sin(i)]], 4)
  pen(ell(1640, 210, 84, 84), 10, true, 'paper'); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; pen([[1640 + Math.cos(a) * 112, 210 + Math.sin(a) * 112], [1640 + Math.cos(a) * 168, 210 + Math.sin(a) * 168]], 12) }
  // Track.
  pen(ell(1010, 1000, 900, 400), 14, true, 'paper'); pen(ell(1010, 1000, 660, 236), 14, true, 'paper')
  for (let i = 0; i < 44; i++) pen(ell(1010, 1000, 780, 318, 3, (i / 44) * 6.2832, 0.07), 9)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) { g.fillStyle = '#000'; g.fillRect(960 + i * 36, 1240 + j * 23, 36, 23) }
  // The car of the first cover, in line.
  const o: P = [560, 1010], q = (p: P[]): P[] => p.map(([x, y]) => [o[0] + x * 1.28, o[1] + y * 1.28])
  for (const [y, l] of [[-70, 210], [-30, 150], [14, 190]]) pen(q([[-70, y], [-70 - l, y]]), 10)
  pen(q([[60, -40], [150, -92], [330, -88], [420, -56], [640, -18], [700, 24], [690, 56], [40, 56], [16, 10]]), 15, true, 'paper')
  pen(q([[52, 26], [688, 34]]), 8)
  pen(ell(o[0] + 440 * 1.28, o[1] - 2, 44, 44), 9, true, 'paper'); pen(q([[430, -16], [444, -26], [444, 22]]), 12)
  pen(q([[196, -92], [186, -190], [214, -262], [236, -206], [276, -210], [306, -262], [326, -196], [392, -160], [318, -128], [300, -90]]), 14, true, 'paper'); pen(ell(o[0] + 312 * 1.28, o[1] - 176 * 1.28, 9, 11), 9, true, 'ink'); pen(q([[392, -160], [370, -150]]), 18)
  pen(q([[196, -120], [110, -170], [70, -150], [120, -120], [180, -86]]), 12, true, 'paper')
  for (const x of [130, 560]) { pen(ell(o[0] + x * 1.28, o[1] + 64 * 1.28, 96, 96), 12, true, 'ink'); pen(ell(o[0] + x * 1.28, o[1] + 64 * 1.28, 46, 46), 6, true, 'paper') }
  // Daisies in one margin only: he lands in the other.
  for (const [x, y, s] of [[150, 1330, 1], [270, 1400, 0.7], [400, 1440, 0.5]]) { pen([[x, y + 34 * s], [x + 6, y + 130 * s]], 8); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.2832; pen(ell(x + Math.cos(a) * 44 * s, y + Math.sin(a) * 44 * s, 20 * s, 20 * s, 14), 7, true, 'paper') } pen(ell(x, y, 22 * s, 22 * s, 18), 6, true, 'ink') }
})

export const leftPage = () => sheet((g, pen) => {
  // The cover turns over, so this side is drawn mirrored: x runs from the hinge outward.
  g.translate(W, 0); g.scale(-1, 1)
  const deck = 900, a = 560, b = 1440, top = 330
  // City behind.
  pen([[40, 860], [40, 780], [120, 780], [120, 720], [210, 720], [210, 800], [300, 800], [300, 740], [380, 740], [380, 860]], 8); pen([[1640, 860], [1640, 760], [1730, 760], [1730, 690], [1800, 690], [1800, 780], [1900, 780], [1900, 730], [1990, 730], [1990, 860]], 8)
  pen(ell(1000, 760, 130, 120, 30, Math.PI, Math.PI), 9); pen([[860, 860], [860, 760], [1140, 760], [1140, 860]], 9); for (const x of [800, 1200]) { pen([[x - 12, 860], [x - 12, 560], [x, 500], [x + 12, 560], [x + 12, 860]], 8); pen([[x - 24, 640], [x + 24, 640]], 8) }
  // Bridge.
  const cable = (x0: number, y0: number, x1: number, y1: number, sag: number): P[] => Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)] })
  for (const c of [cable(a, top, b, top, 470), cable(60, deck, a, top, 70), cable(b, top, 1990, deck, 70)]) { pen(c, 15); c.forEach(([x, y], i) => { if (i % 2 && y < deck - 14) pen([[x, y], [x, deck]], 5) }) }
  for (const x of [a, b]) { pen([[x - 34, 1130], [x - 26, top - 20], [x + 26, top - 20], [x + 34, 1130]], 14, true, 'paper'); for (const y of [450, 620, 790]) pen([[x - 28, y], [x + 28, y]], 12); pen([[x - 44, top - 20], [x + 44, top - 20], [x, top - 66]], 12, true, 'ink') }
  pen([[20, deck], [2028, deck], [2028, deck + 34], [20, deck + 34]], 12, true, 'paper'); for (let x = 60; x < 2000; x += 60) pen([[x, deck + 34], [x + 30, deck]], 5)
  // Waves, in rows.
  for (let j = 0; j < 8; j++) for (let i = 0; i < 17; i++) pen(ell(60 + i * 122 + (j % 2) * 60, 1130 + j * 48, 40, 17, 10, Math.PI, Math.PI), 7)
  // Clouds and stars on strings.
  for (const [x, y] of [[300, 260], [1010, 180], [1750, 300]]) { pen([[x, 0], [x, y - 60]], 4); pen([...ell(x - 80, y, 60, 54, 10, 2.6, 2.6), ...ell(x, y - 26, 78, 74, 12, 3.4, 2.7), ...ell(x + 90, y, 58, 50, 10, 4.2, 2.6)], 10, true, 'paper') }
  for (const [x, y] of [[620, 150], [1330, 120], [1560, 200], [480, 90]]) { pen([[x, 0], [x, y - 26]], 4); pen(Array.from({ length: 10 }, (_, i) => { const q = -Math.PI / 2 + (i / 10) * 6.2832, R = i % 2 ? 12 : 30; return [x + Math.cos(q) * R, y + Math.sin(q) * R] as P }), 7, true, 'ink') }
})
