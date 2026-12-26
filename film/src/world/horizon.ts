import { Kit, M, env, type Mat, type Tone, type V2 } from '../core/kit'
import { dress } from '../core/materials'
import { rng } from '../core/rand'

/** What stands between the last street and the sky: loose blocks, then two folds of hills. */
type R = ReturnType<typeof rng>
function fold(k: Kit, from: V2, to: V2, h: number, tone: Tone, r: R, n = 34) {
  const flat: Mat = { ...M.ink, lit: tone, mid: tone, dark: tone, top: tone, edge: 'ink', w: 0.5 }
  let prev: [number, number, number] | null = null, y = h * 0.5
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = from[0] + (to[0] - from[0]) * t, z = from[1] + (to[1] - from[1]) * t
    // Long shoulders and short breaks, like ground that has been cut rather than rolled.
    y = Math.max(h * 0.3, Math.min(h, y + (r.chance(0.7) ? r.r(-0.12, 0.13) : r.r(-0.4, 0.34)) * h))
    const p: [number, number, number] = [x, y, z]
    if (prev) { const q = [[prev[0], -2, prev[2]], [p[0], -2, p[2]], p, prev] as [number, number, number][]; k.face(q, flat, tone); k.face([...q].reverse(), flat, tone); k.line(prev, p, 0.9, 'ink') }
    prev = p
  }
}
function field(k: Kit, n: number, r: R, place: (i: number) => V2, grow: number) {
  for (let i = 0; i < n; i++) {
    const [x, z] = place(i), far = i / n
    // The road out of the book runs through here.
    if (z > -120 && Math.abs(x - 1156) < 95) continue
    k.block(x, 0, z, r.r(18, 34) * (1 + far), (r.r(8, 20) + (r.chance(0.12) ? r.r(10, 26) : 0)) * (1 + far * grow), r.r(18, 34) * (1 + far), r.pick([M.night, M.slab, M.tower, M.night]), { bottom: false, w: 0.16 })
  }
}
export function horizonCity() {
  const k = new Kit(), r = rng(9)
  k.when({ t0: 0.196, t1: 0.24, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    field(k, env.lite ? 70 : 170, r, (i) => { const s = r.chance(0.5) ? 1 : -1; return [s * r.r(60, 1500), -880 - (i / 170) * 420 - r.r(0, 90)] }, 1.1)
    fold(k, [-3000, -1560], [3000, -1480], 210, 'g1', r); fold(k, [-3400, -2100], [3400, -2000], 390, 'g2', r)
    // The Asian side of the strait keeps going right and left of the frame.
    field(k, env.lite ? 12 : 24, r, () => [r.r(330, 470), r.r(-250, 60)], 0.3)
    fold(k, [900, 900], [1500, -1500], 230, 'g1', r); fold(k, [-1100, 900], [-1500, -1500], 260, 'g1', r)
  })
  return dress(k.build('horizon-city'))
}
export function horizonPlain() {
  const k = new Kit(), r = rng(31)
  k.when({ t0: 0.492, t1: 0.51, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    field(k, env.lite ? 70 : 190, r, (i) => { const a = r.r(-1, 1); return [1290 + (i / 190) * 560 + r.r(0, 70), -290 + a * (330 + i * 2.6)] }, 1.2)
    field(k, env.lite ? 40 : 110, r, (i) => [r.r(420, 1300), -470 - (i / 110) * 420], 0.9)
    field(k, env.lite ? 30 : 100, r, (i) => [r.r(560, 1300), 10 + (i / 100) * 420], 0.9)
    fold(k, [2050, -1500], [2150, 1100], 170, 'g1', r); fold(k, [2700, -2100], [2800, 1700], 330, 'g2', r)
    fold(k, [200, -1050], [2100, -1250], 150, 'g1', r); fold(k, [100, -1600], [2700, -1800], 280, 'g2', r)
    fold(k, [300, 620], [2100, 760], 150, 'g1', r); fold(k, [200, 1150], [2800, 1300], 280, 'g2', r)
  })
  return dress(k.build('horizon-plain'))
}
