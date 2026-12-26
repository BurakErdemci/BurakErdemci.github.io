import { Kit, M, env, type Anim, type Mat, type V3 } from '../core/kit'
import { dress, landMat, roofMat } from '../core/materials'
import { rng, clamp } from '../core/rand'
import { apartment, dome, house, lamp, minaret, pole, windows } from './arch'

export const SHORE = -332, FAR = -688, WATER = -34
const far: Mat = { ...M.night, edge: 'g2', w: 0.16 }
const ghost: Mat = { top: 'g1', lit: 'g2', mid: 'g1', dark: 'ink', under: 'ink', edge: 'ink', w: 0.2 }

const up = (t0: number, d: number, y: number): Anim => ({ t0, t1: t0 + d, grow: [0, 1, 0], pivot: [0, y, 0] })

/**
 * How a block leaves the picture: it starts as a flat patch of the illustration and lifts while
 * the camera falls. Near the landing point first, so the wave runs outward under the eye.
 */
const lift = (x: number, z: number, j: number): Anim => {
  const t0 = 0.163 + clamp(Math.hypot(x, z - 40) / 480) * 0.022 + j * 0.008
  return { t0, t1: t0 + 0.058, grow: [0, 1, 0], pivot: [0, 0, 0] }
}
/** The hill on the left: a bell that climbs away from the road. */
export const hill = (x: number, z: number) => {
  const u = clamp((-x - 44) / 210), v = 1 - Math.abs((z + 90) / 330) ** 2.4
  return 82 * (u * u * (3 - 2 * u)) * clamp(v)
}

export function ground() {
  const k = new Kit()
  const B = 5200
  k.paint = true
  k.face([[-B, -0.12, B], [B, -0.12, B], [B, -0.12, SHORE], [-B, -0.12, SHORE]], M.ink, 'ink')
  k.face([[-B, -0.12, FAR], [B, -0.12, FAR], [B, -0.12, -B], [-B, -0.12, -B]], M.ink, 'ink')
  k.face([[-B, WATER, SHORE + 40], [B, WATER, SHORE + 40], [B, WATER, FAR - 40], [-B, WATER, FAR - 40]], M.ink, 'ink')
  k.paint = false
  for (const [z, s] of [[SHORE, -1], [FAR, 1]]) k.face(s < 0 ? [[B, WATER, z], [-B, WATER, z], [-B, 0, z], [B, 0, z]] : [[-B, WATER, z], [B, WATER, z], [B, 0, z], [-B, 0, z]], M.ink, 'ink')
  // The strait ends where the plain begins.
  k.paint = true
  k.face([[360, -0.12, SHORE], [B, -0.12, SHORE], [B, -0.12, FAR], [360, -0.12, FAR]], M.ink, 'ink')
  k.face([[360, WATER, SHORE], [360, -0.12, SHORE], [360, -0.12, FAR], [360, WATER, FAR]], M.ink, 'ink')
  k.paint = false
  const r = rng(21)
  // Water is drawn, not shaded: broken strokes that thin out toward the far bank.
  k.when({ t0: 0.255, t1: 0.285 }, () => {
    for (let i = 0; i < 520; i++) {
      const z = SHORE - 4 - r() * 345, x = r.r(-1, 1) * (180 + r() * 900), l = r.r(4, 34)
      k.line([x, WATER + 0.2, z], [x + l, WATER + 0.2, z + r.r(-0.6, 0.6)], r.r(0.14, 0.4), r.chance(0.12) ? 'bone' : 'g2')
    }
  })
  k.when({ t0: 0.252, t1: 0.275, grow: [1, 0, 0], pivot: [0, 0, 0] }, () => {
    for (const [z, s] of [[SHORE, 1], [FAR, -1]]) for (let x = -900; x < 900; x += 60) {
      k.line([x, 0, z - s * 0.2], [x + 60, 0, z - s * 0.2], 0.5, 'bone'); k.line([x, WATER + 1, z - s * 0.2], [x + 60, WATER + 1, z - s * 0.2], 0.3, 'g2')
      k.line([x, 0, z - s * 0.2], [x, WATER, z - s * 0.2], 0.2, 'g2')
    }
  })
  return dress(k.build('ground'), { mat: landMat })
}

export function istanbul() {
  const k = new Kit(), r = rng(77)
  k.paint = true
  // Kerbs, barrier and lamps race down the road first: the strings come in.
  for (const s of [-1, 1]) {
    for (let z = 210; z > SHORE; z -= 18) {
      const t = 0.206 + ((210 - z) / 540) * 0.03
      k.when({ t0: t, t1: t + 0.012, from: [0, -3, 0] }, () => {
        k.box(s * 12.5 - (s < 0 ? 0.55 : 0), 0, z - 18, 0.55, 0.95, 18, M.concrete, { w: 0.08 })
        for (let q = 0; q < 6; q++) k.line([s * 12.78, 0.95, z - q * 3], [s * 12.78, 1.75, z - q * 3], 0.08, 'ink')
        k.line([s * 12.78, 1.75, z], [s * 12.78, 1.75, z - 18], 0.13, 'ink')
      })
      if (Math.round(z / 18) % 2 === 0) k.when({ t0: t + 0.008, t1: t + 0.024, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => lamp(k, s * 14.6, z - 6, -s))
    }
  }
  // Right bank of the avenue: flats, low toward the square where the tower will stand.
  let z = 330
  while (z > -120) {
    const w = r.r(15, 26), h = z > 40 ? r.r(13, 25) : r.r(18, 36), d = r.r(14, 20)
    k.when(lift(30, z, r()), () => apartment(k, 21 + d / 2 + r.r(0, 4), 0, z - w / 2, d, w, h, r, { sides: [0, 2, 3] }))
    if (r.chance(0.8)) k.when(lift(60, z, r()), () => apartment(k, 52 + r.r(0, 14), 0, z - w / 2, r.r(16, 24), r.r(14, 22), h + r.r(6, 34), r, { detail: 0.7, sides: [0, 3], mt: r.pick([M.night, M.tower, M.slab]) }))
    if (r.chance(0.6)) k.when(lift(110, z, r()), () => apartment(k, 96 + r.r(0, 30), 0, z - w / 2, r.r(18, 28), r.r(14, 22), h + r.r(24, 60), r, { detail: 0.4, sides: [0, 3], mt: M.night }))
    z -= w + r.r(1.2, 5)
  }
  for (let i = 0; i < 15; i++) {
    const x = 24 + (i % 5) * 19 + r.r(-3, 3), zz = -282 - Math.floor(i / 5) * 16 + r.r(-3, 3)
    k.when(lift(x, zz, r()), () => house(k, x, 0, zz, r.r(9, 13), r.r(9, 12), r.r(6, 10), r, { ry: r.r(-0.15, 0.15) }))
  }
  for (let i = 0; i < 26; i++) {
    const x = 130 + (i % 9) * 34 + r.r(-9, 9), zz = -150 - Math.floor(i / 9) * 60 + r.r(-14, 14)
    k.when(lift(x, zz, r()), () => apartment(k, x, 0, zz, r.r(18, 28), r.r(16, 24), r.r(16, 58), r, { detail: 0.4, sides: [0, 3], mt: r.pick([M.night, M.tower]) }))
  }
  // Low blocks behind the front rows: they keep the picture whole while it lifts.
  for (let i = 0; i < 64; i++) {
    if (env.lite && i % 8 > 3) continue
    const x = 146 + (i % 8) * 31 + r.r(-3, 3), zz = 300 - Math.floor(i / 8) * 52 + r.r(-5, 5)
    k.when(lift(x, zz, r()), () => apartment(k, x, 0, zz, r.r(24, 29), r.r(34, 46), r.r(9, 34), r, { detail: 0.28, sides: [0, 3], mt: r.pick([M.night, M.tower, M.slab]) }))
  }
  // Left bank: one row of flats, then the hill of stacked houses climbs in a wave.
  z = 330
  while (z > -300) {
    const w = r.r(12, 22), h = r.r(12, 27), d = r.r(12, 16)
    k.when(lift(-30, z, r()), () => apartment(k, -21 - d / 2 - r.r(0, 3), 0, z - w / 2, d, w, h, r, { sides: [0, 1, 2] }))
    z -= w + r.r(1, 4)
  }
  for (let row = 0; row < 15; row++) {
    const x0 = -52 - row * 13.5
    let zz = 320 + r.r(-8, 8)
    while (zz > -318) {
      const w = r.r(8.5, 14), x = x0 + r.r(-3.5, 3.5), g = hill(x, zz - w / 2)
      if (env.lite && row > 7) break
      const h = r.r(6, 12.5), base = Math.min(16, g)
      k.when(lift(x, zz, r()), () => {
        if (base > 0.5) k.block(x, g - base, zz - w / 2, 10.4, base, w - 0.4, r.chance(0.5) ? M.night : M.slab, { bottom: false })
        if (r.chance(0.72)) house(k, x, g, zz - w / 2, 10, w - 1.5, h, r, { ry: r.r(-0.07, 0.07) })
        else apartment(k, x, g, zz - w / 2, 10, w - 1, h + 4, r, { detail: 0.6, sides: [0, 1] })
      })
      zz -= w + r.r(0.2, 2.6)
    }
  }
  // A mosque on the crown of the hill and one by the water.
  k.when(lift(-205, -120, 0), () => { dome(k, -205, 74, -120, 17, ghost); minaret(k, -178, 72, -96, 74, ghost); minaret(k, -232, 74, -142, 74, ghost) })
  k.when(lift(-92, -316, 0), () => { dome(k, -92, 0, -316, 11, M.tower); minaret(k, -74, 0, -304, 56, M.concrete) })
  // Power poles cut the empty sky on the right.
  let prev: V3[] | null = null
  for (let i = 0; i < 9; i++) {
    const zz = 120 - i * 46, x = 18.6
    let pts: V3[] = []
    k.when(up(0.262 + i * 0.0032, 0.014, 0), () => { pts = pole(k, x, 0, zz, 15.5) })
    if (prev) { const a = prev; pts.forEach((q, j) => k.cable(a[j], q, 1.5, 8, 0.07, 'ink', (s) => ({ t0: 0.274 + i * 0.0032 + s * 0.006, t1: 0.277 + i * 0.0032 + s * 0.006 }))) }
    prev = pts
  }
  return dress(k.build('istanbul'), { shadow: true, mat: roofMat })
}

/** Footbridge that slams across the avenue: the brass. */
export const OVER = { z: -78, y: 12.6 }
export function overpass() {
  const k = new Kit(), { z, y } = OVER
  const slide: Anim = { t0: 0.286, t1: 0.306, from: [150, 4, 0] }
  k.when(slide, () => {
    k.at(0, 0, z, 0.13).local(() => {
      k.box(-64, y, -3.6, 176, 1.9, 7.2, M.slab, { w: 0.16 })
      k.box(-64, y + 1.9, -3.9, 176, 0.5, 0.5, M.concrete, { w: 0.08 }); k.box(-64, y + 1.9, 3.4, 176, 0.5, 0.5, M.concrete, { w: 0.08 })
      for (let x = -62; x < 110; x += 5) k.beam([x, y + 0.2, 3.62], [x, y + 1.7, 3.62], 0.32, M.ink)
      k.rail([-64, y + 2.4, 3.6], [112, y + 2.4, 3.6], 1.3, 0.62, 0.055, 'ink'); k.rail([-64, y + 2.4, -3.6], [112, y + 2.4, -3.6], 1.3, 1.24, 0.045, 'ink')
      for (let x = -56; x < 110; x += 28) lamp(k, x, -3.4, 1, 7.5, y + 1.9)
      k.line([-64, y - 0.02, -1.6], [112, y - 0.02, -1.6], 0.1, 'g2'); k.line([-64, y - 0.02, 1.6], [112, y - 0.02, 1.6], 0.1, 'g2')
    })
  })
  for (const [x, d] of [[-17.5, 0], [17.5, 0.004], [-44, 0.006], [46, 0.008], [84, 0.01]]) k.when({ t0: 0.3 + d, t1: 0.313 + d, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const zz = z - x * 0.13
    k.block(x, 0, zz, 2.6, y, 3.4, M.tower); k.block(x, y - 1.2, zz, 4.6, 1.3, 6, M.tower); k.block(x, 0, zz, 4, 1.1, 4.8, M.concrete)
  })
  // Stairs down to the pavement on the right.
  k.when({ t0: 0.308, t1: 0.322, grow: [0, 1, 0], pivot: [0, 0, 0] }, () => {
    const n = 30, x = 20.5, z0 = z + 1
    for (let i = 0; i < n; i++) k.box(x, (i / n) * (y + 1.5), z0 + 23 - i * 0.75, 3.4, 0.24, 0.8, M.concrete, { w: 0.05 })
    k.beam([x, 0, z0 + 23.6], [x, y + 1.5, z0 + 0.8], 0.4, M.ink); k.beam([x + 3.4, 0, z0 + 23.6], [x + 3.4, y + 1.5, z0 + 0.8], 0.4, M.ink)
    k.rail([x, 0.4, z0 + 23.6], [x, y + 1.9, z0 + 0.8], 1.2, 0.9, 0.05, 'ink')
  })
  return dress(k.build('overpass'), { shadow: true })
}

export const SPAN = { z0: -384, z1: -636, h: 122, x: 18.5 }
export function suspension() {
  const k = new Kit(), { z0, z1, h, x } = SPAN
  const tw: Mat = { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'ink', edge: 'ink', w: 0.35 }
  // Deck girders run out from both banks and meet.
  for (let i = 0; i < 20; i++) {
    const zz = SHORE - i * 17.8, t = 0.196 + Math.min(i, 19 - i) * 0.0022
    k.when({ t0: t, t1: t + 0.012, from: [0, -30, 0] }, () => {
      for (const s of [-1, 1]) { k.box(s * 14.6 - 0.9, -3.4, zz - 17.8, 1.8, 3.9, 17.8, M.slab, { w: 0.15 }); k.rail([s * 13.2, 0.4, zz], [s * 13.2, 0.4, zz - 17.8], 1.3, 2.2, 0.08, 'ink') }
      k.box(-14, -2.6, zz - 17.8, 28, 2.4, 17.8, M.ink, { w: 0.1 })
    })
  }
  for (const [zz, t] of [[z0, 0.196], [z1, 0.2]]) {
    k.when({ t0: t, t1: t + 0.04, grow: [0, 1, 0], pivot: [0, WATER, 0] }, () => {
      for (const s of [-1, 1]) {
        k.block(s * x, WATER, zz, 11, 9, 15, tw)
        k.block(s * x, WATER + 9, zz, 5.6, h - WATER - 9, 7.6, tw)
        k.block(s * x, h, zz, 7, 2.6, 9, tw)
        for (let y = -10; y < h - 4; y += 12) k.poly([[s * x - 2.8, y, zz + 3.85], [s * x + 2.8, y, zz + 3.85]], 0.22, 'ink')
      }
    })
    for (const [i, y] of [28, 72, 110].entries()) k.when({ t0: t + 0.02 + i * 0.003, t1: t + 0.032 + i * 0.003, grow: [1, 0, 0], pivot: [0, 0, 0] }, () => {
      k.box(-x + 2.8, y, zz - 2.6, 2 * x - 5.6, 6.5, 5.2, tw)
      if (i < 2) { k.beam([-x + 2, y + 7, zz], [x - 2, y + (i ? 37 : 43), zz], 1.5, tw, { edges: true }); k.beam([x - 2, y + 7, zz], [-x + 2, y + (i ? 37 : 43), zz], 1.5, tw, { edges: true }) }
    })
  }
  // Cables draw themselves across the sky, hangers drop from them.
  for (const s of [-1, 1]) {
    const X = s * x, path = (a: V3, b: V3, sag: number, n: number, t: number, d: number) => {
      for (let i = 0; i < n; i++) {
        const P = (q: number): V3 => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - sag * 4 * q * (1 - q), a[2] + (b[2] - a[2]) * q]
        const A = P(i / n), B = P((i + 1) / n), tt = t + (i / n) * d
        k.when({ t0: tt, t1: tt + 0.0025, grow: [1, 1, 1], pivot: A }, () => { k.beam(A, B, 0.95, M.ink); k.line(A, B, 0.9, 'ink') })
        if (i && A[1] > 3) k.when({ t0: tt + 0.004, t1: tt + 0.014, grow: [0, 1, 0], pivot: A }, () => k.line(A, [A[0] - s * 3.6, 0.4, A[2]], 0.26, 'ink'))
      }
    }
    path([X, 2, SHORE + 62], [X, h + 2, z0], 9, 14, 0.236, 0.008)
    path([X, h + 2, z0], [X, h + 2, z1], h - 14, 34, 0.242, 0.014)
    path([X, h + 2, z1], [X, 2, FAR - 62], 9, 14, 0.320, 0.006)
  }
  k.when({ t0: 0.252, t1: 0.26, grow: [0, 1, 0], pivot: [0, h, 0] }, () => { for (const zz of [z0, z1]) for (const s of [-1, 1]) k.beam([s * x, h, zz], [s * x, h + 13, zz], 0.5, M.ink) })
  return dress(k.build('suspension'), { shadow: true })
}

/** The other bank: silhouettes only. */
export function farShore() {
  const k = new Kit(), r = rng(404)
  k.ink = 1
  for (let i = 0; i < 120; i++) {
    const row = Math.floor(i / 40), x = (i % 40 - 19.5) * 40 + r.r(-13, 13)
    if (Math.abs(x) < 26) continue
    const zz = FAR - 22 - row * 60 - r.r(0, 30), g = row * 22 * Math.exp(-(((x + 160) / 420) ** 2)), h = r.r(12, 30) + row * 9 + (Math.abs(x) > 200 && r.chance(0.3) ? r.r(20, 60) : 0)
    const mt = row === 2 ? ghost : r.pick([far, far, M.tower])
    k.when(up(0.196 + r.r(0, 0.012), 0.04, 0), () => {
      const w = r.r(22, 38), d = r.r(18, 28)
      k.block(x, 0, zz, w, g + h, d, mt, { bottom: false })
      if (r.chance(0.4)) k.block(x + r.r(-6, 6), g + h, zz, w * 0.4, r.r(4, 9), d * 0.5, mt)
      if (r.chance(0.6)) k.at(x, 0, zz + d / 2).local(() => windows(k, w, g + h, r, { tone: mt === M.tower ? 'ink' : 'g1', fw: 5, fh: 5.5, fill: 0.5, lit: 0.02 }))
    })
  }
  k.when(up(0.2, 0.04, 0), () => { dome(k, 128, 30, FAR - 150, 34, M.tower); minaret(k, 74, 20, FAR - 120, 132, M.tower); minaret(k, 184, 20, FAR - 120, 132, M.tower) })
  return dress(k.build('far'), {})
}

/** City ferry, its own chunk because it keeps sailing while the visitor holds still. */
export function ferry() {
  const k = new Kit()
  k.when({ t0: 0.3, t1: 0.302 }, () => {
    const hull: Mat = { top: 'g3', lit: 'ink', mid: 'ink', dark: 'ink', under: 'ink', edge: 'g3', w: 0.16 }
    const out: [number, number][] = [[-27, 0], [24, 0], [30, 4.6], [-29, 4.6]]
    k.at(0, 0, -4.5).local(() => k.extrude(out, [], 9, hull, { edges: true, back: true }))
    k.box(-24, 4.6, -4, 44, 3.2, 8, M.paper, { w: 0.14 }); k.box(-20, 7.8, -3.6, 34, 2.8, 7.2, M.paper, { w: 0.14 }); k.box(4, 10.6, -2.4, 8, 2.8, 4.8, M.paper, { w: 0.12 })
    for (let i = 0; i < 13; i++) { k.face([[-22 + i * 3.2, 5.5, 4.05], [-20 + i * 3.2, 5.5, 4.05], [-20 + i * 3.2, 7, 4.05], [-22 + i * 3.2, 7, 4.05]], M.ink, 'ink'); if (i < 10) k.face([[-18 + i * 3.2, 8.5, 3.65], [-16 + i * 3.2, 8.5, 3.65], [-16 + i * 3.2, 9.8, 3.65], [-18 + i * 3.2, 9.8, 3.65]], M.ink, 'ink') }
    k.at(-7, 10.6, 0).local(() => { k.lathe([[1.7, 0], [1.5, 6.5]], 10, M.red); k.lathe([[1.52, 5], [1.5, 6.6], [0, 6.6]], 10, M.ink) })
    k.line([10, 13.4, 0], [10, 20, 0], 0.16)
    for (let i = 0; i < 7; i++) { k.line([-30 - i * 9, 0.3, -5 - i * 2.4], [-37 - i * 9, 0.3, -6.6 - i * 2.4], 0.4, 'bone'); k.line([-30 - i * 9, 0.3, 5 + i * 2.4], [-37 - i * 9, 0.3, 6.6 + i * 2.4], 0.4, 'bone') }
  })
  return dress(k.build('ferry'))
}
