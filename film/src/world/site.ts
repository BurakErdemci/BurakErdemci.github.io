import { Kit, M, env, type Anim, type Chunk, type Mat, type Tone, type V3 } from '../core/kit'
import { dress } from '../core/materials'
import { rng, smooth, span } from '../core/rand'
import { apartment } from './arch'
import { text, textWidth } from '../core/text'

/** Site frame: x right, y up, z toward the visitor. The tram line comes in along +z, left of the level. */
export const SITE = { x: 1190, z: -247 }
export const toWorld = (x: number, y: number, z: number): V3 => [SITE.x - z, y, SITE.z + x]
export const SCREEN = { x: -17, y: 38, w: 64, h: 36 }
/** One loose block carries him from the tram to the key: it is up before he leaves the roof and gives way behind him. */
export const CATCH = { x: -51, y: 19.5, z: 98, up: 0.655, land: 0.7138, left: 0.7275 } as const
/** Tops of the course, in running order. The first is the key; the rest stand below the reading page. */
export const STEPS = [
  { x: -40, y: 10.6, w: 15, z: 26 }, { x: -25.5, y: 8.6, w: 9, z: 26 }, { x: -13, y: 12, w: 9, z: 26 }, { x: 0.5, y: 15.6, w: 10, z: 26 },
] as const

export const KEY_T = 0.772
/** Clock of the original key, also used by the existing sound cues. */
export const at = (c: number) => KEY_T + .002 + c * .0143

const place = (k: Kit) => k.at(SITE.x, 0, SITE.z, -Math.PI / 2)
const white: Mat = { ...M.bone, lit: 'bone', mid: 'g3', dark: 'g2', w: 0.18 }, coal: Mat = { ...M.night, edge: 'g3', w: 0.12 }

/** Prototype block: the plain gridded cube every level is first built from. */
export function gblock(k: Kit, x: number, y0: number, z: number, w: number, h: number, d: number, mt: Mat, line: Tone, step = 3) {
  k.block(x, y0, z, w, h, d, mt, { w: 0.2 })
  const X0 = x - w / 2, X1 = x + w / 2, Z0 = z - d / 2, Z1 = z + d / 2, Y1 = y0 + h
  for (let q = step; q < w - 0.4; q += step) { k.line([X0 + q, y0, Z1 + 0.02], [X0 + q, Y1, Z1 + 0.02], 0.07, line); k.line([X0 + q, Y1 + 0.02, Z0], [X0 + q, Y1 + 0.02, Z1], 0.07, line) }
  for (let q = step; q < h - 0.4; q += step) { k.line([X0, Y1 - q, Z1 + 0.02], [X1, Y1 - q, Z1 + 0.02], 0.07, line); k.line([X0 - 0.02, Y1 - q, Z0], [X0 - 0.02, Y1 - q, Z1], 0.07, line); k.line([X1 + 0.02, Y1 - q, Z0], [X1 + 0.02, Y1 - q, Z1], 0.07, line) }
  for (let q = step; q < d - 0.4; q += step) k.line([X0, Y1 + 0.02, Z0 + q], [X1, Y1 + 0.02, Z0 + q], 0.07, line)
}
export function site() {
  const k = new Kit(), r = rng(808)
  place(k)
  k.when({ t0: 0.6, t1: 0.63, grow: [1, 0, 1], pivot: toWorld(0, 0, 40) }, () => k.face([[-150, 0.3, 130], [250, 0.3, 130], [250, 0.3, -46], [-150, 0.3, -46]], M.ink, 'g1'))
  // The key sends a ring out over the site. A grid remains behind it.
  const kx = STEPS[0].x, kz = STEPS[0].z, cell = env.lite ? 20 : 10
  for (let x = -150; x <= 120; x += 10) for (let z = -46; z < 130; z += cell) { const d = Math.hypot(x - kx, z + cell / 2 - kz), t = at(1.42) + d * 0.00009; k.when({ t0: t, t1: t + 0.004, grow: [1, 1, 1], pivot: toWorld(x, 0.36, z) }, () => k.line([x, 0.36, z], [x, 0.36, Math.min(130, z + cell)], x % 50 ? 0.1 : 0.22, x % 50 ? 'g2' : 'g3')) }
  for (let z = -40; z <= 130; z += 10) for (let x = -150; x < 120; x += cell) { const d = Math.hypot(x + cell / 2 - kx, z - kz), t = at(1.42) + d * 0.00009; k.when({ t0: t, t1: t + 0.004, grow: [1, 1, 1], pivot: toWorld(x, 0.36, z) }, () => k.line([x, 0.36, z], [x + cell, 0.36, z], z % 50 ? 0.1 : 0.22, z % 50 ? 'g2' : 'g3')) }
  // Trestle waiting for the wall.
  const { x: sx, y: sy, w, h } = SCREEN, L = sx - w / 2, R = sx + w / 2, B = sy - h / 2, T = sy + h / 2
  k.when({ t0: 0.615, t1: 0.645, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const X = [L + 5, L + 23, R - 23, R - 5]
    for (const x of X) for (const z of [-3, -10]) k.beam([x, 0, z], [x, z < -5 ? T - 4 : B - 1.4, z], 1, M.steel, { edges: true })
    for (const x of X) for (let y = 0; y < T - 14; y += 9) { k.beam([x, Math.min(y, B - 2), -3], [x, y + 9, -10], 0.4, M.ink) }
    for (const y of [7, B - 1.9]) k.beam([L, y, -3], [R, y, -3], 1.1, M.steel, { edges: true })
    for (const [a, b] of [[X[0], X[1]], [X[2], X[3]]]) { k.beam([a, 0, -3], [b, B - 2, -3], 0.6, M.ink); k.beam([b, 0, -3], [a, B - 2, -3], 0.6, M.ink) }
  })
  // Site clutter, kept to the edges.
  k.when({ t0: 0.61, t1: 0.64, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    for (let i = 0; i < 9; i++) { const X = -112 + (i % 5) * 2.7 + (i > 4 ? 1.35 : 0), Y = i > 4 ? 3.9 : 1.6; k.at(X, Y, 18).local(() => k.extrude(Array.from({ length: 14 }, (_, q) => [Math.cos((q / 14) * 6.2832) * 1.3, Math.sin((q / 14) * 6.2832) * 1.3] as [number, number]), [Array.from({ length: 12 }, (_, q) => [Math.cos((q / 12) * 6.2832) * 0.95, Math.sin((q / 12) * 6.2832) * 0.95] as [number, number])], 14, M.concrete, { edges: true })) }
    k.box(-56.4, 23, 160, 6.8, 1.7, 0.8, M.red, { w: 0.14 })
  })
  for (let i = 0; i < 34; i++) { const x = (i - 16.5) * 17 + r.r(-5, 5), hh = r.r(10, 27); k.when({ t0: 0.56 + r.r(0, 0.03), t1: 0.61, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => apartment(k, x, 0, -64 - r.r(0, 40), r.r(12, 22), 14, hh, r, { detail: 0.6, sides: [0], mt: r.pick([M.night, M.slab, M.tower]) })) }
  k.pop()
  return dress(k.build('site'), {})
}

export function completed() {
  const k = new Kit()
  place(k)
  // The quiet, finished course stands under the reading page.
  STEPS.forEach((s, i) => {
    if (!i) return
    const hh = i === 1 ? 5 : 6, t = i < 3 ? at(3.02 + i * 0.12) : at(4.75)
    k.when({ t0: t, t1: t + 0.009, grow: [0, 1, 0], pivot: [0, s.y - hh, 0] }, () => gblock(k, s.x, s.y - hh, s.z, s.w, hh, 12, white, 'g3'))
  })
  const s3 = STEPS[3]
  // Teeth between the steps, prizes above them, a flag at the end: the parts that make it a game.
  for (const [x0, d] of [[-19.3, 0], [-6.4, 0.003]]) for (let i = 0; i < 3; i++) k.when({ t0: at(5.35) + d + i * 0.0016, t1: at(5.35) + d + i * 0.0016 + 0.006, grow: [0, 1, 0], pivot: [0, 0.3, 0] }, () => {
    const x = x0 + (i - 1) * 1.7 - 0.75
    k.face([[x, 0.3, 27], [x + 1.5, 0.3, 27], [x + 0.75, 3.2, 26.2]], M.bone, 'bone'); k.face([[x + 1.5, 0.3, 27], [x + 1.5, 0.3, 25.4], [x + 0.75, 3.2, 26.2]], M.bone, 'g2'); k.poly([[x, 0.3, 27], [x + 0.75, 3.2, 26.2], [x + 1.5, 0.3, 27]], 0.12)
  })
  k.when({ t0: at(5.7), t1: at(5.7) + 0.009, grow: [0, 1, 0], pivot: [0, s3.y, 0] }, () => { const X = s3.x + 3.6; k.beam([X, s3.y, 23], [X, s3.y + 6.9, 23], 0.4, M.bone, { edges: true }) })
  k.when({ t0: at(6), t1: at(6) + 0.008, grow: [0, 0, 1], pivot: toWorld(s3.x + 3.8, 0, 23) }, () => { const X = s3.x + 3.8, y = s3.y + 6.6; k.face([[X, y - 4.4, 23], [X + 7, y - 2.2, 23], [X, y, 23]], M.red, 'red'); k.poly([[X, y, 23.05], [X + 7, y - 2.2, 23.05], [X, y - 4.4, 23.05]], 0.18, 'ink', true) })
  k.pop()
  return dress(k.build('completed'), {})
}

/* ---- Things the cranes carry. Built at rest; the film moves the group. ---- */
export interface Load { chunk: Chunk; rest: V3; top: number; crane: number; p0: number; p1: number; lift: number; from: number; hang?: number }
const loadOf = (name: string, fn: (k: Kit) => void) => { const k = new Kit(); place(k); fn(k); k.pop(); return dress(k.build(name), {}) }

function wall() {
  const { x: sx, y: sy, w, h } = SCREEN, L = sx - w / 2, R = sx + w / 2, B = sy - h / 2, T = sy + h / 2, f = 1.3
  return loadOf('wall', (k) => {
    const nx = 8, ny = 4, pw = w / nx, ph = h / ny
    k.box(L, B, -1.6, w, h, 1.5, coal, { w: 0.14 })
    for (let i = 1; i < nx; i++) k.line([L + i * pw, B, -0.08], [L + i * pw, T, -0.08], 0.12, 'g2')
    for (let j = 1; j < ny; j++) k.line([L, B + j * ph, -0.08], [R, B + j * ph, -0.08], 0.12, 'g2')
    k.box(L - f, T, -2.2, w + 2 * f, f, 3, white); k.box(L - f, B - f, -2.2, w + 2 * f, f, 3, white); k.box(L - f, B, -2.2, f, h, 3, white); k.box(R, B, -2.2, f, h, 3, white)
  })
}
const CAP = (9.6 * (SCREEN.w - 0.6)) / textWidth('GAMACHINE', 'anton', 9.6, 0.054)
export function loads(): Load[] {
  const { x, y, h } = SCREEN, top = y + h / 2 + 1.3
  const L = x - SCREEN.w / 2 + 0.3, adv = (s: string) => textWidth(s, 'anton', CAP, 0.054) + 0.054 * CAP, split = L + adv('GAMA'), mid = [(L + split) / 2, (split + x + SCREEN.w / 2) / 2]
  const title = (s: string) => loadOf('title' + s, (k) => k.lettering(() => text(k, s, 'anton', CAP, s === 'GAMA' ? L : split, top, { ...M.bone, lit: 'g3', mid: 'g2' }, { depth: 2.2, z: -1.6, front: 'bone', edges: true, w: 0.2, track: 0.054 })))
  const out: Load[] = [
    { chunk: wall(), rest: [x, 0, -0.7], top, crane: 0, p0: 0.646, p1: 0.697, lift: -46, from: 0, hang: -23 },
    // The two halves of the sign meet as the robots land.
    { chunk: title('GAMA'), rest: [mid[0], 0, -0.5], top: top + CAP, crane: 0, p0: .792, p1: .809, lift: 6, from: -34 },
    { chunk: title('CHINE'), rest: [mid[1], 0, -0.5], top: top + CAP, crane: 1, p0: .794, p1: .811, lift: 6, from: 38 },
  ]
  return out
}
/** Offset of a load from its rest place, and whether it still hangs. */
export function carry(l: Load, p: number): V3 | null {
  if (p < l.p0) return null
  const t = span(p, l.p0, l.p1)
  if (l.lift < 0) return [0, l.lift * (1 - smooth(t)), 0]
  const s = smooth(span(t, 0, 0.62)), d = smooth(span(t, 0.5, 1))
  return [l.from * (1 - s), l.lift * (1 - d), -10 * (1 - s)]
}
export function catcher() {
  const c = CATCH
  return loadOf('catch', (k) => gblock(k, c.x, c.y - 4.5, c.z, 13, 4.5, 13, white, 'g3'))
}
/** Height offset: rises from below well ahead of him, gives a little under his landing, drops once he is gone. */
export function catchY(p: number) {
  const c = CATCH, up = 1 - (1 - span(p, c.up, c.up + 0.022)) ** 3, gone = Math.max(0, (p - c.left) / 0.012)
  return -28 * (1 - up) - (p >= c.land ? 0.9 * Math.exp(-(p - c.land) / 0.003) : 0) - Math.min(c.y - 5, 26 * gone * gone)
}

export const CRANES = [{ x: -84, z: -6, h: 88, jib: 74 }, { x: 60, z: -6, h: 94, jib: 72 }] as const
export function craneMasts() {
  const k = new Kit()
  place(k)
  CRANES.forEach((c, i) => k.when({ t0: 0.565 + i * 0.01, t1: 0.61 + i * 0.01, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const s = 1.7
    for (const [a, b] of [[-s, -s], [s, -s], [s, s], [-s, s]]) k.beam([c.x + a, 0, c.z + b], [c.x + a, c.h, c.z + b], 0.5, M.ink)
    for (let y = 0, j = 0; y < c.h - 3; y += 4.2, j++) { const f = j % 2 ? 1 : -1; k.beam([c.x - s * f, y, c.z + s], [c.x + s * f, y + 4.2, c.z + s], 0.3, M.ink); k.beam([c.x + s, y, c.z + s * f], [c.x + s, y + 4.2, c.z - s * f], 0.3, M.ink); k.beam([c.x - s, y, c.z + s], [c.x + s, y, c.z + s], 0.26, M.ink) }
    k.block(c.x, 0, c.z, 9, 2.2, 9, M.concrete)
  }))
  k.pop()
  return dress(k.build('masts'), {})
}
/** Slewing part, built around its own axis so the film can turn it. */
export function craneTop(i: number) {
  const c = CRANES[i], k = new Kit(), t = 0.6 + i * 0.01
  k.when({ t0: t, t1: t + 0.022, grow: [1, 1, 1], pivot: [0, 0, 0] }, () => {
    const n = Math.floor(c.jib / 4), y = 2.6
    for (const z of [-1.1, 1.1]) k.beam([-22, y, z], [c.jib, y, z], 0.36, M.ink)
    k.beam([0, y + 2.6, 0], [c.jib - 3, y + 2.2, 0], 0.34, M.ink); k.beam([c.jib - 3, y + 2.2, 0], [c.jib, y, 0], 0.3, M.ink)
    for (let j = 0; j < n; j++) { const a = j * 4, b = a + 2, e = Math.min(a + 4, c.jib); for (const z of [-1.1, 1.1]) { k.beam([a, y, z], [b, y + 2.4, 0], 0.18, M.ink); k.beam([b, y + 2.4, 0], [e, y, z], 0.18, M.ink) } k.beam([a, y, -1.1], [a, y, 1.1], 0.16, M.ink) }
    k.beam([0, 0, 0], [0, y + 13, 0], 0.8, M.ink); k.beam([0, y + 13, 0], [c.jib * 0.62, y + 2.4, 0], 0.16, M.ink); k.beam([0, y + 13, 0], [-20, y, 0], 0.16, M.ink)
    for (let j = 0; j < 3; j++) k.block(-20 + j * 2.6, y - 4.4, 0, 2.2, 5.2, 3, M.concrete, { w: 0.12 })
    k.block(3.4, y - 3.6, 1.9, 3, 3.4, 2.4, M.bone, { w: 0.12 }); k.face([[2.2, y - 2.4, 3.13], [4.6, y - 2.4, 3.13], [4.6, y - 0.8, 3.13], [2.2, y - 0.8, 3.13]], M.ink, 'ink')
  })
  return dress(k.build('jib' + i), {})
}
/** Rope of unit length hanging from the origin; the film stretches it. */
export function rope() {
  const k = new Kit()
  k.beam([-0.12, 0, 0], [-0.12, -1, 0], 0.16, M.ink); k.line([0, 0, 0], [0, -1, 0], 0.3, 'ink')
  return dress(k.build('rope'), {})
}
export function hook() {
  const k = new Kit()
  k.block(0, 0, 0, 1.6, 1.8, 1, M.red, { w: 0.12 }); k.beam([0, 0, 0], [0, -1.2, 0], 0.3, M.ink)
  return dress(k.build('hook'), {})
}
/** The ring of the key, lying on the ground. Unit radius. */
export function pulse() {
  const k = new Kit(), n = 56
  const flat: Mat = { ...M.red, top: 'red' }
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.28319, b = ((i + 1) / n) * 6.28319, q = (t: number, r: number): V3 => [Math.cos(t) * r, 0, Math.sin(t) * r]; k.face([q(a, 0.955), q(b, 0.955), q(b, 1), q(a, 1)], flat, 'red'); k.face([q(a, 1), q(b, 1), q(b, 0.955), q(a, 0.955)], flat, 'red') }
  return dress(k.build('pulse'), {})
}

/** The first platform is a keycap; pressed, it wakes the wall. Built around its rest position. */
export function keycap() {
  const k = new Kit(), s = STEPS[0]
  place(k)
  k.when({ t0: 0.64, t1: 0.665, grow: [0, 1, 0], pivot: [0, 0, 0] } as Anim, () => {
    const a = s.w / 2, b = 6.6, i = 1.7, y0 = s.y - 5, y1 = s.y, z = s.z
    const lo: V3[] = [[s.x - a, y0, z + b], [s.x + a, y0, z + b], [s.x + a, y0, z - b], [s.x - a, y0, z - b]], hi: V3[] = [[s.x - a + i, y1, z + b - i], [s.x + a - i, y1, z + b - i], [s.x + a - i, y1, z - b + i], [s.x - a + i, y1, z - b + i]]
    k.face(hi, M.bone, 'bone')
    for (let q = 0; q < 4; q++) k.face([lo[q], lo[(q + 1) % 4], hi[(q + 1) % 4], hi[q]], M.bone, (['g3', 'g2', 'g1', 'g2'] as Tone[])[q])
    k.poly(lo, 0.24, 'ink', true); k.poly(hi, 0.24, 'ink', true); for (let q = 0; q < 4; q++) k.line(lo[q], hi[q], 0.24, 'ink')
    // The same down arrow the finger pressed.
    const F = (u: number, v: number): V3 => [s.x + u, y0 + 2.5 + v, z + b - 0.04 - ((2.5 + v) / 5) * i + 0.06]
    k.face([F(-0.42, 1.5), F(-0.42, 0), F(0.42, 0), F(0.42, 1.5)], M.red, 'red'); k.face([F(-1.5, 0.1), F(0, -1.6), F(1.5, 0.1)], M.red, 'red')
  })
  k.pop()
  return dress(k.build('key3d'), {})
}
export function keyBase() {
  const k = new Kit(), s = STEPS[0]
  place(k)
  k.when({ t0: 0.635, t1: 0.66, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => { k.block(s.x, 0, s.z, s.w + 4, 3.4, 17, { ...M.night, edge: 'g3' }, { w: 0.18 }); k.block(s.x, 3.4, s.z, 5, 2.6, 5, M.red) })
  k.pop()
  return dress(k.build('keybase'), {})
}
