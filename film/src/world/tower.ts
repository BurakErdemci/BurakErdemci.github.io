import { Kit, M, type Anim, type Mat, type Tone, type V2, type V3 } from '../core/kit'
import { dress } from '../core/materials'
import { rng } from '../core/rand'
import { glyph, type Font } from '../core/text'

export const TOWER = { x: 66, z: -236, face: -0.74 }
/** Galleries are ellipses, broad side to the visitor: a round one hides the first and last letters. */
export const RING1 = { a: 30, b: 15, y: 56 }
export const RING2 = { a: 28, b: 13.5, y: 68.5 }
type Ring = typeof RING1
/** Point and outward angle on the ellipse at arc distance `s` from its front. */
export function onRing(g: Ring, s: number, out = 0) {
  let t = 0, acc = 0
  const dt = 0.004 * Math.sign(s || 1)
  while (acc < Math.abs(s)) { acc += Math.hypot(g.a * Math.cos(t), g.b * Math.sin(t)) * Math.abs(dt); t += dt }
  const nx = Math.sin(t) / g.a, nz = Math.cos(t) / g.b, a = Math.atan2(nx, nz)
  return { x: g.a * Math.sin(t) + Math.sin(a) * out, z: g.b * Math.cos(t) + Math.cos(a) * out, a }
}

interface Cut { ch: string; font: Font; plate: Tone; ink: Tone; cap: number; dy: number; rot: number; pad?: number }
/** The one place where cut-out letters are allowed: the owner's name. */
const BURAK: Cut[] = [
  { ch: 'B', font: 'anton', plate: 'bone', ink: 'ink', cap: 8.6, dy: 0.2, rot: 0.045 },
  { ch: 'U', font: 'tight', plate: 'ink', ink: 'bone', cap: 7.6, dy: 0.9, rot: -0.05 },
  { ch: 'R', font: 'wide', plate: 'bone', ink: 'red', cap: 6.5, dy: 0.5, rot: 0.03 },
  { ch: 'A', font: 'anton', plate: 'ink', ink: 'bone', cap: 9.0, dy: 0.1, rot: -0.03 },
  { ch: 'K', font: 'tight', plate: 'bone', ink: 'ink', cap: 7.9, dy: 0.6, rot: 0.06 },
]
const ERDEMCI: Cut[] = [
  { ch: 'E', font: 'tight', plate: 'ink', ink: 'bone', cap: 7.0, dy: 0.3, rot: 0.03 },
  { ch: 'R', font: 'anton', plate: 'bone', ink: 'ink', cap: 7.6, dy: 0.2, rot: -0.045 },
  { ch: 'D', font: 'anton', plate: 'ink', ink: 'bone', cap: 7.2, dy: 0.5, rot: 0.025 },
  { ch: 'E', font: 'anton', plate: 'bone', ink: 'red', cap: 7.9, dy: 0.0, rot: 0.05 },
  { ch: 'M', font: 'tight', plate: 'bone', ink: 'ink', cap: 6.4, dy: 0.6, rot: -0.03 },
  { ch: 'C', font: 'anton', plate: 'ink', ink: 'bone', cap: 7.6, dy: 0.3, rot: 0.04 },
  { ch: 'I', font: 'anton', plate: 'bone', ink: 'ink', cap: 7.8, dy: 0.1, rot: -0.03, pad: 1.5 },
]

const plateMat = (t: Tone): Mat => t === 'ink'
  ? { top: 'g2', lit: 'g1', mid: 'ink', dark: 'ink', under: 'ink', edge: 'bone', w: 0.13 }
  : { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'g1', edge: 'ink', w: 0.16 }

function letters(k: Kit, set: Cut[], ring: Ring, gap: number, seed: number, t0: number) {
  const R = rng(seed)
  const cells = set.map((c) => { const g = glyph(c.ch, c.font, c.cap); return { c, g, w: g.w + 1.3 + (c.pad ?? 0) } })
  const total = cells.reduce((s, x) => s + x.w + gap, -gap)
  let along = -total / 2
  cells.forEach(({ c, g, w }, i) => {
    const { x, z, a } = onRing(ring, along + w / 2)
    along += w + gap
    const s = t0 + i * NAME.step
    k.when({ t0: s, t1: s + 0.018, from: [0, 30, 0] }, () => {
      k.at(x, ring.y + 1.15 + c.dy, z, a, 0.05, c.rot).local(() => {
        const h = c.cap, j = () => R.r(-0.28, 0.28), pad = 0.62
        const quad: V2[] = [[-w / 2 + j(), -pad + j()], [w / 2 + j(), -pad + j()], [w / 2 + j(), h + pad + j()], [-w / 2 + j(), h + pad + j()]]
        k.word = true
        k.extrude(quad, [], 1.15, plateMat(c.plate), { front: c.plate, edges: true, back: true, w: 0.17 })
        k.at(-g.w / 2, 0, 1.15).local(() => {
          for (const isl of g.islands) k.extrude(isl.outer, isl.holes, 0.75, c.ink === 'ink'
            ? { top: 'g2', lit: 'g2', mid: 'g1', dark: 'ink', under: 'ink', edge: 'ink', w: 0.1 }
            : { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'g1', edge: 'ink', w: 0.1 }, { front: c.ink, edges: true, w: 0.1 })
        })
        k.word = false
        // Bolts and the steel that carries the plate.
        for (const sx of [-1, 1]) {
          k.beam([sx * w * 0.28, -1.3, -0.25], [sx * w * 0.28, h * 0.95, -0.25], 0.34, M.steel, { edges: true })
          k.beam([sx * w * 0.28, h * 0.8, -0.3], [sx * w * 0.28, -0.9, -4.6], 0.26, M.steel)
        }
      })
    })
  })
  return total
}

/** When the two rows of the name start to fall, and how far apart the letters are. */
export const NAME = { erdemci: 0.408, burak: 0.4196, step: 0.0036 }

export function tower() {
  const k = new Kit(), R = rng(11)
  const N = 0.402
  k.at(TOWER.x, 0, TOWER.z, TOWER.face)
  const grow = (t0: number, t1: number, y = 0): Anim => ({ t0, t1, grow: [0, 1, 0], pivot: [0, y, 0] })
  // Foot: stepped octagon, buttresses, a door that says how big this is.
  k.when(grow(N - 0.05, N - 0.03), () => {
    k.lathe([[15, 0], [15, 1.4], [13.4, 1.4], [13.4, 2.8], [11.8, 2.8], [11.8, 4.4]], 8, M.concrete)
    k.lathe([[9.6, 4.4], [9.2, 11], [8.2, 12.5]], 16, M.tower, { rings: true, ribs: 2 })
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; k.at(Math.sin(a) * 9.6, 4.4, Math.cos(a) * 9.6, a).local(() => k.block(0, 0, 0, 1.6, 7.5, 2.4, M.tower)) }
    k.at(0, 4.4, 9.5).local(() => { k.block(0, 0, 0.6, 3.4, 5.2, 1.4, M.concrete); k.face([[-1.05, 0, 1.32], [1.05, 0, 1.32], [1.05, 3.6, 1.32], [-1.05, 3.6, 1.32]], M.ink) })
  })
  // Shaft with uneven stone courses.
  k.when(grow(N - 0.038, N - 0.012), () => {
    const prof: V2[] = [[8.2, 12.5], [7.6, 22], [7.2, 33], [6.9, 45], [6.9, 57]]
    k.lathe(prof, 18, M.tower, { rings: false })
    for (let y = 14; y < 56; y += R.r(1.6, 3.1)) {
      const r = 8.2 - Math.min(1.3, (y - 12.5) * 0.035) + 0.03
      const a0 = R.r(0, 6), n = R.i(5, 17)
      for (let i = 0; i < n; i++) { const a = a0 + i * 0.349, b = a + 0.349; k.line([Math.sin(a) * r, y, Math.cos(a) * r], [Math.sin(b) * r, y, Math.cos(b) * r], 0.055, R.chance(0.2) ? 'g2' : 'ink') }
    }
    for (const [a, y] of [[-0.35, 20], [0.2, 27], [0.75, 34], [1.3, 41], [-0.35, 41], [0.2, 48], [-0.9, 30]] as V2[]) {
      const r = 7.75 - (y - 20) * 0.022
      k.at(Math.sin(a) * r, y, Math.cos(a) * r, a).local(() => { k.box(-0.8, 0, -0.5, 1.6, 3.4, 0.75, M.concrete); k.face([[-0.42, 0.4, 0.3], [0.42, 0.4, 0.3], [0.42, 2.9, 0.3], [-0.42, 2.9, 0.3]], M.ink) })
    }
    // Service stair zig-zagging up the lit side.
    for (let i = 0; i < 9; i++) {
      const y = 6 + i * 5, a = -1.15, r = 8.9 - i * 0.13, s = i % 2 ? 1 : -1
      k.at(Math.sin(a) * r, y, Math.cos(a) * r, a).local(() => {
        k.beam([-2.4 * s, 0, 0.8], [2.4 * s, 5, 0.8], 0.5, M.concrete, { edges: true })
        k.rail([-2.4 * s, 0, 1.1], [2.4 * s, 5, 1.1], 1.1, 0.8, 0.05, 'ink')
        k.box(2.4 * s - 0.8, 4.8, -0.8, 1.6, 0.25, 2.1, M.concrete)
      })
    }
  })
  // Two galleries on an umbrella of steel.
  for (const [g, t, y0] of [[RING1, N - 0.018, 46.5], [RING2, N - 0.008, 61.5]] as const) {
    const y = g.y, E = (t: number, q: number): V3 => [Math.sin(t) * (6.6 + (g.a - 6.6) * q), y, Math.cos(t) * (6.6 + (g.b - 6.6) * q)]
    k.when({ t0: t, t1: t + 0.02, grow: [1, 0, 1], pivot: [TOWER.x, 0, TOWER.z] }, () => {
      const n = 44, mt: Mat = { top: 'g2', lit: 'g3', mid: 'g3', dark: 'g2', under: 'g1', edge: 'ink', w: 0.13 }
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, o0 = E(a, 1.12), o1 = E(b, 1.12), i0 = E(a, 0), i1 = E(b, 0)
        const lo = (v: V3): V3 => [v[0], y - 1, v[2]]
        k.face([lo(o0), lo(o1), o1, o0], mt); k.face([i0, o0, o1, i1], mt); k.face([lo(i0), lo(i1), lo(o1), lo(o0)], mt)
        k.line(o0, o1, 0.13); k.line(lo(o0), lo(o1), 0.13)
        k.rail(E(a, 1.1), E(b, 1.1), 1.15, 1.2, 0.05, 'ink')
        const m0 = lo(E(a, 0.5)), m1 = lo(E(b, 0.5)); m0[1] -= 0.05; m1[1] -= 0.05
        k.line(m0, m1, 0.09, 'g2')
      }
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2, s = Math.sin(a) * 6.7, c = Math.cos(a) * 6.7, tip = E(a, 1.02), mid = E(a, 0.52)
        k.beam([s, y0, c], [tip[0], y - 1.1, tip[2]], 0.5, M.ink, { edges: true })
        k.beam([s, y - 1.35, c], [tip[0], y - 1.35, tip[2]], 0.4, M.ink)
        k.beam([mid[0], y0 + (y - 1 - y0) * 0.5, mid[2]], [mid[0], y - 1, mid[2]], 0.28, M.ink)
      }
    })
  }
  // Drums behind the letters and the cap.
  k.when(grow(N - 0.012, N + 0.006, 56), () => {
    k.lathe([[10.5, 56], [10.5, 67.6]], 20, M.night, { ribs: 2 })
    k.lathe([[8.6, 68.5], [8.6, 81], [10.4, 81.8], [10.4, 83]], 20, M.night, { ribs: 2 })
  })
  k.when(grow(N + 0.002, N + 0.016, 83), () => {
    k.lathe([[11, 83], [7.4, 91], [3.2, 101], [0, 109]], 18, { top: 'ink', lit: 'g2', mid: 'ink', dark: 'ink', under: 'ink', edge: 'g2', w: 0.08 }, { ribs: 1, rings: false })
    k.beam([0, 108, 0], [0, 121, 0], 0.32, M.ink)
    for (let i = 0; i < 3; i++) k.line([0, 119, 0], [Math.sin(i * 2.1 + 0.5) * 10.4, 83, Math.cos(i * 2.1 + 0.5) * 10.4], 0.05, 'ink')
  })
  letters(k, ERDEMCI, RING1, 0.3, 5, NAME.erdemci)
  letters(k, BURAK, RING2, 0.2, 9, NAME.burak)
  // Lamps lean out over the top row like a theatre front.
  k.when({ t0: N + 0.034, t1: N + 0.046, grow: [1, 1, 1], pivot: [TOWER.x, 80, TOWER.z] }, () => {
    for (let i = -2; i <= 2; i++) {
      const b = onRing(RING2, i * 6.6 + 0.8, -1.5), f = onRing(RING2, i * 6.6 + 0.8, 4.2)
      k.beam([b.x, 77, b.z], [b.x, 82.4, b.z], 0.2, M.ink); k.beam([b.x, 82.4, b.z], [f.x, 83.2, f.z], 0.2, M.ink)
      k.at(f.x, 82.4, f.z, f.a, 0.5).local(() => { k.block(0, 0, 0, 1.7, 0.7, 1, M.steel); k.face([[-0.75, -0.02, -0.4], [0.75, -0.02, -0.4], [0.75, -0.02, 0.4], [-0.75, -0.02, 0.4]], M.bone, 'bone') })
    }
  })
  k.pop()
  return dress(k.build('tower'), { shadow: true })
}
