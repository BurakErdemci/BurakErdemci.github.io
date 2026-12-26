import { words } from '../words'
import { Kit, M, type Anim, type Mat, type V2, type V3 } from '../core/kit'
import { dress } from '../core/materials'
import { clamp, rng } from '../core/rand'
import { text, textWidth } from '../core/text'
import { apartment, house, minaret, pole } from './arch'

/** Second country of the film: the line runs dead straight along +X, the river beside it. */
export const LINE = { z: -300, deck: 23, x0: 470, x1: 1028 }
export const ROLE_X = 640
export const RIVER = { z0: -278, z1: -236 }
const up = (t0: number, d: number): Anim => ({ t0, t1: t0 + d, grow: [0, 1, 0], pivot: [0, 0, 0] })

/** Deep plate girder carrying the tram; the role is bolted to its flank. */
export function viaduct() {
  const k = new Kit(), { z, deck, x0, x1 } = LINE, T = 0.492, bay = 24
  const gird: Mat = { top: 'g2', lit: 'g1', mid: 'g1', dark: 'ink', under: 'ink', edge: 'ink', w: 0.16 }
  for (let x = x0, i = 0; x < x1; x += bay, i++) {
    const near = Math.abs(x - ROLE_X) < 70, t = near ? T + clamp((x - ROLE_X + 70) / 140) * 0.012 : x < ROLE_X ? T : 0.545 + ((x - ROLE_X) / 560) * 0.05
    const deep = near ? 11 : 4.4
    k.when({ t0: t, t1: t + 0.016, from: [0, -46, 0] }, () => {
      k.box(x, deck - deep, z - 3.3, bay, deep - 0.5, 0.7, gird); k.box(x, deck - deep, z + 2.6, bay, deep - 0.5, 0.7, gird)
      k.box(x, deck - 1.7, z - 2.6, bay, 1.2, 5.2, M.ink, { edges: false })
      k.box(x, deck - 0.5, z - 3.7, bay, 0.5, 7.4, M.concrete, { w: 0.13 }); k.box(x, deck - deep - 0.45, z + 2.2, bay, 0.45, 1.6, M.concrete, { w: 0.12 })
      for (const s of [-0.75, 0.75]) k.box(x, deck, z + s - 0.08, bay, 0.16, 0.16, M.concrete, { w: 0.06 })
      for (let q = 0; q < bay; q += 1.5) k.box(x + q, deck, z - 1.35, 0.35, 0.05, 2.7, M.ink, { edges: false })
      if (!near) for (let q = 0; q < bay; q += 3) k.beam([x + q, deck - deep, z + 3.38], [x + q, deck - 0.6, z + 3.38], 0.22, M.ink)
      k.rail([x, deck, z + 3.55], [x + bay, deck, z + 3.55], 1.05, 2, 0.05, 'ink'); k.rail([x, deck, z - 3.55], [x + bay, deck, z - 3.55], 1.05, 2, 0.05, 'ink')
    })
    k.when({ t0: t + 0.006, t1: t + 0.022, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
      const h = deck - deep - 0.45
      if (near && Math.abs(x - ROLE_X) < 24) return
      k.block(x, 0, z, 2.8, h, 6, M.tower); k.block(x, h - 1.6, z, 4.4, 1.6, 8.2, M.tower); k.block(x, 0, z, 4.8, 1.2, 8, M.concrete)
      k.line([x, 1.2, z + 3.04], [x, h - 1.6, z + 3.04], 0.08, 'ink')
    })
  }
  // The role. Two lines set to one measure, standing off the plate.
  const cx = ROLE_X, base = deck - 11, cap1 = 5.35, w1 = textWidth(words.games, 'anton', cap1, 0.045)
  const l2 = words.agents, cap2 = (1.95 * w1) / textWidth(l2, 'anton', 1.95, 0.05)
  k.at(cx, 0, z + 3.3).local(() => {
    k.when({ t0: T + 0.014, t1: T + 0.03, from: [-70, 0, 0] }, () => {
      k.box(-w1 / 2 - 1.5, base + 0.35, 0.1, w1 + 3, cap2 + 1.35, 0.55, M.paper, { w: 0.16 })
      k.lettering(() => { k.box(-w1 / 2 - 1.5, base + 0.35, 0.62, w1 + 3, cap2 + 1.35, 0.04, M.paper, { edges: false }); text(k, l2, 'anton', cap2, 0, base + 1.02, M.paper, { align: 0.5, track: 0.05, front: 'ink', z: 0.69 }) })
    })
    const letters = [...words.games]
    let x = -w1 / 2
    letters.forEach((ch, i) => {
      k.when({ t0: T + 0.012 + i * 0.0012, t1: T + 0.028 + i * 0.0012, from: [0, 34, 0] }, () => {
        k.word = true
        const nx = text(k, ch, 'anton', cap1, x, base + cap2 + 2.45, { ...M.bone, lit: 'g3', mid: 'g2' }, { depth: 0.8, front: 'bone', edges: true, w: 0.11, z: 0.35 })
        k.word = false
        x = nx + 0.045 * cap1
      })
    })
  })
  // Overhead line.
  // The wire stops at the shed: past it the air belongs to the cranes and to him.
  for (let x = x0 + 12, i = 0; x < SHED.x0 - 8; x += 34, i++) {
    const t = x < ROLE_X + 40 ? T + 0.02 : 0.552 + ((x - ROLE_X) / 560) * 0.045
    k.when({ t0: t, t1: t + 0.012, grow: [0, 1, 0], pivot: [0, deck, 0] }, () => {
      k.beam([x, deck, z - 4.1], [x, deck + 11.4, z - 4.1], 0.34, M.steel); k.beam([x, deck + 10.6, z - 4.1], [x, deck + 9.9, z + 0.2], 0.16, M.steel); k.beam([x, deck + 11.4, z - 4.1], [x, deck + 9.95, z - 0.9], 0.09, M.steel)
    })
    k.when({ t0: t + 0.01, t1: t + 0.016, grow: [1, 0, 0], pivot: [x, 0, 0] }, () => { k.cable([x, deck + 8.4, z], [x + 34, deck + 8.4, z], 0, 1, 0.06, 'ink'); k.cable([x, deck + 9.9, z], [x + 34, deck + 9.9, z], 1.1, 8, 0.06, 'ink'); for (let q = 4; q < 34; q += 6) k.line([x + q, deck + 8.4, z], [x + q, deck + 9.9 - 1.1 * 4 * (q / 34) * (1 - q / 34), z], 0.04, 'ink') })
  }
  return dress(k.build('viaduct'))
}

/** Three-car tram, local x from 0 (tail) to 45 (nose), wheels on y=0. */
export const CAR = 15
export function tram() {
  const k = new Kit()
  const body: Mat = { top: 'g2', lit: 'bone', mid: 'g3', dark: 'g2', under: 'ink', edge: 'ink', w: 0.09 }
  const rows = [words.city, words.remote, words.move]
  for (let c = 0; c < 3; c++) {
    const x = c * CAR, nose = c === 2, tail = c === 0, L = CAR - 0.7, h = 4.1, W = 1.45
    // Cross-section swept along x, with a raked front on the end cars.
    const prof: V2[] = [[-W, 0.45], [W, 0.45], [W, 3.55], [W - 0.42, h], [-W + 0.42, h], [-W, 3.55]]
    const P = (q: V2, end: number): V3 => {
      const rake = (end ? nose : tail) ? (q[1] < 1.6 ? 0.1 : 0.1 + (q[1] - 1.6) * 0.62) : 0
      return [end ? x + L - rake : x + rake, q[1], q[0]]
    }
    for (let i = 0; i < prof.length; i++) {
      const a = prof[i], b = prof[(i + 1) % prof.length]
      // Side skin is bone toward the visitor so the words sit on it.
      k.face([P(b, 0), P(a, 0), P(a, 1), P(b, 1)], body, i === 1 ? 'bone' : i === 3 ? 'g3' : i === 2 || i === 4 ? 'g2' : undefined)
      k.line(P(a, 0), P(a, 1), 0.08, 'ink')
    }
    for (const e of [0, 1]) { const f = prof.map((q) => P(q, e)); k.face(e ? [...f].reverse() : f, body, e && nose ? 'g3' : 'g1'); k.poly(f, 0.09, 'ink', true) }
    if (nose) { const g: V2[] = [[-1.2, 1.75], [1.2, 1.75], [1.05, 3.5], [-1.05, 3.5]]; k.face(g.map((q) => { const v = P(q, 1); return [v[0] + 0.05, v[1], v[2]] as V3 }).reverse(), M.ink, 'ink'); for (const s of [-1, 1]) k.box(x + L - 0.05, 0.9, s * 0.95 - 0.2, 0.12, 0.3, 0.4, M.paper, { w: 0.04 }) }
    if (tail) { const g: V2[] = [[-1.2, 1.75], [1.2, 1.75], [1.05, 3.5], [-1.05, 3.5]]; k.face(g.map((q) => { const v = P(q, 0); return [v[0] - 0.05, v[1], v[2]] as V3 }), M.ink, 'ink') }
    for (const s of [-1, 1]) k.at(0, 0, s * W, s > 0 ? 0 : Math.PI).local(() => {
      const X = (q: number) => (s > 0 ? q : -q)
      const quad = (a: number, b: number, y0: number, y1: number, tone: 'ink' | 'red' | 'g1' | 'g2', o = 0.02) => { const l = Math.min(X(a), X(b)), r = Math.max(X(a), X(b)); k.face([[l, y0, o], [r, y0, o], [r, y1, o], [l, y1, o]], M.ink, tone) }
      const a = x + (tail ? 1.5 : 0.35), b = x + L - (nose ? 1.6 : 0.35)
      quad(a, b, 2.33, 3.42, 'ink')
      const n = 6
      for (let i = 1; i < n; i++) { const q = X(a + ((b - a) * i) / n); k.line([q, 2.33, 0.03], [q, 3.42, 0.03], 0.09, 'g2') }
      // Reflections: two hard diagonal cuts per window, never the same.
      for (let i = 0; i < n; i++) { const q = a + ((b - a) * (i + 0.25 + 0.3 * ((i * 37 + c * 13) % 7) / 7)) / n, w = 0.3; const m = s > 0 ? 1 : -1; k.face(m > 0 ? [[q, 2.36, 0.035], [q + w, 2.36, 0.035], [q + w + 0.5, 3.39, 0.035], [q + 0.5, 3.39, 0.035]] : [[-q - w, 2.36, 0.035], [-q, 2.36, 0.035], [-q - 0.5, 3.39, 0.035], [-q - w - 0.5, 3.39, 0.035]], M.ink, 'g2') }
      quad(x + 0.08, x + L - 0.08, 0.45, 0.68, 'red')
      if (s > 0) {
        const room = L - 1.1 - (nose ? 1 : 0), cap = Math.min(1.12, 1.12 * room / textWidth(rows[c], 'anton', 1.12, 0.05))
        // The paper the words are printed on belongs to the words.
        const e0 = x + (tail ? 1.35 : 0.3), e1 = x + L - (nose ? 1.45 : 0.3)
        k.lettering(() => k.face([[e0, 0.72, 0.022], [e1, 0.72, 0.022], [e1, 2.3, 0.022], [e0, 2.3, 0.022]], M.paper, 'bone'))
        k.lettering(() => text(k, rows[c], 'anton', cap, x + L / 2 - (nose ? 0.5 : 0) + (tail ? 0.4 : 0), 0.68 + (1.65 - cap) / 2, M.ink, { align: 0.5, track: 0.05, front: 'ink', z: 0.03 }))
      }
    })
    // Running gear.
    for (const q of [3, L - 3]) { k.box(x + q - 1.5, 0.12, -1.1, 3, 0.4, 2.2, M.ink, { edges: false }); for (const d of [-0.9, 0.9]) k.at(x + q + d, 0.34, 1.02).local(() => { const n = 12; const ring: V2[] = Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.2832) * 0.34, Math.sin((i / n) * 6.2832) * 0.34]); k.extrude(ring, [], 0.1, M.night) }) }
    // Roof: grooves that become the perspective, then boxes, vents, a pantograph.
    for (let g = 0; g <= 8; g++) { const zz = -0.96 + g * 0.24; k.line([x + (tail ? 1.65 : 0.25), h + 0.015, zz], [x + L - (nose ? 1.9 : 0.25), h + 0.015, zz], 0.045, 'ink') }
    if (!nose) { const v = tail ? 8.6 : 3.2; k.box(x + v, h, -0.72, 3.6, 0.42, 1.44, M.concrete, { w: 0.05 }); for (let i = 0; i < 6; i++) k.line([x + v + 0.3 + i * 0.5, h + 0.43, -0.55], [x + v + 0.3 + i * 0.5, h + 0.43, 0.55], 0.05, 'ink') }
    // Bellows.
    if (!nose) for (let i = 0; i < 4; i++) k.box(x + L + i * 0.18, 0.7, -W + 0.12, 0.1, 3.1, 2 * W - 0.24, M.night, { w: 0.04 })
  }
  return dress(k.build('tram'))
}

/** Current collector, its own part: it folds down when the wire ends. Stands on the roof at y=0. */
export const ARM = { x: CAR + 10.4, y: 4.1 }
export function pantograph() {
  const k = new Kit()
  k.box(-0.9, 0, -0.62, 1.8, 0.2, 1.24, M.night)
  for (const q of [-0.42, 0.42]) { k.beam([-0.9, 0.2, q], [1.3, 2.2, q * 0.9], 0.09, M.ink); k.beam([1.3, 2.2, q * 0.9], [-0.5, 4.08, q * 0.8], 0.08, M.ink) }
  k.beam([-0.5, 4.12, -1.05], [-0.5, 4.12, 1.05], 0.12, M.ink)
  return dress(k.build('pantograph'))
}

/** Trees are the one soft shape in the film: tall river poplars and round crowns cut like stencils. */
function poplar(k: Kit, x: number, z: number, h: number, seed: number, mt: Mat) {
  const r = rng(seed)
  k.at(x, 0, z, r() * 3).local(() => {
    k.beam([0, 0, 0], [0, h * 0.3, 0], 0.3, M.ink)
    k.lathe([[0, h * 0.12], [h * 0.07, h * 0.22], [h * 0.1, h * 0.42], [h * 0.085, h * 0.62], [h * 0.045, h * 0.83], [0, h]], 7, mt, { rings: false })
  })
}
function crown(k: Kit, x: number, z: number, h: number, seed: number, mt: Mat) {
  const r = rng(seed)
  k.at(x, 0, z, r() * 3).local(() => { k.beam([0, 0, 0], [0, h * 0.5, 0], 0.32, M.ink); k.lathe([[0, h * 0.34], [h * 0.27, h * 0.42], [h * 0.36, h * 0.6], [h * 0.26, h * 0.84], [0, h]], 8, mt, { rings: false }) })
}

export const SHED = { x0: 858, x1: 902 }
function shed(k: Kit) {
  const { x0, x1 } = SHED, y0 = LINE.deck, y1 = y0 + 11, z = LINE.z, wall: Mat = { ...M.ink, edge: 'g2', w: 0.1 }
  k.when({ t0: 0.6, t1: 0.625, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    k.box(x0 - 2, y1, z - 9, x1 - x0 + 4, 1.4, 18, M.slab, { w: 0.2 })
    k.box(x0 - 2, y1 + 1.4, z - 9, 1, 1.6, 18, M.concrete, { w: 0.1 })
    for (let x = x0; x <= x1; x += 4) for (const s of [-1, 1]) {
      k.box(x, 0, z + s * 7.4 - 0.5, 2.7, y1, 1, x === x0 && s ? M.slab : wall, { w: 0.12 })
      k.beam([x + 1.35, y1 - 4, z + s * 7], [x + 1.35, y1 - 0.2, z + s * 3], 0.4, M.ink, { edges: true })
    }
    for (let x = x0; x <= x1; x += 4) k.box(x + 1, y1 - 0.7, z - 7, 0.7, 0.7, 14, wall)
    for (const s of [-1, 1]) k.box(x0, y0 + 0.6, z + s * 7.4 - 0.55, x1 - x0, 1.1, 1.1, wall)
  })
}

/** Flat city: low, wide, calm. Everything here arrives ahead of the tram. */
export function plain() {
  const k = new Kit(), r = rng(1923), { z } = LINE
  const leaf: Mat = { top: 'g2', lit: 'g2', mid: 'g1', dark: 'ink', under: 'ink', edge: 'ink', w: 0.08 }
  const T = (x: number) => (x < ROLE_X + 40 ? 0.495 + r.r(0, 0.01) : 0.545 + clamp((x - ROLE_X) / 700) * 0.07 + r.r(0, 0.006))
  // Quays and river strokes.
  k.when({ t0: 0.494, t1: 0.52, grow: [1, 0, 0], pivot: [500, 0, 0] }, () => {
    const END = 1064
    for (const zz of [RIVER.z0, RIVER.z1]) { k.box(500, 0, zz - 0.6, END - 500, 1.1, 1.2, M.bone, { w: 0.12 }); k.face([[500, 0.03, zz + (zz === RIVER.z0 ? -9 : 1)], [500, 0.03, zz + (zz === RIVER.z0 ? -1 : 9)], [END, 0.03, zz + (zz === RIVER.z0 ? -1 : 9)], [END, 0.03, zz + (zz === RIVER.z0 ? -9 : 1)]], M.concrete, 'g2') }
    // The road's white returns as water.
    k.face([[500, 0.06, RIVER.z1 - 0.6], [END, 0.06, RIVER.z1 - 0.6], [END, 0.06, RIVER.z0 + 0.6], [500, 0.06, RIVER.z0 + 0.6]], M.bone, 'bone')
    for (let i = 0; i < 330; i++) { const x = r.r(505, END - 30), zz = r.r(RIVER.z0 + 3, RIVER.z1 - 3), l = r.r(3, 22); k.line([x, 0.1, zz], [x + l, 0.1, zz], r.r(0.07, 0.2), r.chance(0.55) ? 'g3' : 'ink') }
  })
  // Little arched bridges over the river.
  for (const x of [770, 905]) k.when({ t0: T(x), t1: T(x) + 0.02, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const n = 14, a = RIVER.z0 - 3, b = RIVER.z1 + 3, Y = (i: number) => 1 + Math.sin((i / n) * Math.PI) * 5.2, Z = (i: number) => a + ((b - a) * i) / n
    for (let i = 0; i < n; i++) {
      const q = (X: number): V3[] => [[X, Y(i) - 1.4, Z(i)], [X, Y(i + 1) - 1.4, Z(i + 1)], [X, Y(i + 1), Z(i + 1)], [X, Y(i), Z(i)]]
      k.face(q(x - 3), M.bone, 'bone'); k.face(q(x + 3).reverse(), M.bone, 'g3'); k.face([[x - 3, Y(i), Z(i)], [x - 3, Y(i + 1), Z(i + 1)], [x + 3, Y(i + 1), Z(i + 1)], [x + 3, Y(i), Z(i)]], M.bone, 'g3')
      for (const X of [x - 3, x + 3]) { k.line([X, Y(i), Z(i)], [X, Y(i + 1), Z(i + 1)], 0.12); k.line([X, Y(i) + 1.2, Z(i)], [X, Y(i + 1) + 1.2, Z(i + 1)], 0.12); k.line([X, Y(i), Z(i)], [X, Y(i) + 1.2, Z(i)], 0.07); k.line([X, Y(i) - 1.4, Z(i)], [X, Y(i + 1) - 1.4, Z(i + 1)], 0.1) }
    }
  })
  // Boats.
  for (const [x, zz, a] of [[652, -262, 0.05], [838, -252, -0.06], [960, -262, 0.04]] as V3[]) k.when({ t0: 0.51, t1: 0.515 }, () => k.at(x, 0.1, zz, a).local(() => {
    k.face([[-6, 1.2, 1.1], [-7.8, 2, 0], [-6, 1.2, -1.1], [5.6, 1.1, -1.1], [7.4, 1.9, 0], [5.6, 1.1, 1.1]].reverse() as V3[], M.bone, 'g2'); k.face([[-6, 1.2, 1.1], [-5, 0, 0.7], [5, 0, 0.7], [5.6, 1.1, 1.1]], M.bone, 'bone'); k.poly([[-7.8, 2, 0], [-6, 1.2, 1.1], [5.6, 1.1, 1.1], [7.4, 1.9, 0]], 0.12)
    for (const q of [-2.5, 2.5]) k.beam([q, 1, 0], [q, 3.4, 0], 0.14, M.ink)
    k.box(-3.4, 3.4, -1.2, 6.8, 0.25, 2.4, M.red, { w: 0.07 })
  }))
  for (let x = 760; x < 1050; x += r.r(9, 17)) k.when(up(T(x), 0.014), () => { if (r.chance(0.62)) poplar(k, x, RIVER.z0 - 6 + r.r(-1.5, 1.5), x < 800 ? r.r(9, 13) : r.r(13, 25), Math.floor(x), leaf); else crown(k, x, RIVER.z0 - 6, r.r(8, 12), Math.floor(x), leaf) })
  for (let x = 716; x < 1050; x += r.r(12, 24)) k.when(up(T(x), 0.014), () => crown(k, x, RIVER.z1 + 6, r.r(9, 14), Math.floor(x) + 7, leaf))
  // Right bank: old-town houses with jutting upper floors, then flats. Left: rows of low roofs.
  for (let x = 700; x < 1046; x += r.r(12, 17)) k.when(up(T(x), 0.016), () => house(k, x, 0, RIVER.z1 + 21 + r.r(-2, 2), r.r(10, 13), r.r(10, 13), r.r(8, 11), r, { jut: true, ry: Math.PI + r.r(-0.05, 0.05), mt: r.pick([M.concrete, M.bone, M.tower, M.slab]), roof: r.pick([M.roof, M.night]) }))
  for (let row = 0; row < 3; row++) for (let x = 570 + row * 8; x < 1052; x += r.r(20, 34)) k.when(up(T(x) + 0.004, 0.018), () => { const w = r.r(14, 24); apartment(k, x, 0, RIVER.z1 + 50 + row * 36 + r.r(-5, 5), w, r.r(12, 18), r.r(13, 25) + row * 5, r, { detail: row ? 0.4 : 0.7, sides: [2, 3], mt: r.pick([M.night, M.tower, M.slab]) }) })
  for (let row = 0; row < 5; row++) for (let x = 560 + row * 7; x < 1052; x += r.r(15, 26)) {
    const zz = z - 24 - row * 24 + r.r(-4, 4)
    k.when(up(T(x) + row * 0.002, 0.016), () => {
      if (row < 2 && r.chance(0.7)) house(k, x, 0, zz, r.r(10, 14), r.r(10, 13), r.r(7, 11), r, { jut: r.chance(0.5), ry: r.r(-0.08, 0.08), mt: Math.abs(x - ROLE_X - 20) < 90 ? r.pick([M.tower, M.slab, M.night]) : r.pick([M.concrete, M.bone, M.tower, M.slab, M.bone]) })
      else apartment(k, x, 0, zz, r.r(12, 20), r.r(12, 17), r.r(12, 21) + row * 3, r, { detail: row < 3 ? 0.7 : 0.35, sides: [0, 3], mt: r.pick([M.night, M.tower, M.slab]) })
    })
  }
  k.when(up(0.6, 0.02), () => { minaret(k, 880, 0, z - 78, 48, M.concrete); minaret(k, 985, 0, RIVER.z1 + 64, 46, M.concrete) })
  // One crossing overhead, then the shed: a dark box with red light between its ribs. The site is behind it.
  shed(k)
  for (const [x, w] of [[792, 9]] as V2[]) k.when({ t0: 0.6, t1: 0.625, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const y = LINE.deck + 14
    k.box(x, y, z - 90, w, 2.4, 240, M.slab, { w: 0.2 }); k.rail([x, y + 2.4, z - 90], [x, y + 2.4, z + 150], 1.3, 2.4, 0.08, 'ink'); k.rail([x + w, y + 2.4, z - 90], [x + w, y + 2.4, z + 150], 1.3, 2.4, 0.08, 'ink')
    for (const q of [-62, -17, 17, 100]) { k.block(x + w / 2, 0, z + q, w * 0.6, y, 2.6, M.tower); k.block(x + w / 2, y - 1.6, z + q, w, 1.6, 5, M.tower) }
    for (let q = -86; q < 150; q += 8) k.line([x, y - 0.03, z + q], [x + w, y - 0.03, z + q], 0.12, 'g2')
  })
  let prev: V3[] | null = null
  for (let i = 0; i < 10; i++) { const x = 566 + i * 48; let q: V3[] = []; k.when(up(T(x), 0.012), () => { q = pole(k, x, 0, z - 13, 15, Math.PI / 2) }); if (prev) { const a = prev; k.when({ t0: T(x) + 0.02, t1: T(x) + 0.022 }, () => q.forEach((b, j) => k.cable(a[j], b, 1.6, 8, 0.06, 'ink'))) } prev = q }
  // What the girder's words stand in front of.
  k.when(up(0.497, 0.016), () => {
    for (let i = 0; i < 13; i++) { const x = ROLE_X - 96 + i * 16 + r.r(-3, 3); if (i % 3 === 0) crown(k, x, z + 9, r.r(5, 7), i, leaf); else k.block(x, 0, z - 30 - r.r(0, 12), r.r(10, 16), r.r(5, 9), 9, r.pick([M.night, M.slab])) }
  })
  return dress(k.build('plain'))
}
