import { words } from '../../words'
import { onlyOnCard } from '../../core/upload'
import { pause, playPreview, posterOnError } from '../../core/preview'
import * as THREE from 'three'
import { Kit, M, SUN, type Anim, type Chunk, type Mat, type Tone, type V2, type V3 } from '../../core/kit'
import { LAW } from '../../core/law'
import { U, dress } from '../../core/materials'
import { clamp, mix, rng, smooth, span } from '../../core/rand'
import { addFont, glyph, text, textWidth } from '../../core/text'
import { SITE, toWorld } from '../../world/site'
import { PARKED } from '../clips/score'
import letters from './letters.json'
import { leftPage, rightPage } from './ink'
import { BOOK, IMPACT, KART, RAMP, ROAD, T, coverTurn, hingeY, hisKart, onGround, spring } from './score'

addFont('cut', letters)
const place = (k: Kit) => k.at(SITE.x, 0, SITE.z, -Math.PI / 2)
const make = (name: string, fn: (k: Kit) => void, o: Parameters<typeof dress>[1] = {}) => { const k = new Kit(); place(k); fn(k); k.pop(); return dress(k.build(name), o) }
/** Coloured paper: a white core on every cut edge, ink where the pen went round it. */
/** 1 in the cursor's pass. There alpha is reserved for lettering, so everything else writes none. */
const ghost = { value: 0 }
const paper = (front: Tone, w = 0.22, core: Tone = 'bone'): Mat => ({ top: core, lit: front, mid: core, dark: 'g3', under: 'g3', edge: 'ink', w })
const { hinge: HX, w: W, z0: Z0, z1: Z1, top: TOP } = BOOK, ZC = (Z0 + Z1) / 2, D = Z1 - Z0
const circle = (r: number, n = 22, x = 0, y = 0, ry = r): V2[] => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 6.28319) * r, y + Math.sin((i / n) * 6.28319) * ry])
const flower = (n: number, a: number, b: number): V2[] => Array.from({ length: n * 4 }, (_, i) => { const t = (i / (n * 4)) * 6.28319, r = b + (a - b) * Math.abs(Math.sin((i / 4) * Math.PI)) ** 0.7; return [Math.cos(t) * r, Math.sin(t) * r] })
const cloud = (s: number): V2[] => {
  const b = [[-1.5, 0, 0.8], [-0.5, 0.55, 1], [0.7, 0.35, 0.95], [1.6, -0.05, 0.7]], top: V2[] = []
  for (let i = 0; i <= 26; i++) { const x = 2.25 - (4.5 * i) / 26; let y = -0.5; for (const [cx, cy, r] of b) { const d = r * r - (x - cx) ** 2; if (d > 0) y = Math.max(y, cy + Math.sqrt(d)) } top.push([x * s, y * s]) }
  return [[-2.25 * s, -0.62 * s], [2.25 * s, -0.62 * s], ...top]
}

/* ---------------------------------------------------------------- the book */
function road2() {
  const k = new Kit(), r = rng(52), { z, w, y, x0, x1 } = ROAD
  place(k)
  k.when({ t0: 0.9, t1: 0.901 }, () => {
    k.face([[x0, y, z + w / 2], [x1, y, z + w / 2], [x1, y, z - w / 2], [x0, y, z - w / 2]], M.paper, 'bone')
    for (const s of [-1, 1]) { k.box(x0, 0, z + s * (w / 2 + 0.4) - 0.4, x1 - x0, 1.1, 0.8, M.concrete, { w: 0.12 }); k.line([x0, y + 0.05, z + s * (w / 2 - 1.2)], [x1, y + 0.05, z + s * (w / 2 - 1.2)], 0.1, 'g3') }
    for (let x = x0 + 6; x < FLOW.x0; x += 13) k.face([[x, y + 0.04, z + 0.18], [x + 6, y + 0.04, z + 0.18], [x + 6, y + 0.04, z - 0.18], [x, y + 0.04, z - 0.18]], M.ink, 'ink')
    // The country the road runs through. Seen only from behind the kart, against the sun, so the
    // sides that face us are given their own light instead of falling into black.
    k.face([[100, 0.18, 210], [900, 0.18, 210], [900, 0.18, -150], [100, 0.18, -150]], M.slab, 'g1')
    for (let x = 200; x < 860; x += 16) for (const [a, b] of [[z + w / 2 + 2, 200], [-140, z - w / 2 - 2]]) k.line([x, 0.24, a], [x, 0.24, b], 0.09, 'g2')
    for (const q of [-120, -86, -58, -34, -12, 10, 58, 80, 104, 132, 166]) k.line([192, 0.24, q], [860, 0.24, q], 0.09, 'g2')
    // Viaduct of the fast line, over the roofs.
    k.box(262, 17.6, -36, 598, 2.2, 9, { ...M.slab, lit: 'g3', mid: 'g2', top: 'g3' }, { w: 0.18 }); for (let x = 278; x < 860; x += 32) k.box(x, 0.2, -33.5, 3.4, 17.4, 4, { ...M.slab, dark: 'g2' }, { w: 0.14 })
    const shed: Mat = { top: 'g3', lit: 'g2', mid: 'g2', dark: 'g1', under: 'ink', edge: 'ink', w: 0.18 }
    for (const s of [-1, 1]) for (let x = 232; x < 800; x += r.r(24, 44)) {
      const b = r.r(11, 20), h = r.r(7, 21), d = r.r(12, 22), zz = z + s * (w / 2 + r.r(11, 26)) + (s < 0 ? -d : 0), y0 = 0.2
      // Kept clear for the last frame, which is held from here.
      if (s > 0 && x > 545 && x < 628) continue
      k.box(x, y0, zz, b, h, d, shed)
      // The gable toward us and its windows.
      k.face([[x - 0.05, y0, zz], [x - 0.05, y0, zz + d], [x - 0.05, y0 + h, zz + d], [x - 0.05, y0 + h, zz]], M.ink, 'g2')
      k.line([x - 0.1, y0 + h, zz], [x - 0.1, y0 + h, zz + d], 0.2, 'bone')
      const n = Math.floor(d / 4), m = Math.floor((h - 1.5) / 4)
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = zz + (i + 0.5) * (d / n) - 0.9, y = y0 + 1.8 + j * 4; k.face([[x - 0.12, y, a], [x - 0.12, y, a + 1.8], [x - 0.12, y + 2.1, a + 1.8], [x - 0.12, y + 2.1, a]], M.ink, r.chance(0.13) ? 'bone' : 'ink') }
      if (r.chance(0.35)) k.box(x + 3, y0 + h, zz + d / 2 - 1, 2, 3, 2, shed)
    }
    for (let x = 200; x < 840; x += 9.5) for (const s of [-1, 1]) { const q = z + s * (w / 2 + 2.4); k.box(x - 0.2, 0.2, q - 0.2, 0.4, 1.9, 0.4, { ...M.bone, dark: 'bone' }, { edges: false }) }
    // The road begins at the building site: closed off, as roads there are.
    k.box(x0 - 1, 0, z - w / 2 - 0.8, 1, 1.1, w + 1.6, M.concrete, { w: 0.14 })
    for (const q of [-6.4, 0.6]) { const zz = z + q; k.box(x0 + 1.6, 3.2, zz, 0.7, 1.9, 6, M.bone, { w: 0.16 }); for (let i = 0; i < 3; i++) k.face([[x0 + 1.56, 3.24, zz + i * 2 + 1.1], [x0 + 1.56, 3.24, zz + i * 2 + 0.2], [x0 + 1.56, 5.06, zz + i * 2 + 0.9], [x0 + 1.56, 5.06, zz + i * 2 + 1.8]], M.ink, 'red'); for (const e of [0.6, 5]) k.box(x0 + 1.7, 0.4, zz + e, 0.5, 2.8, 0.5, M.ink) }
    // Lamps, poplars and the people who came out to see the karts.
    for (let x = 250; x < 690; x += 34) { const s = -1, q = z + s * (w / 2 + 3.6); k.beam([x, 0.2, q], [x, 15, q], 0.4, { ...M.slab, dark: 'g3' }); k.beam([x, 15, q], [x, 16, q - s * 5], 0.34, { ...M.slab, dark: 'g3' }); k.box(x - 0.7, 15.6, q - s * 7, 1.4, 0.5, 2.6, { ...M.bone, dark: 'bone' }) }
    for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, x = 240 + i * 12.5 + r.r(-3, 3), q = z + s * (w / 2 + r.r(8, 12)), h = r.r(10, 17); k.at(x, 0.2, q, Math.PI / 2 + Math.PI).local(() => k.extrude([[-0.2, 0], [0.2, 0], [0.25, 1.4], [0.95, 2.6], [1.05, h * 0.5], [0.6, h * 0.82], [0, h], [-0.6, h * 0.8], [-1.05, h * 0.5], [-0.95, 2.6], [-0.25, 1.4]], [], 0.6, M.ink, { front: 'ink', back: true, edges: true, w: 0.12 })) }
    // Poles keep time along the empty road.
    let prev: V3[] | null = null
    for (let x = 216; x < 700; x += 38) { const q: V3[] = []; const zz = z - w / 2 - 5; k.beam([x, 0, zz], [x, 17, zz], 0.42, M.ink); for (const [dy, l] of [[-0.8, 2.6], [-2.4, 2]]) { k.beam([x, 17 + dy, zz - l], [x, 17 + dy, zz + l], 0.24, M.ink); q.push([x, 17.3 + dy, zz - l], [x, 17.3 + dy, zz + l]) } if (prev) q.forEach((b, j) => k.cable(prev![j], b, 1.7, 7, 0.07, 'ink')); prev = q }
  })
  k.pop()
  return dress(k.build('road2'))
}
/** The people at the kerb, in two halves that jump by turns. */
function fan(half: 0 | 1) {
  return make('fans' + half, (k) => {
    const r = rng(90 + half), { z, w } = ROAD
    const who = (x: number, q: number, s: number, up: number) => k.at(x, 0.2, q, -Math.PI / 2).local(() => {
      const L: V2[] = up & 1 ? [[-1, 4.2], [-1.7, 6.6], [-1.25, 6.8], [-0.62, 4.9]] : [[-1.05, 2.5], [-0.72, 2.5], [-0.7, 4.4]], R: V2[] = up & 2 ? [[0.62, 4.9], [1.25, 6.8], [1.7, 6.6], [1, 4.2]] : [[0.7, 4.4], [0.72, 2.5], [1.05, 2.5]]
      const body: V2[] = [[-0.62, 0], [-0.16, 0], [0, 2.2], [0.16, 0], [0.62, 0], [0.66, 3.4], ...[...R].reverse(), [0.24, 5], [0.55, 5.5], [0.4, 6.2], [-0.4, 6.2], [-0.55, 5.5], [-0.24, 5], ...[...L].reverse(), [-0.66, 3.4]]
      k.extrude(body.map(([a, b]) => [a * s, b * s] as V2), [], 0.3, { ...M.ink, edge: 'bone' }, { front: r.chance(0.16) ? 'red' : r.chance(0.5) ? 'g2' : 'ink', back: true, edges: true, w: 0.12 })
    })
    for (const [cx, n] of [[300, 4], [372, 5], [440, 6], [505, 5], [585, 7], [636, 9], [668, 8], [705, 7]]) for (const s of [-1, 1]) if (s < 0 || cx < 320 || cx > 620) for (let i = half; i < n; i += 2) who(cx + r.r(-9, 9) + s * 6, z + s * (w / 2 + 3.4 + r.r(0, 3.2)), r.r(0.85, 1.12), r.i(0, 3))
  })
}
/** Paint and wear of the road past the ramp. It runs under him while the film is held: he is still driving. */
export const FLOW = { x0: 228, loop: 130, speed: 26 }
function wear() {
  return make('wear', (k) => {
    const r = rng(53), { z, y } = ROAD, Y = y + 0.1
    const scratches = Array.from({ length: 70 }, () => [r.r(0, FLOW.loop), r.r(-9.5, 9.5), r.r(2, 11), r()] as const)
    for (let x = FLOW.x0; x < 850; x += 13) k.face([[x, Y, z + 0.18], [x + 6, Y, z + 0.18], [x + 6, Y, z - 0.18], [x, Y, z - 0.18]], M.ink, 'ink')
    for (let o = FLOW.x0; o < 720; o += FLOW.loop) for (const [x, q, l, c] of scratches) k.line([o + x, Y, z + q], [o + x + l, Y, z + q], 0.05, c < 0.5 ? 'g3' : 'ink')
  })
}
/** The fast train to Ankara keeps him company on its viaduct. */
function train() {
  return make('yht', (k) => {
    const z = -34, y = 20
    for (let c = 0; c < 6; c++) {
      const x = 200 + c * 27, L = 26, nose = c === 5 ? 7 : 0, tail = c === 0 ? 7 : 0
      const side: V2[] = [[tail, 0], [L - nose * 0.2, 0], [L, 1.6], [L - nose, 5.6], [tail ? tail : 0, 5.6], [0, 1.6]]
      k.at(x, y, z).local(() => k.extrude(side, [], 5, { ...M.bone, lit: 'bone', mid: 'g3', dark: 'g3' }, { front: 'bone', edges: true, w: 0.18 }))
      k.face([[x + 1 + tail, y + 3, z + 5.05], [x + L - 1 - nose, y + 3, z + 5.05], [x + L - 1 - nose, y + 4.7, z + 5.05], [x + 1 + tail, y + 4.7, z + 5.05]], M.ink, 'ink')
      k.face([[x + tail * 0.4, y + 1.3, z + 5.05], [x + L - 0.6, y + 1.3, z + 5.05], [x + L - 0.6, y + 2.1, z + 5.05], [x + tail * 0.4, y + 2.1, z + 5.05]], M.red, 'red')
    }
  })
}
function book() {
  return make('book', (k) => {
    const red: Mat = { ...M.red, lit: 'red', mid: 'red', dark: 'ink', edge: 'ink', w: 0.2 }, block: Mat = { ...M.bone, lit: 'bone', mid: 'g3', dark: 'g2', w: 0.16 }
    k.when({ t0: 0.9, t1: 0.901 }, () => {
      k.box(HX - 1.4, 0.3, Z0 - 1.2, W + 2.8, 0.9, D + 2.4, red)
      k.box(HX, 1.2, Z0, W, TOP - 1.2, D, block, { top: 'bone' })
      // Leaves: the edge of a thick book is all lines.
      for (let y = 1.7; y < TOP - 0.2; y += 0.42) { k.line([HX, y, Z1 + 0.03], [HX + W, y, Z1 + 0.03], 0.05, 'g3'); k.line([HX + W + 0.03, y, Z0], [HX + W + 0.03, y, Z1], 0.05, 'ink') }
    })
  })
}
/** Everything that turns is built from its own hinge: x to the right of it, y=0 at the hinge. */
const hinged = (name: string, fn: (k: Kit) => void, o: Parameters<typeof dress>[1] = {}) => { const k = new Kit(); k.at(0, 0, 0, -Math.PI / 2); fn(k); k.pop(); return dress(k.build(name), o) }
function cover() {
  return hinged('cover', (k) => {
    const z0 = Z0 - 1.2, d = D + 2.4, w = W + 1.4, y = 0.8, face = (a: number, b: number, c: number, e: number, t: Tone) => k.face([[a, y + 0.02, e], [b, y + 0.02, e], [b, y + 0.02, c], [a, y + 0.02, c]], M.ink, t)
    k.box(0, 0, z0, w, y, d, { ...M.bone, lit: 'bone', mid: 'g3', w: 0.2 })
    k.when({ t0: T.print - 0.0005, t1: T.print + 0.003, grow: [1, 0, 1], pivot: [0, 0, 0] }, () => face(0, 6, z0, z0 + d, 'red'))
    const t = T.print, on = (a: number, b: number, fn: () => void) => k.when({ t0: t + a, t1: t + b }, fn)
    // The pen goes round the frame, then the title is printed letter by letter.
    const F = [[9.5, z0 + d - 3.5], [w - 3.5, z0 + d - 3.5], [w - 3.5, z0 + 3.5], [9.5, z0 + 3.5]] as V2[]
    for (const [off, th] of [[0, 0.34], [1.2, 0.12]]) for (let e = 0; e < 4; e++) for (let i = 0; i < 8; i++) {
      const a = F[e], b = F[(e + 1) % 4], q = (u: number): V3 => { const x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u; return [x + Math.sign(39 - x) * off, y + 0.06, z + Math.sign(ZC - z) * off] }
      on((e + i / 8) * 0.0016, (e + i / 8) * 0.0016 + 0.001, () => k.line(q(i / 8), q((i + 1) / 8), th, 'ink'))
    }
    for (const [x, z] of F) on(0.002, 0.004, () => k.face([[x - 1.3, y + 0.08, z], [x, y + 0.08, z + 1.3], [x + 1.3, y + 0.08, z], [x, y + 0.08, z - 1.3]], M.ink, 'red'))
    const row = (s: string, cap: number, z: number, t0: number) => {
      let x = 40 - textWidth(s, 'cut', cap) / 2; const tilt = [-0.045, 0.06, -0.02, 0.05, -0.05]
      ;[...s].forEach((ch, i) => on(t0 + i * 0.0011, t0 + i * 0.0011 + 0.003, () => { const g = glyph(ch, 'cut', cap); k.lettering(() => k.at(x + g.w / 2, y + 0.05, z, 0, -Math.PI / 2, tilt[i % 5]).local(() => k.at(-g.w / 2, 0, 0).local(() => g.islands.forEach((s) => k.extrude(s.outer, s.holes, 0, M.ink, { front: 'ink', z: 0.02 }))))); x += g.w }))
    }
    row('KÂĞIT', 10.4, 27.5, 0.001); row('KART', 10.4, 42, 0.005)
    on(0.0115, 0.0135, () => k.lettering(() => { const s = words.edition, cap = 3.1, w2 = textWidth(s, 'anton', cap, 0.08) + 5; k.face([[40 - w2 / 2, y + 0.05, 53.2], [40 + w2 / 2, y + 0.05, 53.2], [40 + w2 / 2, y + 0.05, 47.6], [40 - w2 / 2, y + 0.05, 47.6]], M.ink, 'red'); k.at(40, y + 0.08, 52, 0, -Math.PI / 2).local(() => text(k, s, 'anton', cap, 0, 0, M.ink, { align: 0.5, track: 0.08, front: 'bone' })) }))
  })
}

/* ---------------------------------------------------------------- second edition: colour */
/** Metres of colour round his heels. It keeps running until the far corner of the other page is covered. */
const WAVE = { reach: 150, len: 0.034 }
const wave = (p: number) => WAVE.reach * (1 - (1 - span(p, T.stomp, T.stomp + WAVE.len)) ** 1.35)
const reached = (d: number) => T.stomp + WAVE.len * (1 - (1 - Math.min(0.999, (d + 5) / WAVE.reach)) ** (1 / 1.35))
/** What stands on the page gets up because the colour has just run under its foot. */
const born = (x: number, z: number, d = 0.018, fold: 1 | -1 = 1): Anim => { const t = reached(Math.hypot(x - IMPACT.x, z - IMPACT.z)) + 0.0045; return { t0: t, t1: t + d, fold, pivot: toWorld(x, TOP, z) } }
/** When the book is out of sight for good. */
const GONE = 1.385
const LOOP = { x: 147, z: 40.5, a: 24, b: 11.6 }
const onLoop = (s: number, r = 0): V2 => [LOOP.x + Math.cos(s) * (LOOP.a + r), LOOP.z + Math.sin(s) * (LOOP.b + r)]
/** What is printed on the page itself; a ring of colour runs out from his heels. */
function print() {
  const k = new Kit(), r = rng(19), Y = TOP
  place(k)
  const flat = (pts: V2[], y: number, t: Tone) => { const idx = THREE.ShapeUtils.triangulateShape(pts.map((q) => new THREE.Vector2(q[0], -q[1])), []); for (const [a, b, c] of idx) k.face([pts[a], pts[b], pts[c]].map((q) => [q[0], y, q[1]] as V3), M.ink, t) }
  const quad = (x0: number, z0: number, x1: number, z1: number, y: number, t: Tone) => k.face([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], M.ink, t)
  quad(HX, Z0, HX + W, Z1, Y + 0.05, 'leaf2'); quad(HX - W, Z0, HX, Z1, 2.02, 'leaf2')
  for (let i = 0; i < 9; i++) { const x = HX + r.r(4, 62), z = Z0 + r.r(4, 46); flat(circle(r.r(4, 9), 14, x, z, r.r(1.4, 3)), Y + 0.08, r.chance(0.5) ? 'leaf1' : 'leaf3') }
  // Track: a loop, and a way out of the book.
  const ring = (a: number, b: number, y: number, t: Tone, n = 56) => { for (let i = 0; i < n; i++) { const s0 = (i / n) * 6.28319, s1 = ((i + 1) / n) * 6.28319, p = [onLoop(s0, a), onLoop(s0, b), onLoop(s1, b), onLoop(s1, a)]; k.face([p[3], p[2], p[1], p[0]].map((q) => [q[0], y, q[1]] as V3), M.ink, t) } }
  ring(-4.9, 4.9, Y + 0.1, 'ink'); ring(-4.6, 4.6, Y + 0.12, 'tar')
  for (let i = 0; i < 64; i++) for (const [a, b] of [[4.6, 5.8], [-5.8, -4.6]]) { const s0 = (i / 64) * 6.28319, s1 = ((i + 1) / 64) * 6.28319, p = [onLoop(s0, a), onLoop(s0, b), onLoop(s1, b), onLoop(s1, a)]; k.face([p[3], p[2], p[1], p[0]].map((q) => [q[0], Y + 0.14, q[1]] as V3), M.ink, i % 2 ? 'bone' : 'brick') }
  for (let i = 0; i < 30; i++) { const s0 = (i / 30) * 6.28319, p = [onLoop(s0, -0.2), onLoop(s0, 0.2), onLoop(s0 + 0.1, 0.2), onLoop(s0 + 0.1, -0.2)]; k.face([p[3], p[2], p[1], p[0]].map((q) => [q[0], Y + 0.15, q[1]] as V3), M.ink, 'bone') }
  quad(176, ROAD.z - 1.5, HX + W, ROAD.z + 7.5, Y + 0.13, 'tar')
  for (let x = 180; x < HX + W; x += 2.5) for (const z of [ROAD.z - 2.5, ROAD.z + 7.5]) quad(x, z, x + 2.5, z + 1, Y + 0.14, (x / 2.5) % 2 >= 1 ? 'bone' : 'brick')
  for (let i = 0; i < 2; i++) for (let j = 0; j < 9; j++) quad(180.4 + i, ROAD.z - 1.5 + j, 181.4 + i, ROAD.z - 0.5 + j, Y + 0.16, (i + j) % 2 ? 'ink' : 'bone')
  k.pop()
  const uWave = { value: new THREE.Vector4(0, 0, 0, 0) }
  const mat = new THREE.ShaderMaterial({
    uniforms: { uWave, uXray: ghost }, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 aCol; varying vec3 vCol; varying vec2 vXZ; void main() { vCol = aCol.rgb; vXZ = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec3 vCol; varying vec2 vXZ; uniform vec4 uWave; uniform float uXray;
      float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        vec2 d = vXZ - uWave.xy; float a = atan(d.y, d.x) * 7.0, i = floor(a), e = mix(h(mod(i, 44.0)), h(mod(i + 1.0, 44.0)), a - i) * 5.0, r = uWave.z - e - length(d);
        if (r < 0.0) discard;
        gl_FragColor = vec4(r < 0.9 ? vec3(0.0392) : r < 2.4 ? vec3(0.957, 0.945, 0.918) : vCol, 1.0 - uXray);
      }`,
  })
  return { c: dress(k.build('print'), { mat }), uWave }
}
function standing() {
  const k = new Kit()
  place(k)
  const card = (pts: V2[], x: number, z: number, y: number, t: Tone, d = 0.7, w = 0.24, holes: V2[][] = []) => k.at(x, TOP + y, z).local(() => k.extrude(pts, holes, d, paper(t, w), { front: t, edges: true, back: true, w }))
  const X0 = 74, X1 = 196
  // Sky: one tall flat in printed bands. It is the only blue in the film.
  k.when(born(136, 9, 0.024), () => {
    const sky = (y0: number, y1: number, t: Tone, amp: number, z: number) => { const o: V2[] = []; for (let i = 0; i <= 20; i++) { const x = X0 + ((X1 - X0) * i) / 20; o.push([x - 136, y1 + Math.sin(i * 0.8 + y1) * amp]) } card([[X0 - 136, y0], [X1 - 136, y0], ...o.reverse()], 136, z, 0, t, 0.5, 0.18) }
    sky(0, 44, 'sky0', 0.5, 8.2); sky(0, 34, 'sky1', 0.7, 8.75); sky(0, 24, 'sky2', 0.7, 9.3)
  })
  k.when(born(124, 11, 0.022), () => { const s: V2 = [124, 11]; for (let i = 0; i < 12; i++) k.at(s[0], TOP + 22, s[1], 0, 0, (i / 12) * 6.28319).local(() => k.extrude([[-0.9, 6.6], [0.9, 6.6], [1.25, 10], [-1.25, 10]], [], 0.6, paper('sun1'), { front: 'sun1', edges: true, w: 0.2 })); card(circle(5.6, 26), s[0], s[1], 22, 'sun0') })
  // Clouds hang on strings, as they do in the book.
  for (const [x, y, q] of [[104, 35, 2.7], [90, 28, 2], [80, 38, 1.8]]) k.when(born(x, 10.5, 0.022), () => { k.line([x, TOP + y + 1.2 * q, 10.6], [x, TOP + 60, 10.6], 0.12, 'ink'); card(cloud(q), x, 10.6, y, 'bone', 0.6) })
  // Mountains, then three folds of hills, each nearer and brighter.
  const ridge = (f: (x: number) => number, x0: number, x1: number, n: number): V2[] => [[x0, 0], [x1, 0], ...Array.from({ length: n + 1 }, (_, i) => { const x = x1 - ((x1 - x0) * i) / n; return [x, f(x)] as V2 })]
  k.when(born(140, 12.5), () => {
    const P: V2[] = [[-66, 0], [-52, 15], [-41, 8], [-26, 22], [-12, 9], [2, 18], [13, 10], [29, 25], [44, 11], [56, 17], [60, 0]]
    card(P, 136, 12.2, 0, 'rock0'); for (const [x, y] of [[-26, 22], [29, 25], [2, 18]] as V2[]) card([[-3.6, -5.2], [-1.6, -3.9], [0, -5.6], [1.5, -4], [3.4, -5.4], [0, 0]], 136 + x, 12.7, y, 'bone', 0.5)
  })
  k.when(born(120, 15.5), () => card(ridge((x) => 9 + 4 * Math.sin(x * 0.06 + 1) + 1.6 * Math.sin(x * 0.17), -64, 60, 34), 136, 15.2, 0, 'leaf0'))
  k.when(born(150, 18.5), () => card(ridge((x) => 6 + 3.2 * Math.sin(x * 0.075 + 3.4), -64, 60, 30), 136, 18.2, 0, 'leaf1'))
  k.when(born(110, 22), () => card(ridge((x) => 2.6 + 1.7 * Math.sin(x * 0.11 + 0.4), -62, 32, 26), 136, 21.4, 0, 'leaf3'))
  // The red bridge of the game's Istanbul chapter, across the back of the page.
  const br: Mat = { top: 'brick', lit: 'brick', mid: 'brick', dark: 'ink', under: 'ink', edge: 'ink', w: 0.2 }
  k.when(born(140, 24.5, 0.024), () => {
    const z = 24.6, a = 104, b = 143, d = TOP + 7.4, H = TOP + 25
    for (const x of [a, b]) { for (const s of [-1.5, 1.5]) k.box(x + s - 0.75, TOP, z - 0.8, 1.5, 25, 1.6, br); for (const y of [9.5, 16, 22.6]) k.box(x - 1.5, TOP + y, z - 0.6, 3, 1.5, 1.2, br); k.box(x - 2.8, H, z - 1, 5.6, 1, 2, { ...br, lit: 'bone', top: 'bone' }) }
    k.box(84, d - 1.2, z - 1.3, 84, 1.5, 2.6, br)
    const cab = (p: V3, q: V3, sag: number, n: number) => { let o = p; for (let i = 1; i <= n; i++) { const t = i / n, e: V3 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t - sag * 4 * t * (1 - t), z]; k.beam(o, e, 0.62, { ...M.bone, dark: 'g3' }, { edges: true }); if (i < n) k.line(e, [e[0], d, z], 0.2, 'ink'); o = e } }
    cab([a, H, z], [b, H, z], 15, 14); cab([84, d, z], [a, H, z], 2.4, 7); cab([b, H, z], [167, d, z], 2.4, 7)
  })
  // Cottages, trees, daisies.
  const house = (x: number, z: number, s: number, roof: Tone) => k.when(born(x, z, 0.018), () => { card([[-4 * s, 0], [4 * s, 0], [4 * s, 5 * s], [-4 * s, 5 * s]], x, z, 0, 'wall', 2.4); card([[-5 * s, 4.7 * s], [5 * s, 4.7 * s], [3.2 * s, 8.6 * s], [-3.2 * s, 8.6 * s]], x, z + 0.5, 0, roof, 2.4); k.box(x + 1.5 * s, TOP + 7.4 * s, z + 0.8, 1.2 * s, 3 * s, 1.2, { ...M.bone, lit: 'g3' }); for (const q of [-2.4, 1.2]) k.at(x + q * s, TOP + 2 * s, z + 2.42).local(() => k.extrude([[0, 0], [1.3 * s, 0], [1.3 * s, 1.5 * s], [0, 1.5 * s]], [], 0.1, paper('rock0', 0.1), { front: 'rock0', edges: true, w: 0.1 })); k.at(x - 0.8 * s, TOP, z + 2.42).local(() => k.extrude([[0, 0], [1.5 * s, 0], [1.5 * s, 2.8 * s], [0, 2.8 * s]], [], 0.12, paper('wood', 0.1), { front: 'wood', edges: true, w: 0.1 })) })
  house(158, 27, 0.8, 'l2'); house(97, 29, 1.05, 'l1')
  const tree = (x: number, z: number, s: number) => k.when(born(x, z, 0.016), () => { k.box(x - 0.35 * s, TOP, z, 0.7 * s, 2.2 * s, 0.6, { ...M.bone, lit: 'wood', mid: 'wood' }); card([[-2.5 * s, 0], [2.5 * s, 0], [0, 7.6 * s]], x, z + 0.2, 1.8 * s, 'leaf0', 0.5); card([[-1.9 * s, 0], [1.9 * s, 0], [0, 5.4 * s]], x, z + 0.75, 4.6 * s, 'leaf1', 0.5) })
  for (const [x, z, s] of [[113, 26.5, 1.1], [117, 28, 0.85], [148, 26, 0.8], [168.5, 27, 1.15], [172, 28.5, 0.85], [89, 30, 1.2]]) tree(x, z, s)
  const daisy = (x: number, z: number, s: number) => k.when(born(x, z, 0.014, -1), () => { k.box(x - 0.14 * s, TOP, z, 0.28 * s, 3.4 * s, 0.25, { ...M.bone, lit: 'leaf0', mid: 'leaf0' }); k.at(x, TOP + 4.1 * s, z + 0.3).local(() => { k.extrude(flower(9, 1.7 * s, 0.7 * s), [], 0.25, paper('bone', 0.13), { front: 'bone', edges: true, w: 0.13 }); k.at(0, 0, 0.3).local(() => k.extrude(circle(0.62 * s, 10), [], 0.25, paper('sun0', 0.1), { front: 'sun0', edges: true, w: 0.1 })) }) })
  // Kept to the corners: the racing and the man stay in the clear.
  for (const [x, z, s] of [[122, 58.6, 1.2], [124.6, 57, 0.8], [126.8, 59, 0.95], [122.6, 53.5, 0.7], [131, 59.2, 0.7], [115, 58, 1.2], [111.5, 56.5, 0.85], [104, 58.6, 1], [92, 57, 1.1], [89, 58.6, 0.75], [76, 57, 0.9]]) daisy(x, z, s)
  // A hill with a tunnel through it: every kart comes out of here, and passes through again on each lap.
  k.when(born(131, 32), () => {
    const hump = (a: number, h: number): V2[] => [[-a, 0], [a, 0], ...Array.from({ length: 15 }, (_, i) => { const t = (i / 14) * Math.PI; return [Math.cos(t) * a, 0.6 + Math.sin(t) ** 0.7 * h] as V2 })]
    card(hump(9.5, 10.6), 131, 27, 0, 'leaf0', 0.8)
    card(hump(9, 9.4), 131.6, 39.2, 0, 'leaf1', 0.8); card(hump(6.2, 5), 127.6, 40.4, 0, 'leaf2', 0.6); card(hump(5, 3.2), 134.6, 41.2, 0, 'leaf3', 0.6)
    for (const [x, y, s] of [[129, 9.6, 0.62], [133.6, 9.2, 0.48]]) { k.box(x - 0.25, TOP + y - 0.6, 38.4, 0.5, 1.6, 0.5, { ...M.bone, lit: 'wood', mid: 'wood' }); card([[-2.4 * s, 0], [2.4 * s, 0], [0, 6.4 * s]], x, 38.6, y + 0.7, 'leaf0', 0.5) }
    k.box(127, TOP + 8, 27.4, 10.6, 1, 12, { ...M.bone, top: 'leaf1', lit: 'leaf1', mid: 'leaf0' })
    // Mouth, facing the straight.
    k.at(138, TOP, 33.4, Math.PI / 2).local(() => k.extrude([[-6.2, 0], [6.2, 0], [6.2, 9], [3.4, 11], [-3.4, 11], [-6.2, 9]], [[[-4.8, 0.02], [4.8, 0.02], [4.8, 6.6], [2.6, 8.4], [-2.6, 8.4], [-4.8, 6.6]]], 0.9, paper('wall', 0.24), { front: 'wall', edges: true, back: true, w: 0.24 }))
  })
  // A tongue of the page, folded down onto the road.
  const g0 = TOP, g1 = ROAD.y + 0.05, { x0: rx0, x1: rx1 } = RAMP, za = ROAD.z - 7, zb = ROAD.z + 11
  k.when({ t0: T.land + 0.006, t1: T.land + 0.024, grow: [0, 0, 1], pivot: toWorld(HX + W, 0, 0) }, () => {
    const at = (x: number) => mix(g0, g1, clamp((x - rx0) / (rx1 - rx0))) + 0.06, strip = (a: number, b: number, z0: number, z1: number, t: Tone, dy = 0) => k.face([[a, at(a) + dy, z1], [b, at(b) + dy, z1], [b, at(b) + dy, z0], [a, at(a) + dy, z0]], M.ink, t)
    strip(HX + W - 0.4, rx1, za, zb, 'tar')
    for (let i = 0; i < 12; i++) for (const z of [za, zb - 1.1]) { const a = mix(HX + W, rx1, i / 12), b = mix(HX + W, rx1, (i + 1) / 12); strip(a, b, z, z + 1.1, i % 2 ? 'bone' : 'brick', 0.04) }
    for (let i = 0; i < 4; i++) { const a = mix(194, rx1, i / 4); strip(a, a + 3.4, ROAD.z + 2.7, ROAD.z + 3.1, 'bone', 0.04) }
    k.face([[HX + W, 0.4, zb], [rx1, 0.4, zb], [rx1, at(rx1), zb], [HX + W, at(HX + W), zb]], M.bone, 'bone')
    for (const z of [za, zb]) k.line([HX + W, at(HX + W), z], [rx1, at(rx1), z], 0.24, 'ink')
    k.line([HX + W, 0.45, zb], [rx1, 0.45, zb], 0.24, 'ink')
  })
  // Start arch: the red kart waits just past it.
  k.when(born(181, 38, 0.02), () => {
    for (const z of [ROAD.z - 4, ROAD.z + 9.5]) k.box(180, TOP, z - 0.7, 1.5, 11, 1.5, { ...M.bone, lit: 'wood', mid: 'wood', top: 'wood' })
    k.box(180, TOP + 10, ROAD.z - 5, 1.5, 3.2, 15.8, { ...M.bone, lit: 'bone', mid: 'bone' })
    for (let i = 0; i < 2; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) k.box(179.86, TOP + 10 + i * 1.6, ROAD.z - 4.98 + j * 1.576, 1.78, 1.6, 1.576, { ...M.ink, top: 'ink' }, { edges: false })
  })
  k.pop()
  return dress(k.build('standing'))
}
/** The title: the game's own cut letters, in the game's own colours, on a rod above the sky. */
function title() {
  return make('title', (k) => {
    const tones: Tone[] = ['l1', 'l3', 'l2', 'l4']
    const row = (s: string, cap: number, y: number, x0: number, t0: number) => { let x = x0 - textWidth(s, 'cut', cap, 0.02) / 2; const tilt = [-0.045, 0.07, -0.03, 0.06, -0.07, 0.03]; [...s].forEach((ch, i) => { const g = glyph(ch, 'cut', cap); k.when({ t0: T.title + t0 + i * 0.0012, t1: T.title + 0.014 + t0 + i * 0.0012, from: [0, -30, 0] }, () => k.lettering(() => k.at(x + g.w / 2, TOP + y, 12.4, 0, 0, tilt[i % 6]).local(() => k.at(-g.w / 2, 0, 0).local(() => { for (const q of g.islands) { k.at(0.42, -0.5, -0.9).local(() => k.extrude(q.outer, q.holes, 0.7, { ...M.ink, edge: 'ink' }, { front: 'ink' })); k.extrude(q.outer, q.holes, 1.3, { top: 'bone', lit: 'bone', mid: 'bone', dark: 'g3', under: 'g3', edge: 'ink', w: 0.22 }, { front: tones[(i + (s.length > 6 ? 0 : 2)) % 4], edges: true, w: 0.22 }) } })))); x += g.w + 0.02 * cap }) }
    row('POP-UP', 8.7, 46, 143.6, 0); row('RACERS', 8.7, 35, 143.6, 0.004)
  })
}
const PHONE = { x: 185, z: 13, w: 27.4, h: 57, y: TOP }
function phone() {
  // Built from its foot, so it can swing up like every other card.
  const k = new Kit(), { w, h } = PHONE, R = 4.6
  k.at(0, 0, 0, -Math.PI / 2)
  const rr = (w: number, h: number, r: number, y = 0): V2[] => { const o: V2[] = []; for (const [cx, cy, a0] of [[w / 2 - r, y + r, -90], [w / 2 - r, y + h - r, 0], [-w / 2 + r, y + h - r, 90], [-w / 2 + r, y + r, 180]]) for (let i = 0; i <= 6; i++) { const a = ((a0 + i * 15) * Math.PI) / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]) } return o }
  const metal: Mat = { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'ink', edge: 'ink', w: 0.26 }
  k.extrude(rr(w, h, R), [], 3, metal, { front: 'g3', edges: true, back: true, w: 0.26, z: -1.5 })
  k.extrude(rr(w - 1.1, h - 1.1, R - 0.55, 0.55), [], 0.1, M.ink, { front: 'ink', z: 1.5 })
  for (const [y, l] of [[39, 5.4], [32, 3.6], [27, 3.6]]) k.box(y === 39 ? w / 2 : -w / 2 - 0.5, y, -0.5, 0.5, l, 1, metal)
  k.pop()
  return dress(k.build('phone'))
}

/* ---------------------------------------------------------------- karts */
interface Meta { stride: number; unit: number; verts: number; karts: { name: string; base: number; verts: number; first: number; count: number }[] }
class Kart {
  readonly group = new THREE.Group()
  readonly u: Record<string, { value: any }>
  constructor(geo: THREE.BufferGeometry, tex: THREE.Texture) {
    this.u = { uMap: { value: tex }, uSpin: { value: 0 }, uSun: { value: SUN }, uXray: { value: 0 }, /** 1: nobody at the wheel */ uEmpty: { value: 0 }, uRes: U.uRes, uDpr: U.uDpr, uCalm: LAW.uCalm }
    const part = /* glsl */ `
      attribute vec3 hull; attribute vec2 tuv; uniform float uSpin, uEmpty; varying vec2 vUv; varying vec3 vN;
      vec3 turn(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
      // Alone on its column the steering wheel reads as a small head from afar: he folds it down when he gets out.
      vec3 stowed(vec3 p) { if (abs(p.x) < 0.135 && p.y > 0.6 && p.z > -0.02 && p.z < 0.26) p.y = mix(p.y, 0.57 + (p.y - 0.6) * 0.08, uEmpty); return p; }
      vec3 moved(vec3 p, bool dir) {
        float k = mod(tuv.x, 4.0); if (k < 0.5) return p;
        vec3 c = k < 1.5 ? vec3(0.0, 0.27, 0.72) : vec3(0.0, 0.31, -0.66);
        return dir ? turn(p, uSpin) : turn(p - c, uSpin) + c;
      }`
    const fill = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `${part} void main() { vUv = vec2(floor(tuv.x / 4.0) / 16383.0, tuv.y / 65535.0); vN = normalize(mat3(modelMatrix) * moved(normal, true)); gl_Position = projectionMatrix * modelViewMatrix * vec4(moved(stowed(position * 0.0001), false), 1.0); }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vN; uniform sampler2D uMap; uniform vec3 uSun; uniform vec4 uCalm; uniform float uXray;
        void main() {
          // Same rule as the city: a face is in the sun, beside it, or behind it. Nothing in between.
          float d = dot(vN, uSun), k = vN.y > 0.75 || d > 0.42 ? 1.0 : d > -0.2 ? 0.82 : 0.6;
          vec3 c = texture2D(uMap, vUv).rgb * k * mix(vec3(1.0), vec3(0.2, 0.21, 0.32), uCalm.w);
          if (uXray > 0.5) c = mix(vec3(0.05, 0.047, 0.047), vec3(0.957, 0.945, 0.918), clamp(length(fwidth(vN)) * 1.6, 0.0, 1.0));
          gl_FragColor = vec4(c, 1.0 - uXray);
        }`,
    })
    const ink = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide,
      vertexShader: `${part} uniform vec2 uRes; uniform float uDpr; void main() {
        vec4 p = projectionMatrix * modelViewMatrix * vec4(moved(stowed(position * 0.0001), false), 1.0), q = projectionMatrix * modelViewMatrix * vec4(moved(stowed(position * 0.0001), false) + moved(hull, true) * 0.02, 1.0);
        vec2 d = (q.xy / q.w - p.xy / p.w) * uRes; float w = clamp(0.032 * ${KART.toFixed(1)} * projectionMatrix[1][1] * uRes.y * 0.5 / p.w, 1.3 * uDpr, 4.2 * uDpr);
        p.xy += normalize(d + 1e-5) * w * 2.0 / uRes * p.w; vN = hull; vUv = vec2(0.0); gl_Position = p; }`,
      fragmentShader: `uniform float uXray; void main() { gl_FragColor = vec4(uXray > 0.5 ? vec3(0.957, 0.945, 0.918) : vec3(0.0392), 1.0 - uXray); }`,
    })
    const a = new THREE.Mesh(geo, fill), b = new THREE.Mesh(geo, ink)
    a.renderOrder = 4; b.renderOrder = 4
    // A cut-out of ink under the car, as under everything that stands on a page here.
    const s = new THREE.Mesh(shadowGeo, shadowMat); s.position.set(0.12, 0.035, -0.12); s.renderOrder = 3
    this.group.add(s, b, a); this.group.traverse((m) => { m.frustumCulled = false }); this.group.scale.setScalar(KART)
  }
}
/** The pack: one line out of the tunnel, evenly spread, so nobody ever drives through anybody. */
const PACK = { s0: -2.35, v: 200, gap: 1.2 }
/** The three leaders leave by the ramp; the way out of the loop is a curve that keeps its direction. */
function leader(q: number, lane: number, reach: number): V2 {
  const x = 130.1 + reach * (1 - Math.exp((-q * 5000) / reach))
  if (x < 160) return [x, LOOP.z - LOOP.b * Math.sqrt(1 - ((x - LOOP.x) / LOOP.a) ** 2)]
  const u = clamp((x - 160) / 23), z0 = LOOP.z - LOOP.b * Math.sqrt(1 - ((160 - LOOP.x) / LOOP.a) ** 2)
  return [x, z0 + 23 * 0.3 * u * (1 - u) ** 2 + (ROAD.z + 3 - z0) * u * u * (3 - 2 * u) + lane * smooth(clamp((x - 222) / 40))]
}
const shadowGeo = new THREE.BufferGeometry()
shadowGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.72, 0, -0.9, -0.8, 0, 0.6, -0.4, 0, 1.15, 0.4, 0, 1.15, 0.8, 0, 0.6, 0.72, 0, -0.9], 3)); shadowGeo.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5])
const frozenIdle = (p: number) => (p > T.seat && p < T.go ? 1 : 0)
const shadowMat = new THREE.ShaderMaterial({ uniforms: { uXray: ghost }, side: THREE.DoubleSide, vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`, fragmentShader: `uniform float uXray; void main() { gl_FragColor = vec4(0.0392, 0.0392, 0.0392, 1.0 - uXray); }` })

/* ---------------------------------------------------------------- the district */
export interface Popup { chunks: [Chunk, number, number][]; extra: THREE.Object3D; textures: THREE.Texture[]; video: HTMLVideoElement; update(p: number, time: number, dt: number): void; xray(on: boolean): void; ready(): boolean; cover: THREE.Texture; /** the one he drives */ kart: THREE.Object3D; printCover(r: THREE.WebGLRenderer): void }

export async function build(): Promise<Popup> {
  const dir = '/districts/popup/', get = (f: string) => fetch(dir + f)
  const [meta, bin, sheet] = await Promise.all([get('karts.json').then((r) => r.json() as Promise<Meta>), get('karts.bin').then((r) => r.arrayBuffer()), get('karts.webp').then((r) => r.blob()).then((b) => createImageBitmap(b, { colorSpaceConversion: 'none' }))])
  const map = onlyOnCard(new THREE.Texture(sheet as unknown as HTMLImageElement)); map.flipY = false; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.anisotropy = 4; map.needsUpdate = true
  const extra = new THREE.Group(), karts: Record<string, Kart> = {}
  for (const m of meta.karts) {
    const g = new THREE.BufferGeometry(), at = m.base * 16, i16 = new THREE.InterleavedBuffer(new Int16Array(bin.slice(at, at + m.verts * 16)), 8), i8 = new THREE.InterleavedBuffer(new Int8Array(bin.slice(at, at + m.verts * 16)), 16), u16 = new THREE.InterleavedBuffer(new Uint16Array(bin.slice(at, at + m.verts * 16)), 8)
    g.setAttribute('position', new THREE.InterleavedBufferAttribute(i16, 3, 0)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(i8, 3, 6, true)); g.setAttribute('hull', new THREE.InterleavedBufferAttribute(i8, 3, 9, true)); g.setAttribute('tuv', new THREE.InterleavedBufferAttribute(u16, 2, 6))
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin.slice(meta.verts * 16 + m.first * 2, meta.verts * 16 + (m.first + m.count) * 2)), 1))
    karts[m.name] = new Kart(g, map); extra.add(karts[m.name].group)
  }
  // First edition: ink only, drawn on the page and on the leaf that carries it away.
  const pageMat = (t: THREE.Texture, turn: boolean) => new THREE.ShaderMaterial({
    uniforms: { uMap: { value: t }, uA: { value: 0 }, uCurl: { value: 0 }, uXray: { value: 0 } }, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `varying vec2 vUv; uniform float uA, uCurl; void main() { vUv = uv; vec3 p = position;
      ${turn ? `// Paper bends: the free edge trails behind the turn.
      float n = 24.0, x = 0.0, y = 0.0, st = uv.x * ${W.toFixed(1)} / n; for (float i = 0.0; i < n; i++) { float a = uA - uCurl * ((i + 0.5) / n * uv.x - 0.25); x += cos(a) * st; y += sin(a) * st; } p = vec3(position.x, y, x);` : ''}
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uMap; uniform float uXray; void main() { ${turn ? 'bool f = !gl_FrontFacing;' : 'bool f = true;'} float k = f ? texture2D(uMap, vUv).r : 1.0; vec2 e = min(vUv, 1.0 - vUv) * vec2(${W.toFixed(1)}, ${D.toFixed(1)}); if (min(e.x, e.y) < 0.14) k = 0.0; vec3 a = vec3(0.0392), b = vec3(0.957, 0.945, 0.918); gl_FragColor = vec4(uXray > 0.5 ? mix(b, a, k) : mix(a, b, k), 1.0 - uXray); }`,
  })
  const page = (t: THREE.Texture, seg: number, turn: boolean) => {
    // World axes: across the page is +z, away from the reader is +x.
    const g = new THREE.BufferGeometry(), pos: number[] = [], uv: number[] = [], ix: number[] = []
    for (let i = 0; i <= seg; i++) for (const v of [0, 1]) { pos.push(SITE.x - (Z1 - v * D), 0, (i / seg) * W); uv.push(i / seg, v) }
    for (let i = 0; i < seg; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix)
    const m = new THREE.Mesh(g, pageMat(t, turn)); m.frustumCulled = false; m.renderOrder = 2; extra.add(m); return m
  }
  // Built one piece a frame: the visitor is watching the tower meanwhile.
  const tick = () => new Promise((r) => requestAnimationFrame(r))
  const texR = rightPage(); await tick()
  const texL = leftPage(); await tick()
  const leaf = page(texR, 40, true), inside = page(texL, 1, false)
  const lid = cover(); await tick()
  const prints = print(); await tick()
  const stand = standing(); await tick()
  const name = title(), body = phone(); await tick()
  const rd = road2(), wr = wear(), fans = [fan(0), fan(1)], bk = book(), yht = train(); await tick()

  const video = document.createElement('video')
  Object.assign(video, { src: dir + 'phone.mp4', muted: true, loop: true, playsInline: true, preload: 'none' }); video.setAttribute('muted', ''); video.setAttribute('playsinline', '')
  const vt = new THREE.VideoTexture(video); vt.colorSpace = THREE.NoColorSpace; vt.minFilter = THREE.LinearFilter; vt.generateMipmaps = false
  const vu = { uMap: { value: vt as THREE.Texture }, uHas: { value: 0 }, uXray: { value: 0 } }
  posterOnError(video, vu.uMap, vu.uHas)
  video.addEventListener('loadeddata', () => { vu.uHas.value = 1; if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.currentTime = 5 })
  const vw = PHONE.w - 2.4, vh = (vw * 16) / 9
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(vw, vh).translate(0, PHONE.h / 2, 1.75), new THREE.ShaderMaterial({
    uniforms: vu, vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uMap; uniform float uHas, uXray; void main() { vec3 c = texture2D(uMap, vUv).rgb;
      if (uXray > 0.5) { vec2 e = vec2(1.0 / 200.0, 1.0 / 350.0); float g = length(vec2(dot(texture2D(uMap, vUv + vec2(e.x, 0.0)).rgb - texture2D(uMap, vUv - vec2(e.x, 0.0)).rgb, vec3(0.33)), dot(texture2D(uMap, vUv + vec2(0.0, e.y)).rgb - texture2D(uMap, vUv - vec2(0.0, e.y)).rgb, vec3(0.33)))); c = mix(vec3(0.05, 0.047, 0.047), vec3(0.957, 0.945, 0.918), clamp(g * 3.0, 0.0, 1.0)); }
      gl_FragColor = vec4(mix(vec3(0.0392), c, uHas), 1.0 - uXray); }`,
  }))
  screen.rotation.y = -Math.PI / 2; screen.frustumCulled = false; screen.renderOrder = 4
  const screenBox = new THREE.Group(); screenBox.add(screen); extra.add(screenBox)
  ;[body.group, screenBox].forEach((g) => g.position.set(...toWorld(PHONE.x, PHONE.y, PHONE.z)))

  const put = (k: Kart, q: V3, heading: number, pitch: number, roll: number, spin: number) => {
    k.group.position.set(...toWorld(...q)); k.group.rotation.set(-pitch, heading, roll, 'YXZ'); k.u.uSpin.value = spin
  }
  const runners = ['kurbaga', 'ahtapot', 'baykus', 'tavsan', 'ayi'], away = ['tilki', 'kedi', 'penguen']
  let lap = 0, playing = false
  const hingeWorld = toWorld(HX, 0, 0)
  // The cover again, seen from straight above: printed on Gamachine's page before it lies down as this very cover.
  const rt = new THREE.WebGLRenderTarget(1428, 1088, { samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 })
  const flat = new THREE.Scene(), top = new THREE.OrthographicCamera(-(W + 1.4) / 2, (W + 1.4) / 2, D / 2 + 1.2, -D / 2 - 1.2, 1, 100), twin = lid.group.clone()
  twin.position.set(0, 0, 0); twin.visible = true; twin.traverse((o) => { o.visible = true }); flat.add(twin); flat.background = new THREE.Color(0xf4f1ea)
  top.up.set(1, 0, 0); top.position.set(-ZC, 50, (W + 1.4) / 2); top.lookAt(-ZC, 0, (W + 1.4) / 2)
  return {
    cover: rt.texture, kart: karts.his.group,
    printCover(r) { r.setRenderTarget(rt); r.render(flat, top); r.setRenderTarget(null) },
    chunks: [[rd, 0.945, 1.506], [wr, 0.945, 1.506], [fans[0], 0.945, 1.506], [fans[1], 0.945, 1.506], [bk, 0.96, GONE], [lid, T.lay[1] - 0.001, GONE], [prints.c, T.stomp, GONE], [stand, T.stomp, GONE], [name, T.title, GONE], [body, T.phone[0], GONE], [yht, 1.35, 1.44]],
    extra, textures: [map, texR, texL], video,
    ready: () => true,
    xray(on) { const v = on ? 1 : 0; ghost.value = v; vu.uXray.value = v; for (const k in karts) karts[k].u.uXray.value = v; for (const m of [leaf, inside]) (m.material as THREE.ShaderMaterial).uniforms.uXray.value = v },
    update(p, time, dt) {
      extra.visible = p > 1.02
      // Cover: rides on its hinge, which sinks to the ground as the book lies open.
      const turn = coverTurn(p), y = hingeY(turn, TOP, 0.9)
      lid.group.position.set(0, y, hingeWorld[2]); lid.group.position.x = SITE.x; lid.group.rotation.x = -turn * Math.PI
      inside.visible = p > T.spring && p < GONE; inside.position.set(0, y, hingeWorld[2]); inside.rotation.x = -turn * Math.PI; inside.position.y -= 0.06 * Math.cos(turn * Math.PI)
      const lt = smooth(span(p, T.turn[0], T.turn[1])), lu = (leaf.material as THREE.ShaderMaterial).uniforms
      leaf.visible = p > T.spring && p < GONE; leaf.position.set(0, mix(TOP + 0.06, 1.96, smooth(lt)), hingeWorld[2]); lu.uA.value = lt * Math.PI; lu.uCurl.value = 1.5 * Math.sin(lt * Math.PI)
      prints.uWave.value.set(...(([x, , z]) => [x, z] as [number, number])(toWorld(IMPACT.x, 0, IMPACT.z)), wave(p), 0)
      const ph = 1 - spring(span(p, ...T.phone)) + smooth(span(p, T.fold[0] - 0.001, T.fold[0] + 0.007)); for (const g of [body.group, screenBox]) { g.rotation.z = -ph * 1.5708; g.visible = p > T.phone[0] && p < T.fold[0] + 0.007 }

      // Out of the tunnel in one line: three take the ramp, five stay and race for as long as you look.
      const race = smooth(span(p, 1.232, T.phone[1])) * (1 - smooth(span(p, T.leap - 0.004, T.leap + 0.006))), t0 = T.pack + 0.0165
      // On departure, unwind the shorter arc back to the progress-derived pack.
      if (!race || !dt) lap = 0
      else if (race === 1) lap = (lap + Math.min(dt, 0.05) * 0.62 + Math.PI) % (2 * Math.PI) - Math.PI
      runners.forEach((n, i) => {
        const k = karts[n], q = Math.min(p, 1.232) - (t0 + (i * PACK.gap) / PACK.v), s = PACK.s0 + PACK.v * Math.max(0, q) + lap * race + 0.05 * race * Math.sin(time * 0.7 + i * 2.1), lane = [-1.4, 1.2, -0.5, 1.5, -1.1][i] * smooth(clamp(q * 90))
        k.group.visible = q > 0 && p < GONE
        const a = onLoop(s, lane), b = onLoop(s + 0.02, lane)
        put(k, [a[0], TOP + 0.15, a[1]], Math.atan2(-(b[1] - a[1]), b[0] - a[0]), 0, 0.03 * Math.sin(s * 3), s * 30)
      })
      away.forEach((n, i) => {
        const k = karts[n], q = p - T.pack - i * 0.0045, far = span(p, T.fold[1], T.end), reach = 236 - i * 24, lane = [-3.6, 3.8, 0][i]
        const at = (e: number) => { const [x, z] = leader(Math.max(0, q + e), lane, reach); return [x + 350 * far + Math.max(0, p - T.end) * 9000, z] as V2 }
        const a = at(0), b = at(0.0002), o = onGround(a[0], a[1])
        k.group.visible = q > 0 && p < T.end + 0.03
        put(k, o.at, b[0] - a[0] > 0.01 ? Math.atan2(-(b[1] - a[1]), b[0] - a[0]) : 0, o.pitch, 0, a[0] * 0.7)
      })
      const h = hisKart(p), here = T.title + 0.011; karts.his.u.uEmpty.value = span(p, PARKED + 0.0008, PARKED + 0.003); karts.his.group.visible = p > here
      // Folds up on the grid once the leaders are through.
      const up = spring(span(p, here, here + 0.014)), rolling = p > T.go + 0.02 && p < PARKED, idle = (frozenIdle(p) + (rolling ? 0.6 : 0)) * Math.sin(time * 31) * 0.035
      put(karts.his, [h.at[0], h.at[1] - h.squat + idle, h.at[2]], -Math.atan(h.turn), h.pitch, 0.5 * h.turn, h.x * 0.75 + (rolling ? time * FLOW.speed * 0.75 : 0))
      // Mirrored: the flag stands on the far side and leaves his back clear.
      karts.his.group.scale.set(-KART, KART * Math.max(0.02, up), KART)
      yht.group.position.set(0, 0, ((mix(0, 840, span(p, 1.352, T.end)) + time * 38) % 1100) - 420)
      wr.group.position.z = -((time * FLOW.speed) % FLOW.loop); fans.forEach((f, i) => { f.group.position.y = Math.abs(Math.sin(time * 4.4 + i * 1.57)) * 0.5 })
      const want = p > T.phone[0] - 0.004 && p < T.fold[0] + 0.007
      if (want && video.preload !== 'auto') video.preload = 'auto'
      if (want !== playing) { playing = want; if (want && !matchMedia('(prefers-reduced-motion: reduce)').matches) playPreview(video, 5); else pause(video) }
    },
  }
}
