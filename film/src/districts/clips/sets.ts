import { words } from '../../words'
import * as THREE from 'three'
import { Kit, M, env, type Mat, type Tone, type V2, type V3 } from '../../core/kit'
import { dress } from '../../core/materials'
import { rng } from '../../core/rand'
import { text, textWidth } from '../../core/text'
import { SITE } from '../../world/site'
import { BOSS, C, DAWN, LATER, MERGE, SABAH, SIGN, STAND, Z } from './score'

type R = ReturnType<typeof rng>
/** `dx`: where on the road the set's own ruler begins; the later clips all share one. */
export const make = (name: string, fn: (k: Kit) => void, dx: number = LATER.x) => { const k = new Kit(); k.at(SITE.x, 0, SITE.z + dx, -Math.PI / 2); fn(k); k.pop(); return dress(k.build(name)) }
/** A house of the clips' city. Tones are given by hand: under a law it matters what a face is, not where the sun stands. */
const house: Mat = { top: 'g3', lit: 'g1', mid: 'g1', dark: 'g2', under: 'ink', edge: 'ink', w: 0.2 }
export const toward = (k: Kit, x: number, y: number, z0: number, w: number, h: number, t: Tone) => k.face([[x, y, z0], [x, y, z0 + w], [x, y + h, z0 + w], [x, y + h, z0]], M.ink, t)
/** Window in a wall that looks at the road from the far side (+z) or the near side (-z). */
export const beside = (k: Kit, x0: number, y: number, z: number, w: number, h: number, t: Tone, s: number) => s > 0 ? k.face([[x0, y, z], [x0 + w, y, z], [x0 + w, y + h, z], [x0, y + h, z]], M.ink, t) : k.face([[x0 + w, y, z], [x0, y, z], [x0, y + h, z], [x0 + w, y + h, z]], M.ink, t)
function tower(k: Kit, r: R, x: number, z: number, w: number, h: number, d: number, lit = 0.3, road = 0) {
  k.box(x, 0, z, w, h, d, house, { bottom: false })
  toward(k, x - 0.06, 0, z, d, h, 'g2')
  k.poly([[x - 0.1, 0, z], [x - 0.1, h, z], [x - 0.1, h, z + d], [x - 0.1, 0, z + d]], 0.2, 'ink')
  const n = Math.max(1, Math.round(d / 6)), m = Math.max(1, Math.floor((h - 4) / 6.4)), gz = d / n
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) if (!env.lite || (i + j) % 2) toward(k, x - 0.14, h - 6 - j * 6.4, z + i * gz + gz * 0.26, gz * 0.48, 3.7, r.chance(lit) ? 'bone' : 'ink')
  if (road) { const q = Math.max(1, Math.round(w / 6)), gx = w / q, zz = road > 0 ? z + d + 0.08 : z - 0.08; for (let j = 0; j < m; j++) for (let i = 0; i < q; i++) if (!env.lite || (i + j) % 2) beside(k, x + i * gx + gx * 0.26, h - 6 - j * 6.4, zz, gx * 0.48, 3.7, r.chance(lit) ? 'bone' : 'ink', road) }
  k.box(x - 0.8, h, z - 0.8, w + 1.6, 1.5, d + 1.6, house, { bottom: x >= 838 && x < 1000 })
  if (r.chance(0.4)) { const c = z + d * r.r(0.2, 0.7), e = x + w * 0.4; k.box(e, h + 1.5, c, 3.4, 5, 3.4, house); k.face([[e - 0.1, h + 1.5, c], [e - 0.1, h + 1.5, c + 3.4], [e - 0.1, h + 6.5, c + 3.4], [e - 0.1, h + 6.5, c]], M.ink, 'g3') }
}

/** Road, kerbs and the land under everything from here to the last wall. */
export function land() {
  return make('avenue', (k) => {
    const w = ROADW, x1 = BOSS.x + LATER.x + 30
    k.face([[560, 0.24, 900], [3000, 0.24, 900], [3000, 0.24, -900], [560, 0.24, -900]], M.ink, 'g1')
    k.face([[620, 0.42, Z + w], [x1, 0.42, Z + w], [x1, 0.42, Z - w], [620, 0.42, Z - w]], M.ink, 'way')
    for (const s of [-1, 1]) { const q = Z + s * (w + 0.4); k.box(850, 0, q - 0.4, 420 + LATER.x, 1.1, 0.8, { ...M.concrete, top: 'g3', lit: 'g2', dark: 'g2' }, { w: 0.12 }); k.line([850, 0.47, Z + s * (w - 1.2)], [1270 + LATER.x, 0.47, Z + s * (w - 1.2)], 0.1, 'g3') }
    const r = rng(77)
    // Only where nothing has to be read behind them.
    for (const x of [1012 + LATER.x, 1046 + LATER.x]) for (const s of [-1]) { const q = Z + s * (w + 4); k.beam([x, 0, q], [x, 16, q], 0.4, { ...M.slab, dark: 'g3', lit: 'g3', mid: 'g2' }); k.beam([x, 16, q], [x, 17, q - s * 5], 0.34, { ...M.slab, dark: 'g3' }); k.box(x - 0.7, 16.5, q - s * 7, 1.4, 0.6, 2.6, { ...M.bone, dark: 'bone', under: 'bone' }) }
    for (let i = 0; i < 100; i++) { const x = r.r(860, 1260 + LATER.x), q = r.r(-9, 9), l = r.r(2, 11); k.line([x, 0.47, Z + q], [x + l, 0.47, Z + q], 0.05, 'g3') }
  }, 0)
}
export const ROADW = 11
/** The centre line is its own set: it keeps moving under him while the film stands still. */
export function dashes() { return make('dashes', (k) => { for (let x = 850; x < 1270 + LATER.x; x += 13) k.face([[x, 0.5, Z + 0.22], [x + 6, 0.5, Z + 0.22], [x + 6, 0.5, Z - 0.22], [x, 0.5, Z - 0.22]], M.ink, 'ink') }, 0) }

/** The sign over the road: name of the district, and a board that carries the sentence. */
export function sign() {
  return make('sign', (k) => {
    const { x, w } = SIGN, y0 = env.lite ? 28 : 14, h = env.lite ? 5 : 19, steel: Mat = { ...M.steel, dark: 'ink', edge: 'g3', w: 0.14 }, X = x + 1.6
    for (const s of [-1, 1]) for (const d of [0, 7]) { k.beam([X + d, 0, Z + s * 27], [X + d, y0 + h + 2, Z + s * 27], 1.1, steel, { edges: true }) }
    for (const s of [-1, 1]) for (let y = 0; y < 28; y += 7) k.beam([X, y, Z + s * 27], [X + 7, y + 7, Z + s * 27], 0.5, steel, { edges: true })
    k.box(x, y0, Z - w / 2, 1.6, h, w, { ...M.red, top: 'red', lit: 'red', mid: 'red', dark: 'red' }, { w: 0.3 })
    k.poly([[x - 0.05, y0 + 0.9, Z - w / 2 + 0.9], [x - 0.05, y0 + 0.9, Z + w / 2 - 0.9], [x - 0.05, y0 + h - 0.9, Z + w / 2 - 0.9], [x - 0.05, y0 + h - 0.9, Z - w / 2 + 0.9]], 0.16, 'bone', true)
    k.beam([X, y0 + h + 1.2, Z - 27], [X, y0 + h + 1.2, Z + 27], 1, steel, { edges: true })
    const s = words.clips, cap = Math.min(16.5, w / textWidth(s, 'anton', 1, 0.045))
    k.lettering(() => k.at(x + 1, y0 + h + 1.8, Z, -Math.PI / 2).local(() => { k.at(0.7, -0.6, -1.2).local(() => text(k, s, 'anton', cap, 0, 0, M.red, { align: 0.5, track: 0.045, depth: 1, front: 'red' })); text(k, s, 'anton', cap, 0, 0, { ...M.bone, dark: 'g3', lit: 'g3' }, { align: 0.5, track: 0.045, depth: 1.4, front: 'bone', edges: true, w: 0.2 }) }))
  }, 0)
}
const frame = (k: Kit, x: number, y: number, w: number, h: number, t = 2.2, d = 3) => {
  const m: Mat = { ...M.ink, edge: 'g3', w: 0.18 }, a = Z - w / 2, b = y - h / 2
  k.box(x, b - t, a - t, d, t, w + 2 * t, m); k.box(x, b + h, a - t, d, t, w + 2 * t, m); k.box(x, b, a - t, d, h, t, m); k.box(x, b, a + w, d, h, t, m)
  k.box(x + d, b - t, a - t, 0.6, h + 2 * t, w + 2 * t, m, { edges: false })
}
/** Where the two stand once they are out. */
export const STAGE = { x: MERGE.x - 26, y: 25, z: 70 }
export function gantry() {
  return make('gantry', k => { const {x,y,w,h}=MERGE; frame(k,x,y,w,h) })
}
export function conflict() {
  return make('conflict', (k) => {
    const r = rng(1042), { x, y, w, h } = MERGE, steel: Mat = { ...M.steel, dark: 'g1', edge: 'g3', w: 0.16 }
    for (const s of [-1, 1]) for (const d of [4, 13]) { const q = Z + s * (w / 2 - 4); k.beam([x + d, 0, q], [x + d, y + h / 2, q], 1.8, steel, { edges: true }) }
    for (const s of [-1, 1]) for (let e = 0; e < y + h / 2 - 9; e += 9) { const q = Z + s * (w / 2 - 4); k.beam([x + 4, e, q], [x + 13, e + 9, q], 0.7, steel, { edges: true }) }
    // Avenue: low by the road, higher behind, so the two giants have a clear roof each.
    for (const s of [-1, 1]) {
      for (let q = 838; q < 1000; q += 26) tower(k, r, q, s < 0 ? Z - 46 : Z + 22, 23, r.r(13, 19), 24, 0.5, s < 0 ? 1 : -1)
      for (let q = 850; q < 1000; q += 34) tower(k, r, q, s < 0 ? Z - 88 - r.r(0, 6) : Z + 56 + r.r(0, 6), 28, r.r(16, 25), 32, 0.35)
      for (let i = 0; i < 9; i++) { const d = r.r(24, 38), a = 104 + i * 27 + r.r(-5, 5); tower(k, r, 900 + r.r(-50, 130), Z + s * a - (s < 0 ? d : 0), r.r(22, 34), r.r(26, 58), d, 0.3) }
      // Give the closer portrait positions the same continuous stage under both boots.
      const b = STAGE
      k.box(b.x-14,0,Z+(s<0?-50:17),34,b.y,33,house)
      k.box(b.x-14.3,b.y-1,Z+(s<0?-51:17),35,1.6,34,house)
      for(let i=0;i<5;i++)for(let j=0;j<3;j++)
        toward(k,b.x-14.2,3+j*7,Z+s*(21+i*5.6)-1.7,3.4,4,(i+j)%3?'ink':'bone')
      k.box(b.x - 14, 0, Z + s * b.z - 21, 34, b.y, 42, { ...house, top: 'g3' }); toward(k, b.x - 14.1, 0, Z + s * b.z - 21, 42, b.y, 'g2')
      for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) toward(k, b.x - 14.2, 3 + j * 7, Z + s * b.z - 18.6 + i * 5.6, 3.4, 4, r.chance(0.5) ? 'bone' : 'ink')
    }
  })
}
/** One of the crowd, cut from board, looking back down the road. `up`: 1 left arm, 2 right arm, 3 both. */
export function person(k: Kit, x: number, q: number, s: number, up: number, front: Tone, edge: Tone) {
  k.when({t0:-2,t1:-1,pivot:[x,q,s]},()=>k.at(x, 0.2, q, -Math.PI / 2).local(() => {
    const L: V2[] = up & 1 ? [[-1, 4.2], [-1.7, 6.8], [-1.2, 7], [-0.62, 4.9]] : [[-1.05, 2.5], [-0.72, 2.5], [-0.7, 4.4]], Q: V2[] = up & 2 ? [[0.62, 4.9], [1.2, 7], [1.7, 6.8], [1, 4.2]] : [[0.7, 4.4], [0.72, 2.5], [1.05, 2.5]]
    k.extrude([[-0.62, 0], [-0.16, 0], [0, 2.2], [0.16, 0], [0.62, 0], [0.66, 3.4], ...[...Q].reverse(), [0.24, 5], [0.55, 5.5], [0.4, 6.2], [-0.4, 6.2], [-0.55, 5.5], [-0.24, 5], ...[...L].reverse(), [-0.66, 3.4]].map(([a, b]) => [a * s, b * s] as V2), [], 0.3, { ...M.ink, edge }, { front, edges: true, w: 0.14 })
  }))
}
/** The rows share geometry, but each person has a separate pivot. */
export function crowd(half: 0 | 1) {
  return make('crowd' + half, (k) => {
    const r = rng(300 + half)
    for (let x = 872 + half * 3; x < 1000; x += env.lite ? 9 : 4.6) for (const s of [-1, 1]) person(k, x + r.r(-1.2, 1.2), Z + s * (ROADW + 3.4 + r.r(0, 5.6)), r.r(0.9, 1.15), r.pick([1, 2, 3, 3]), r.chance(0.2) ? 'acc' : 'ink', 'g3')
  })
}
export function morning() {
  return make('sabah', (k) => {
    const r = rng(7), z = SABAH.z, x0 = DAWN - 132, x1 = DAWN + 132, top = 74
    const wall: Mat = { top: 'g3', lit: 'g1', mid: 'g1', dark: 'g1', under: 'g1', edge: 'ink', w: 0.2 }
    k.box(x0, 0, z - 34, x1 - x0, top, 33.2, wall); beside(k, x0, 0, z - 0.7, x1 - x0, top, 'g1', 1)
    k.box(x0 - 1.4, top, z - 35, x1 - x0 + 2.8, 2.6, 36, { ...wall, dark: 'g2', lit: 'g2', mid: 'g2' })
    const S = SABAH
    const m: Mat = { ...M.ink, lit: 'g3', mid: 'g3', dark: 'g3', top: 'g3', edge: 'ink', w: 0.2 }, a = S.x - S.w / 2, b = S.y - S.h / 2
    for (const [x, y, w, h] of [[a - 1.6, b - 1.6, S.w + 3.2, 1.6], [a - 1.6, b + S.h, S.w + 3.2, 1.6], [a - 1.6, b, 1.6, S.h], [a + S.w, b, 1.6, S.h]]) k.box(x, y, z - 0.6, w, h, 1.6, m)
    // Doors, and the pavement he passes.
    for (const x of [DAWN - 110, DAWN - 70, DAWN + 64, DAWN + 104]) { beside(k, x, 0, z - 0.55, 8, 13, 'g2', 1); k.poly([[x, 0, z - 0.45], [x, 13, z - 0.45], [x + 8, 13, z - 0.45], [x + 8, 0, z - 0.45]], 0.2, 'ink') }
    k.box(x0, 0, z, x1 - x0, 1.2, 18, { ...wall, top: 'g2', dark: 'g2' })
    // Streets before and after, so the wall has a town.
    for (let x = 1030; x < 1034; x += 8) tower(k, r, x - 26, z - 40, 24, 48, 38, 0.3, 1)
    for (let i = 0; i < 6; i++) tower(k, r, x1 + 6 + i * 30, z - 30 - r.r(0, 10), 25, r.r(30, 60), 34, 0.3, 1)
    for (let i = 0; i < 7; i++) tower(k, r, 1060 + i * 44, z - 110 - r.r(0, 40), 32, r.r(86, 112), 36, 0.25, 1)
  })
}

/** The last wall: a black cathedral front with one window in it. */
export function cathedral() {
  return make('cathedral', (k) => {
    const r = rng(666), { x, y, w, h } = BOSS, B = y - h / 2, black: Mat = { ...M.ink, edge: 'g2', w: 0.3 }
    frame(k, x, y, w, h, 3.4, 4)
    // Spires: pointed, uneven, two sides of one mountain.
    const spire = (z: number, s: number, H: number, X: number) => k.at(X, 0, z, -Math.PI / 2).local(() => {
      k.extrude([[-s, 0], [s, 0], [s, H * 0.62], [s * 0.72, H * 0.66], [s * 0.72, H * 0.76], [0, H], [-s * 0.72, H * 0.76], [-s * 0.72, H * 0.66], [-s, H * 0.62]], [], 8, { ...black, top: 'ink' }, { front: 'g1', edges: true, w: 0.34, edgeTone: 'g2' })
      for (const q of [0.12, 0.34]) k.at(0, H * q, 8.1).local(() => k.extrude([[-s * 0.42, 0], [s * 0.42, 0], [s * 0.42, H * 0.11], [0, H * 0.17], [-s * 0.42, H * 0.11]], [], 0.1, black, { front: r.chance(0.5) ? 'acc' : 'g3', edges: true, w: 0.24, edgeTone: 'g3' }))
    })
    for (const s of [-1, 1]) { spire(Z + s * (w / 2 + 14), 9.5, 138, x + 6); spire(Z + s * (w / 2 + 34), 8.5, 104, x - 4); spire(Z + s * (w / 2 + 52), 9, 122, x + 14); spire(Z + s * (w / 2 + 73), 10, 84, x) }
    k.box(x + 4.6, 0, Z - w / 2 - 6, 26, B - 2, w + 12, { ...black, dark: 'g1' })
    for (let i = 0; i < 4; i++) k.box(x - 7 - i * 5, 0, Z - w / 2 + i * -3, 7, B - 3.4 - i * 3.4, w + i * 6, { top: 'way', lit: 'g3', mid: 'g3', dark: 'g3', under: 'ink', edge: 'ink', w: 0.2 })
  })
}
/** The floor before it, and the city he stands over. */
export function boss() {
  return make('arena', (k) => {
    const r = rng(667)
    // Floor of the arena: a clear lane for one man, checkers left and right of it.
    const q = 15
    for (let i = 0; i < 20; i++) for (let j = 0; j < 14; j++) for (const s of [-1, 1]) { const X0 = 1262 + i * q, z0 = Z + s * (24 + j * q), z1 = z0 + s * q, [a, b] = s > 0 ? [z0, z1] : [z1, z0]; k.face([[X0, 0.34, b], [X0 + q, 0.34, b], [X0 + q, 0.34, a], [X0, 0.34, a]], M.ink, (i + j) % 2 ? 'g3' : 'ink') }
    k.face([[1262, 0.36, Z + 24], [1562, 0.36, Z + 24], [1562, 0.36, Z - 24], [1262, 0.36, Z - 24]], M.ink, 'way')
    for (const s of [-1, 1]) k.line([1262, 0.5, Z + s * 24], [1562, 0.5, Z + s * 24], 0.5, 'ink')
    for (let i = 0; i < 26; i++) { const X0 = r.r(1300, 1540), z = r.r(-21, 21), l = r.r(3, 12); if (Math.abs(X0 - STAND[0]) > 16) k.line([X0, 0.5, Z + z], [X0 + l, 0.5, Z + z + r.r(-3, 3)], 0.12, 'g3') }
    // The city he stands over.
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const d = r.r(26, 40), a = 152 + (i % 6) * 40 + r.r(-8, 8), X0 = 1395 + Math.floor(i / 6) * 58 + r.r(-12, 12); tower(k, r, X0, Z + s * a - (s < 0 ? d : 0), r.r(24, 34), r.r(18, 44), d, 0.35) }
  })
}
export const BAR = { w: 196, h: 7.4, n: 10 }
/** The boss's life. Built around its own middle, because later it falls and becomes something else. */
export function bar() {
  const k = new Kit(), { w, h, n } = BAR, a = -w / 2, m: Mat = { ...M.ink, dark: 'ink', edge: 'bone', w: 0.3 }
  k.at(0, 0, 0, Math.PI)
  k.box(a - 1.4, -h / 2 - 1.4, -0.6, w + 2.8, h + 2.8, 0.5, m, { edges: false })
  for (const s of [-1, 1]) k.box(a - 1.4, s * (h / 2 + 0.7) - 0.7, 0, w + 2.8, 1.4, 1.2, { ...M.bone, lit: 'bone', mid: 'bone', dark: 'bone', top: 'bone', under: 'bone' }, { w: 0.26 })
  for (let i = 0; i <= n * 2; i++) k.box(a + (w * i) / (n * 2) - 0.45, -h / 2, 0, i % 2 ? 0.5 : 0.9, h, 0.9, { ...M.bone, lit: 'bone', mid: 'bone', dark: 'bone', top: 'bone' }, { w: 0.12 })
  k.pop(); return dress(k.build('bar'))
}
export function plate() {
  const k = new Kit(), cap = 7.6, a = textWidth('VORATHUL', 'anton', cap, 0.05), b = textWidth('NERFED', 'anton', cap, 0.05), w = a + b + 13, x0 = -BAR.w / 2
  k.at(0, 0, 0, Math.PI)
  const y = -BAR.h / 2 - 15.2
  k.at(x0 - 1, y, 0.4, 0, 0, -0.012).local(() => {
    k.extrude([[-1.2, 0], [w - 0.6, 0.5], [w + 1, 12.4], [0.2, 13]], [], 1, { ...M.bone, dark: 'g3' }, { front: 'bone', edges: true, w: 0.34 })
    k.lettering(() => { text(k, 'VORATHUL', 'anton', cap, 3.4, 2.6, M.ink, { track: 0.05, front: 'ink', z: 1.1 }); for (const q of [3, 7]) k.at(a + 4.6, q, 0).local(() => k.extrude([[0, 0], [1.7, 0], [1.7, 1.8], [0, 1.8]], [], 0, M.ink, { front: 'ink', z: 1.1 })); text(k, 'NERFED', 'anton', cap, a + 8.6, 2.6, M.ink, { track: 0.05, front: 'acc', z: 1.1 }) })
  })
  k.pop(); return dress(k.build('plate'))
}
/** Tablet on the arena floor that carries the last clip's words. */
export const TABLET = { x: 1418, z0: Z - 76, z1: Z - 32, y0: 2.4, y1: 21 }
export function tablet() {
  return make('tablet', (k) => {
    const t = TABLET, X = t.x, a = t.z0, b = t.z1
    k.at(X, 0, 0, -Math.PI / 2).local(() => k.extrude([[a - 1.6, 0], [b + 1.6, 0], [b + 1.6, t.y1 - 1], [b - 3, t.y1 + 3.4], [a + 3, t.y1 + 3.4], [a - 1.6, t.y1 - 1]], [], 2.4, { ...M.bone, dark: 'g3', lit: 'g3' }, { front: 'way', edges: true, w: 0.4 }))
  })
}
/** Its foot stays where it is when the board folds down. */
export function plinth() {
  return make('plinth', (k) => { const t = TABLET; k.box(t.x - 4.4, 0, t.z0 - 4, 8, 1.6, t.z1 - t.z0 + 8, { ...M.bone, dark: 'g3', top: 'way' }, { w: 0.24 }) })
}
/** Tracks that come in from both sides and join the one the bar became. */
export function rails() {
  return make('rails', (k) => {
    const g = BAR.h / 2 + 0.7, y = 0.62, m: Mat = { ...M.bone, lit: 'bone', mid: 'bone', dark: 'bone', top: 'bone' }
    const track = (P: (t: number) => V2, n: number, t0: number, step: number) => {
      const N = (t: number): V2 => { const a = P(t - 0.002), b = P(t + 0.002), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
      for (let i = 0; i < n; i++) {
        const a = i / n, b = (i + 1) / n, p = P(a), q = P(b), u = N(a), v = N(b), t = t0 + a * 0.016
        k.when({ t0: t, t1: t + 0.003 }, () => {
          for (const s of [-1, 1]) for (const [w, tone, dy] of [[1.5, 'ink', 0.02], [1, 'bone', 0.05]] as [number, Tone, number][]) k.face([[p[0] + u[0] * (s * g - w), y + dy, p[1] + u[1] * (s * g - w)], [p[0] + u[0] * (s * g + w), y + dy, p[1] + u[1] * (s * g + w)], [q[0] + v[0] * (s * g + w), y + dy, q[1] + v[1] * (s * g + w)], [q[0] + v[0] * (s * g - w), y + dy, q[1] + v[1] * (s * g - w)]], m, tone)
          const bed = g + 3.4; k.face([[p[0] - u[0] * bed, y - 0.14, p[1] - u[1] * bed], [p[0] + u[0] * bed, y - 0.14, p[1] + u[1] * bed], [q[0] + v[0] * bed, y - 0.14, q[1] + v[1] * bed], [q[0] - v[0] * bed, y - 0.14, q[1] - v[1] * bed]], m, 'ink')
          for (let j = 0; j < step; j++) { const c = a + ((b - a) * (j + 0.5)) / step, o = P(c), e = N(c), d: V2 = [e[1], -e[0]]; k.face([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([f, l]) => [o[0] + e[0] * f * (g + 2) + d[0] * l * 0.55, y - 0.08, o[1] + e[1] * f * (g + 2) + d[1] * l * 0.55] as V3), m, 'g3') }
        })
      }
    }
    const x0 = 1438 + BAR.w, x1 = 2600
    track((t) => [x0 + (x1 - x0) * t, Z], 20, C.fall[1], 5)
    for (const [s, off, from, to] of [[-1, 74, 1300, 1560], [1, 92, 1320, 1640], [-1, 150, 1330, 1760]] as const) track((t) => { const u = t * t * (3 - 2 * t); return [from + (to - from) * t, Z + s * off * (1 - u)] }, 22, C.fall[1] - 0.004, 2)
  })
}
/** Hills behind it all, seen when the red day is back. */
export function hills() {
  return make('hills', (k) => {
    const r = rng(12)
    for (const [X, H, t] of [[2500, 120, 'g1'], [3100, 230, 'g2']] as [number, number, Tone][]) { let y = H * 0.5, p: V3 | null = null; for (let i = 0; i <= 44; i++) { const z = -1700 + i * 80; y = Math.max(H * 0.35, Math.min(H, y + r.r(-0.3, 0.3) * H)); const q: V3 = [X, y, z]; if (p) { k.face([[X, -2, p[2]], [X, -2, q[2]], q, p], M.ink, t); k.line(p, q, 0.9, 'ink') } p = q } }
  })
}
export type Group = THREE.Group
