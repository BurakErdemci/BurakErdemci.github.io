import { Kit, M, type V2, type V3 } from '../core/kit'
import { dress } from '../core/materials'
import { artToWorld, BRANCHES, CRACK, ROAD_W } from '../crack'
import { rng } from '../core/rand'

function ribbon(k: Kit, pts: V2[], w: number, y: number, tone: 'bone' | 'g2', cap: number) {
  const n = pts.length, L: V3[] = [], R: V3[] = []
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[Math.min(n - 1, i + 1)]
    const d0 = norm(i ? [b[0] - a[0], b[1] - a[1]] : [c[0] - b[0], c[1] - b[1]]), d1 = norm(i < n - 1 ? [c[0] - b[0], c[1] - b[1]] : [b[0] - a[0], b[1] - a[1]])
    const t = norm([d0[0] + d1[0], d0[1] + d1[1]]), nx = -t[1], nz = t[0], s = Math.min(2, 1 / Math.max(0.45, nx * -d0[1] + nz * d0[0]))
    const half = (w / 2) * (i === n - 1 ? cap : 1)
    L.push([b[0] - nx * half * s, y, b[1] - nz * half * s]); R.push([b[0] + nx * half * s, y, b[1] + nz * half * s])
  }
  for (let i = 0; i < n - 1; i++) k.face([L[i], R[i], R[i + 1], L[i + 1]], M.paper, tone)
  return { L, R }
}
const norm = (v: V2): V2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** Ground, water and the bone-white road: everything that exists before the city does. */
export function road() {
  const k = new Kit(), r = rng(3)
  const pts = CRACK.map(artToWorld)
  for (const b of BRANCHES) ribbon(k, b.map(artToWorld), 9, 0.02, 'g2', 0.25)
  ribbon(k, pts, ROAD_W, 0.05, 'bone', 1)
  return { roads: dress(k.build('road'), { ground: true }), marks: marks(r) }
}
function marks(r: ReturnType<typeof rng>) {
  const k = new Kit()
  const y = 0.08
  // Lane dashes on the long segment only: that is where the camera lands.
  for (let z = 330; z > -700; z -= 12) for (const x of [-4.1, 4.1]) {
    const t = 0.232 + Math.max(0, (150 - z) / 900) * 0.05
    k.when({ t0: t, t1: t + 0.006, grow: [0, 0, 1], pivot: [x, y, z] }, () => k.face([[x - 0.14, y, z], [x + 0.14, y, z], [x + 0.14, y, z - 5.5], [x - 0.14, y, z - 5.5]], M.ink, 'ink'))
  }
  for (const x of [-ROAD_W / 2 + 0.9, ROAD_W / 2 - 0.9]) k.when({ t0: 0.232, t1: 0.262, grow: [0, 0, 1], pivot: [x, y, 330] }, () => k.face([[x - 0.09, y, 330], [x + 0.09, y, 330], [x + 0.09, y, -700], [x - 0.09, y, -700]], M.ink, 'g3'))
  // Dry pen scratches: tyre marks, seams, patches. They keep the big white surface from being empty.
  k.when({ t0: 0.236, t1: 0.25 }, () => {
    for (let i = 0; i < 190; i++) {
      const z = 120 - r() ** 1.5 * 460, x = r.r(-11, 11), l = r.r(1, 9), dx = r.r(-0.25, 0.25)
      k.line([x, y, z], [x + dx, y, z - l], 0.035, r.chance(0.5) ? 'g3' : 'ink')
    }
    for (let i = 0; i < 16; i++) { const z = 90 - i * 31 + r.r(-7, 7); k.line([-12.2, y, z], [12.2, y, z + r.r(-0.6, 0.6)], 0.06, 'g3') }
    for (let i = 0; i < 7; i++) { const z = 40 - i * 46, x = r.r(-8, 6), w = r.r(2, 4), l = r.r(3, 7); k.poly([[x, y, z], [x + w, y, z], [x + w + 0.2, y, z - l], [x, y, z - l]], 0.06, 'g2', true) }
    for (const [x, z] of [[2.2, 24], [-6.4, -30], [7.2, -92]] as V2[]) { for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.2832, b = ((i + 1) / 14) * 6.2832; k.line([x + Math.cos(a) * 0.55, y, z + Math.sin(a) * 0.55], [x + Math.cos(b) * 0.55, y, z + Math.sin(b) * 0.55], 0.06) } }
  })
  return dress(k.build('marks'))
}
