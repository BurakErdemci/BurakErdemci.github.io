import { Attack, stand } from './attack'
import { Hello, RAGE, Rage, SWEET, stamped } from './rage'
import * as THREE from 'three'
import { Kit, M, env, type Mat, type Tone, type V2, type V3 } from '../../core/kit'
import { LAW } from '../../core/law'
import { U, dress } from '../../core/materials'
import { clamp, mix, rng, span } from '../../core/rand'
import { text, textWidth } from '../../core/text'
import { toWorld } from '../../world/site'
import { BUBBLE, C, GIRL, MONITOR, Z, crackZ, spring } from './score'
import { ROADW, beside, make, person, toward } from './sets'
import { BONES, clock, cutout, ghost } from './stuff'

/**
 * You're Absolutely Wrong: one city, two skins. Every set here comes as a pair, sweet and wrong, with the same outline
 * and on the same spot; what is under the shell must have stood there all along.
 */
type Skin = 0 | 1
const make0 = (name: string, fn: (k: Kit) => void) => make(name, fn, 0)

/* ---------------------------------------------------------------- the town */
const wall: Mat = { top: 'g3', lit: 'g1', mid: 'g1', dark: 'g1', under: 'ink', edge: 'g1', w: 0.2 }
/** A gabled house whose front looks back down the road. `s` is the side its long wall shows to the road. */
function cot(k: Kit, r: ReturnType<typeof rng>, x: number, z: number, w: number, h: number, d: number, s: number, lit: number) {
  const g = d * 0.42, c = z + d / 2, o = 1.4, front: Tone = r.pick(['g2', 'g2', 'g2', 'acc'] as const), e = h - o * 0.84, a = x - o, b = x + w + o
  k.box(x, 0, z, w, h, d, wall, { bottom: false, edges: false })
  toward(k, x - 0.06, 0, z, d, h, front); k.face([[x - 0.06, h, z], [x - 0.06, h, z + d], [x - 0.06, h + g, c]], M.ink, front)
  k.face([[a, e, z + d + o], [b, e, z + d + o], [b, h + g, c], [a, h + g, c]], M.ink, 'g3'); k.face([[b, e, z - o], [a, e, z - o], [a, h + g, c], [b, h + g, c]], M.ink, 'g3')
  k.poly([[a, e, z - o], [a, h + g, c], [a, e, z + d + o]], 0.42, 'g1'); k.line([a, h + g, c], [b, h + g, c], 0.3, 'g1')
  const q = s > 0 ? z + d + o : z - o; k.line([a, e, q], [b, e, q], 0.3, 'g1')
  for (const v of [z, z + d]) k.line([x - 0.1, 0, v], [x - 0.1, h, v], 0.24, 'g1')
  const pane = (y: number, v: number, sw: number, sh: number) => { toward(k, x - 0.14, y, v, sw, sh, r.chance(lit) ? 'bone' : 'ink'); k.poly([[x - 0.18, y, v], [x - 0.18, y, v + sw], [x - 0.18, y + sh, v + sw], [x - 0.18, y + sh, v]], 0.16, 'g1', true); if (!env.lite) k.line([x - 0.18, y, v + sw / 2], [x - 0.18, y + sh, v + sw / 2], 0.12, 'ink') }
  const n = Math.max(2, Math.round(d / 6.5)), m = Math.max(1, Math.floor((h - 1) / 6)), gz = d / n
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) pane(h - 5 - j * 6, z + (i + 0.5) * gz - 1.6, 3.2, 3.6)
  pane(h + g * 0.22, c - 1.3, 2.6, 2.8)
  if (!env.lite) for (let i = 0; i < Math.round(w / 6); i++) beside(k, x + 2 + i * 6, h - 5.4, s > 0 ? z + d + 0.08 : z - 0.08, 3, 3.6, r.chance(lit) ? 'bone' : 'ink', s)
  if (r.chance(0.5)) k.box(x + w * 0.5, h + g * 0.3, c + d * 0.2, 2.4, g * 0.75, 2.4, wall)
}
/** Shared by both skins: only the tones are read differently. */
export function town() {
  return make0('town', (k) => {
    const r = rng(48)
    for (const s of [-1, 1]) {
      const put = (x: number, off: number, w: number, h: number, d: number, lit: number) => cot(k, r, x, s < 0 ? Z - off - d : Z + off, w, h, d, s < 0 ? 1 : -1, lit)
      for (let x = 862; x < 1128; x += 27) put(x, 35 + r.r(0, 3), 21, r.r(8.5, 12.5), r.r(18, 22), 0.5)
      for (let x = 870; x < 1128; x += 33) put(x, 70 + r.r(0, 6), 25, r.r(13, 18), r.r(22, 28), 0.4)
      for (let i = 0; i < 6; i++) put(912 + i * 34 + r.r(-8, 8), 112 + (i % 3) * 34 + r.r(-5, 5), 26, r.r(17, 27), r.r(24, 30), 0.35)
    }
  })
}

/* ---------------------------------------------------------------- what stands on it, in pairs */
const disc = (r: number, n: number, x = 0, y = 0): V2[] => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 6.28319) * r, y + Math.sin((i / n) * 6.28319) * r])
const heart = (s: number, x = 0, y = 0): V2[] => Array.from({ length: 22 }, (_, i) => { const t = (i / 22) * 6.28319; return [x + s * 0.0625 * 16 * Math.sin(t) ** 3, y + s * 0.0625 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))] })
const spark = (s: number, x = 0, y = 0, k = 0.24): V2[] => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.28319, r = i % 2 ? s * k : s; return [x + Math.sin(a) * r, y + Math.cos(a) * r] })
const round = (x0: number, y0: number, x1: number, y1: number, r: number): V2[] => [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 1], [x0 + r, y0 + r, 2], [x1 - r, y0 + r, 3]].flatMap(([x, y, q]) => Array.from({ length: 6 }, (_, i) => { const a = (q + i / 5) * 1.5708; return [x + Math.cos(a) * r, y + Math.sin(a) * r] as V2 }))
/** Flat outline facing back down the road, in metres from the centre of the road. */
const flat = (k: Kit, x: number, o: V2[], front: Tone, edge: Tone = 'ink', w = 0.34, depth = 0.5) => k.at(x, 0, Z, -Math.PI / 2).local(() => k.extrude(o, [], depth, { ...M.ink, top: front, lit: front, mid: front, dark: front, under: front }, { front, edges: true, w, edgeTone: edge }))

/** A desktop window that has moved to a roof. Sweet: its picture. Wrong: the same window, hung over, with the picture torn. */
function roofWindow(k: Kit, x: number, z: number, y: number, w: number, h: number, i: number, skin: Skin) {
  for (const q of [-0.3, 0.3]) k.beam([x + 1, y - 7, Z + z + q * w], [x + 1, y + 1, Z + z + q * w], 0.6, { ...M.ink, dark: skin ? 'ink' : 'g3', edge: 'ink' }, { edges: true })
  k.at(x, y, Z + z, -Math.PI / 2, 0, skin ? [0.1, -0.07, -0.12][i % 3] : 0).local(() => {
    const plate = (o: V2[], t: Tone, d: number, e: Tone = 'ink', lw = 0.26) => k.extrude(o, [], d, { ...M.ink, top: t, lit: t, mid: t, dark: t, under: t }, { front: t, edges: true, w: lw, edgeTone: e })
    plate(round(-w / 2, 0, w / 2, h, skin ? 0.1 : 0.9), skin ? 'ink' : 'bone', 0.5, skin ? 'bone' : 'ink'); plate(round(-w / 2, h - 2.4, w / 2, h, skin ? 0.1 : 0.8), skin ? 'red' : 'g1', 0.6, skin ? 'bone' : 'ink')
    for (let q = 0; q < 3; q++) plate(disc(0.55, 8, w / 2 - 1.6 - q * 1.7, h - 1.2), skin ? 'ink' : (['red', 'acc', 'ink'] as const)[q], 0.7, 'ink', 0.12)
    const cy = (h - 2.4) / 2
    if (skin) for (let q = 0; q < 6; q++) { const r = rng(i * 7 + q), a = -w / 2 + 1 + r.r(0, w * 0.35), b = a + r.r(w * 0.25, w * 0.6), v = 0.9 + q * (h - 4.2) / 6; k.face([[a, v, 0.62], [Math.min(b, w / 2 - 0.8), v, 0.62], [Math.min(b, w / 2 - 0.8) - 0.8, v + (h - 4.2) / 9, 0.62], [a + 0.8, v + (h - 4.2) / 9, 0.62]], M.ink, q % 3 ? 'red' : 'bone') }
    else plate(i % 3 === 0 ? heart(h * 0.27, 0, cy + 0.2) : i % 3 === 1 ? spark(h * 0.33, 0, cy, 0.42) : [[-3, cy - 2], [3, cy - 2], [3, cy + 1.6], [0.4, cy + 1.6], [-0.3, cy + 2.4], [-3, cy + 2.4]], i % 3 === 0 ? 'red' : 'acc', 0.75)
  })
}
/** Speech bubble at her shoulder. She has nothing but dots to say, and then she has. */
const bubble = (skin: Skin): V2[] => {
  const b = BUBBLE
  if (!skin) { const o = round(b.z0, b.y0, b.z1, b.y1, 5); return [...o.slice(0, 12), [b.z0, b.y1 - 6], [b.z0 - 9, b.y1 - 7.5], [b.z0, b.y1 - 12.5], ...o.slice(12)] }
  const r = rng(5), o: V2[] = [], side = (ax: number, ay: number, bx: number, by: number, n: number) => { for (let i = 0; i < n; i++) { const t = i / n, l = Math.hypot(bx - ax, by - ay), nx = (by - ay) / l, ny = -(bx - ax) / l, j = i % 2 ? r.r(1.2, 3.6) : -0.3; o.push([mix(ax, bx, t + (i % 2 ? r.r(-0.2, 0.2) / n : 0)) + nx * j, mix(ay, by, t) + ny * j]) } }
  side(b.z0, b.y0, b.z1, b.y0, 14); side(b.z1, b.y0, b.z1, b.y1, 6); side(b.z1, b.y1, b.z0, b.y1, 14); o.push([b.z0, b.y1], [b.z0 + 1.4, b.y1 - 5], [b.z0 - 11, b.y1 - 7], [b.z0 - 0.4, b.y1 - 13]); o.push([b.z0, b.y0 + 4]); return o
}
/** Everything of one skin that stands still: screen frame, windows and signs on the roofs. */
export function dressing(skin: Skin) {
  return make0(skin ? 'wrong' : 'sweet', (k) => {
    const m = MONITOR, spots: [number, number, number, number, number][] = [[957, -78, 25, 14, 10.5], [1034, 47, 20, 13, 9.5], [1030, -46, 21, 14, 10], [957, 82, 25, 15, 11], [1090, -40, 24, 15, 11], [1086, 62, 26, 15, 11]]
    spots.forEach(([x, z, y, w, h], i) => roofWindow(k, x, z, y, w, h, i, skin))
    // The screen the clip runs on: a window with a title bar, on two posts.
    const e = 1.6, o = round(m.z - m.w / 2 - e, m.y - m.h / 2 - e, m.z + m.w / 2 + e, m.y + m.h / 2 + 4.4, skin ? 0.1 : 1.8)
    for (const s of [-1, 1]) k.beam([m.x + 2, 0, Z + m.z + s * m.w * 0.34], [m.x + 2, m.y, Z + m.z + s * m.w * 0.34], 1.3, { ...M.ink, dark: skin ? 'ink' : 'g3', lit: 'g1', mid: 'g1', edge: skin ? 'bone' : 'ink', w: 0.2 }, { edges: true })
    flat(k, m.x + 0.8, o, skin ? 'ink' : 'g1', skin ? 'bone' : 'ink', 0.5, 0.6)
    for (let q = 0; q < 3; q++) flat(k, m.x + 0.2, disc(0.95, 12, m.z + m.w / 2 - 1.2 - q * 3.1, m.y + m.h / 2 + 2.1), skin ? 'red' : (['red', 'acc', 'ink'] as const)[q], 'ink', 0.2, 0.2)
    if (skin) return
    // Folders and a pointer: a tidy desk.
    for (const [x, z, y, s, t] of [[1062, 40, 22, 1.4, 'acc'], [1064, -58, 25, 1.4, 'red'], [1050, 66, 24, 1.4, 'ink']] as [number, number, number, number, Tone][]) flat(k, x, ([[-3.4, 0], [3.4, 0], [3.4, 4.6], [0.2, 4.6], [-0.6, 5.7], [-3.4, 5.7]] as V2[]).map(([a, b]) => [z + a * s, y + b * s]), t)
    for (let x = 896; x < 980; x += 27) for (const s of [-1, 1]) { const z = s * (ROADW + 19.5); k.beam([x, 0, Z + z], [x, 5, Z + z], 0.7, { ...M.ink, dark: 'g3', edge: 'ink' }, { edges: true }); flat(k, x - 0.4, disc(3.4, 18, z, 7.4), 'ink', 'ink', 0.3) }
  })
}
/** Her bubble is a set of its own: a tall window sets the words at its foot and has no bubble at all. */
export function speech(skin: Skin) {
  return make0(skin ? 'shout' : 'dots', (k) => {
    const b = bubble(skin)
    if (skin) flat(k, BUBBLE.x + 1, b.map(([a, c]) => [a + 1.3, c - 1.5]), 'red', 'red', 0.2)
    flat(k, BUBBLE.x, b, skin ? 'ink' : 'bone', skin ? 'bone' : 'ink', 0.55)
    if (!skin) for (const q of [-1, 0, 1]) flat(k, BUBBLE.x - 0.8, disc(2.5, 16, (BUBBLE.z0 + BUBBLE.z1) / 2 + q * 8.6, (BUBBLE.y0 + BUBBLE.y1) / 2), (['red', 'acc', 'ink'] as const)[q + 1], 'ink', 0.3)
  })
}
const STARS = '******'
/** The line the clip is named after, cut by her in the middle. Under RIGHT there was always the other word. */
export function title(skin: Skin, tall: boolean) {
  return make0(`title${skin}${tall ? 't' : ''}`, (k) => {
    const X = GIRL.x + 9, put = (s: string, cap: number, x: number, y: number, align: number, face: Tone, back: Tone, edge: Tone, turn = 0) => k.lettering(() => k.at(X, y, Z + x, -Math.PI / 2, 0, turn).local(() => {
      const d = cap * 0.07; k.at(d, -d, -1).local(() => text(k, s, 'anton', cap, 0, 0, { ...M.ink, dark: back, lit: back, mid: back }, { align, track: 0.03, depth: 0.4, front: back }))
      text(k, s, 'anton', cap, 0, 0, { ...M.ink, dark: back, lit: back, mid: back }, { align, track: 0.03, depth: 0.8, front: face, edges: true, w: 0.3, edgeTone: edge })
    }))
    /** Seven letters nobody has to read: one, then stars as high as capitals. */
    const curse = (cap: number, x: number, y: number, turn = 0) => {
      const w = textWidth('F', 'anton', cap, 0.03), g = cap * 0.47; put('F', cap, x, y, 0, 'bone', 'ink', 'ink', turn)
      k.lettering(() => [...STARS].forEach((_, i) => { const px = x + w + g * (i + 0.62), py = y + Math.sin(turn) * (px - x) + cap * 0.5; for (const [t, dx, dz] of [['ink', cap * 0.06, 0.4], ['bone', 0, -0.4]] as [Tone, number, number][]) flat(k, X + dz, burst(cap * 0.27, px + dx, py - dx, i * 0.4), t, 'ink', 0.3) }))
      return w + g * 6.3
    }
    const curseW = (cap: number) => textWidth('F', 'anton', cap, 0.03) + cap * 0.47 * 6.3
    if (tall) {
      const c1 = 12.4, c2 = skin ? 13.4 : 17
      put("YOU'RE ABSOLUTELY", c1, 0, 130.5, 0.5, skin ? 'bone' : 'red', skin ? 'ink' : 'bone', skin ? 'ink' : 'ink')
      if (!skin) { put('RIGHT', c2, 0, 109.5, 0.5, 'red', 'bone', 'ink'); return }
      const w = curseW(c2) + 4 + textWidth('WRONG!!!', 'anton', c2, 0.03); curse(c2, -w / 2, 111.5); put('WRONG!!!', c2, w / 2, 111.5, 1, 'bone', 'ink', 'ink')
      return
    }
    put("YOU'RE", 16, -20, 82.5, 1, skin ? 'bone' : 'red', skin ? 'ink' : 'bone', 'ink'); put('ABSOLUTELY', 16, 20, 82.5, 0, skin ? 'bone' : 'red', skin ? 'ink' : 'bone', 'ink')
    if (!skin) { put('RIGHT', 18.5, 25, 59.5, 0, 'red', 'bone', 'ink'); flat(k, X - 1, heart(5.8, 79, 69), 'red', 'ink', 0.3); for (const [x, y, s] of [[-36, 69, 6.4], [-51, 74, 3.4], [-56, 65, 4.6]]) flat(k, X - 1, spark(s, x, y), 'acc', 'ink', 0.24); return }
    const cap = 19; curse(cap, -25 - curseW(cap), 58.5, 0.02); put('WRONG!!!', cap, 25, 58.5, 0, 'bone', 'ink', 'ink', 0.02)
  })
}
/** Six points, cut with a knife. */
const burst = (s: number, x: number, y: number, a: number): V2[] => Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * 6.28319 + a * 0.3, r = i % 2 ? s * 0.4 : s; return [x + Math.sin(t) * r, y + Math.cos(t) * r] })
/** The one word that may be shouted. It lands with the drop and goes down with the shell. */
export function enough(tall: boolean) {
  const k = new Kit(), cap = tall ? 10.4 : 14.6
  k.at(0, 0, 0, Math.PI, 0, 0.03).lettering(() => {
    k.at(cap * 0.06, -cap * 0.06, -0.7).local(() => text(k, 'ENOUGH', 'anton', cap, 0, 0, { ...M.ink, dark: 'red' }, { align: 0.5, track: 0.02, depth: 0.3, front: 'red' }))
    text(k, 'ENOUGH', 'anton', cap, 0, 0, { ...M.ink, dark: 'ink' }, { align: 0.5, track: 0.02, depth: 0.7, front: 'bone', edges: true, w: 0.3, edgeTone: 'ink' })
  })
  k.pop(); return dress(k.build('enough'))
}

/** People along the road: first in two neat rows with one hand up, then the way people are. */
export function people(skin: Skin, half: 0 | 1) {
  return make0(`people${skin}${half}`, (k) => {
    const r = rng(810 + half)
    for (let x = 886 + half * 4.5; x < 986; x += env.lite ? 12 : 9) for (const s of [-1, 1]) for (const row of [0, 1]) {
      if (row && x < 900) continue
      if (skin) { const e = r.chance(0.16); person(k, x + r.r(-1, 1), Z + s * (ROADW + 4.6 + row * 6.4 + r.r(-0.6, 0.6)), r.r(0.95, 1.2), r.pick([1, 2, 3, 3]), e ? 'acc' : 'ink', e ? 'ink' : 'bone') }
      else person(k, x, Z + s * (ROADW + 4.6 + row * 6.4), 1.02, 0, (['g3', 'acc', 'ink', 'bone', 'red'] as const)[r.i(0, 4)], 'ink')
    }
  })
}
/** The crack that stays when the shell is gone. From her feet it runs both ways; onward it learns to jump in steps, as a border does. */
export function crack() {
  return make0('crack', (k) => {
    const r = rng(77), Y = 0.56, strip = (P: V2[], w: number[], t: Tone, y: number) => { for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; k.face([[a[0] - nx * w[i - 1], y, Z + a[1] - nz * w[i - 1]], [a[0] + nx * w[i - 1], y, Z + a[1] + nz * w[i - 1]], [b[0] + nx * w[i], y, Z + b[1] + nz * w[i]], [b[0] - nx * w[i], y, Z + b[1] - nz * w[i]]], M.ink, t); k.face([[b[0] + nx * w[i], y, Z + b[1] + nz * w[i]], [b[0] - nx * w[i], y, Z + b[1] - nz * w[i]], [b[0] - nx * w[i] * 0.2 + w[i] * 0.5, y, Z + b[1]]], M.ink, t) } }
    const main: V2[] = [], w: number[] = []
    for (let x = 839; x <= GIRL.x + 58; x += 7) { main.push([x, crackZ(x)]); w.push(r.r(0.55, 1.25) * clamp((x - 831) / 40, 0.3, 1)) }
    // Steps, wider and wider apart, until they are the bars of a diff.
    for (let x = GIRL.x + 64, s = 1, n = 9; x < 1290; x += n, n = Math.min(14, n + 1), s = -s) { main.push([x, s * r.r(0.5, 1.9)], [x + n - 0.2, main[main.length - 1][1] * 0 + s * 1.2]); w.push(0.9, 0.9) }
    strip(main, w.map((v) => v + 0.7), 'ink', Y); strip(main, w, 'red', Y + 0.06)
    for (let i = 2; i < 16; i++) { const [x, z] = main[i], s = i % 2 ? 1 : -1, P: V2[] = [[x, z], [x - r.r(2, 5), z + s * r.r(2, 4)], [x - r.r(5, 11), z + s * r.r(5, 9)]]; strip(P, [0.7, 0.5, 0.06], 'ink', Y); strip(P, [0.4, 0.22, 0.02], 'red', Y + 0.05) }
  })
}

/** What she leaves: the same crack, swollen. Every length of it opens when the ink gets there, first under her, then back to him and far ahead. */
export function flood() {
  return make0('flood', (k) => {
    const r = rng(78), P: V2[] = [], W: number[] = [], [t0, t1] = C.w.run
    for (let x = 839; x <= GIRL.x + 58; x += 7) { P.push([x, crackZ(x) * 1.5]); W.push(r.r(1.7, 3.1) * (1 + 0.9 * Math.exp(-(((x - GIRL.x) / 16) ** 2)))) }
    // Ahead it learns to jump from side to side, as the border of a diff does; it ends at the foot of the wall it is going to split.
    for (let x = GIRL.x + 64, s = 1, n = 9; x < 1292; x += n, n = Math.min(15, n + 1), s = -s) { P.push([x, s * r.r(1.2, 2.3)], [x + n - 0.3, s * r.r(1.2, 2.3)]); W.push(1.9, 1.9) }
    const when = (x: number) => (x < GIRL.x ? t0 + ((GIRL.x - x) / 150) * 0.0055 : t0 + ((x - GIRL.x) / 300) * (t1 - t0 - 0.004))
    for (const [grow, tone, y] of [[0.95, 'ink', 0.66], [0, 'red', 0.74]] as [number, Tone, number][]) for (let i = 1; i < P.length; i++) {
      const [a, b] = [P[i - 1], P[i]], u = W[i - 1] + grow, v = W[i] + grow, step = b[0] - a[0] < 1, c = (a[1] + b[1]) / 2, t = when((a[0] + b[0]) / 2)
      k.when({ t0: t, t1: t + 0.0042, grow: [1, 0, 0], pivot: toWorld(0, 0, Z + c) }, () => {
        if (step) k.face([[a[0] - 0.6, y, Z + Math.max(a[1], b[1]) + u], [b[0] + 0.6, y, Z + Math.max(a[1], b[1]) + v], [b[0] + 0.6, y, Z + Math.min(a[1], b[1]) - v], [a[0] - 0.6, y, Z + Math.min(a[1], b[1]) - u]], M.ink, tone)
        else k.face([[a[0], y, Z + a[1] + u], [b[0], y, Z + b[1] + v], [b[0], y, Z + b[1] - v], [a[0], y, Z + a[1] - u]], M.ink, tone)
      })
      // Thrown to the side where it breaks through.
      if (!step && tone === 'ink' && r.chance(0.55)) { const s = r.chance(0.5) ? 1 : -1, x = a[0] + 2, z = a[1] + s * u * 0.7, l = r.r(3, 7.5); k.when({ t0: t + 0.0014, t1: t + 0.0052, grow: [1, 0, 1], pivot: toWorld(x, 0, Z + z) }, () => k.face(s > 0 ? [[x, y - 0.02, Z + z], [x - l * 0.5, y - 0.02, Z + z + l], [x + 3.4, y - 0.02, Z + z]] : [[x + 3.4, y - 0.02, Z + z], [x - l * 0.5, y - 0.02, Z + z - l], [x, y - 0.02, Z + z]], M.ink, tone)) }
    }
  })
}

/* ---------------------------------------------------------------- she */
/** Where the closed eyes go: x0, y0, x1, y1 of the figure's own picture. Written by tools/art/klip.py pair. */
const SHUT = [0.38374, 0.12274, 0.60964, 0.18439]
/** Pieces of the shell that stay on her: half a face, and a shoe. In her picture, y down. */
const KEPT: V2[][] = [
  [[0.375, 0.042], [0.505, 0.022], [0.482, 0.095], [0.515, 0.142], [0.487, 0.182], [0.512, 0.214], [0.4, 0.232], [0.255, 0.212], [0.27, 0.11]],
  [[0.54, 0.865], [0.665, 0.88], [0.655, 0.975], [0.56, 0.955]],
]
export class Girl {
  readonly group = new THREE.Group(); readonly u; private kept: { m: THREE.Mesh; u: { uGo: { value: number }; uI: { value: number } } }[] = []
  readonly attack=new Attack()
  private arm; private rage; private hello; private body
  constructor(sweet: THREE.Texture, wrong: THREE.Texture, shut: THREE.Texture, reach: THREE.Texture, poses: Record<string, THREE.Texture>) {
    const im = sweet.image as ImageBitmap, h = GIRL.h, w = (h * im.width) / im.height
    this.u = { uLand: { value: new THREE.Vector3(0, 1, 0) }, uMotion:{value:this.attack.motion},uHair:{value:this.attack.hair},uFace:{value:this.attack.face},uReach:{value:reach},uSweet: { value: sweet }, uWrong: { value: wrong }, uShut: { value: shut }, uSkin: LAW.uSkin, uBlink: { value: 0 }, uNod: { value: 0 }, uFire: { value: 1 }, uPour: { value: 0 }, uAt: { value: new THREE.Vector3(...toWorld(GIRL.x, 0.4, Z)) }, uSize: { value: new THREE.Vector2(w, h) }, uTime: clock, uXray: ghost, uGate: { value: new THREE.Vector4(-1e6, -1e6, 1e6, 1e6) } }
    // Head turns about the neck, hair ends drift. Both skins and every kept piece use the same bend, so nothing ever comes apart by itself.
    const over = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor } as const
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 48, 80).translate(0.5, 0.5, 0), new THREE.ShaderMaterial({
      ...over, uniforms: this.u, vertexShader: `varying vec2 vUv; ${stand} void main() { vUv = vec2(position.x, 1.0 - position.y); gl_Position = projectionMatrix * viewMatrix * vec4(stand(vUv), 1.0); }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uSweet, uWrong, uShut,uReach; uniform vec4 uFace; uniform vec2 uSize; uniform float uSkin, uBlink, uFire, uPour; ${BONES}
        float hs(float n) { return fract(sin(n * 91.17) * 4371.3); }
        vec4 at(vec2 q) {
          if(uFace.y>=0. && q.y>.266 && q.y<.61 && q.x>.63+.084*smoothstep(.324,.459,q.y))return vec4(0.);
          return uSkin<1.5?texture2D(uSweet,q):texture2D(uWrong,q);
        }
        /** Ink: from the top down she is one black plane, and every upright stroke of her runs down into one narrow mouth between her feet. */
        void pour() {
          // The level is given, not derived: between two strokes the picture jumps, and there a derived one would draw a dotted seam.
          vec2 px = fwidth(vUv) * vec2(textureSize(uWrong, 0)); float lod = max(0.0, log2(max(px.x, px.y)) - 0.3);
          float h = 0.9808 - vUv.y, run = smoothstep(0.12, 1.0, uPour), pull = smoothstep(0.06, 0.6, uPour);
          float mouth = mix(1.0, mix(0.02, 1.0, smoothstep(0.0, 0.5, h * (1.0 + 1.1 * run))), pull), x = (vUv.x - 0.4953) / mouth; if (abs(x) > 0.5) discard;
          float c = x * 17.0, i = floor(c), spike = 1.0 - abs(fract(c) - 0.5) * 2.0;
          float s = h + run * run * 1.22 + run * (hs(i) * 0.34 - 0.1 - 0.17 * spike); s = max(s, h); if (s > 0.975) discard;
          vec2 q = vec2(x + 0.4953, 0.9808 - s); vec4 t = textureLod(uWrong, q, lod);
          bool ink = 0.97 - s < uPour * 4.2 + (hs(i + 9.0) - 0.5) * 0.16 - 0.08;
          if (ink) { float a = smoothstep(0.35, 0.65, t.a); t = vec4(vec3(0.0392) * a, a); }
          if (t.a < 0.01) discard;
          if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a;
          gl_FragColor = t;
        }
        void main() {
          if (uSkin > 1.5 && uPour > 0.0) { pour(); return; }
          vec4 t = at(vUv);
          vec2 e = (vUv - vec2(${SHUT[0]}, ${SHUT[1]})) / vec2(${SHUT[2] - SHUT[0]}, ${SHUT[3] - SHUT[1]});
          vec2 l = vUv - vec2(vUv.x < 0.5 ? 0.4431 : 0.5517, vUv.x < 0.5 ? 0.1737 : 0.167); l.y *= uSize.y / uSize.x; float eye = length(l);
          if (uSkin < 0.5) {
            // Before the sweet city came: only two eyes in the dark.
            float d = (1.0 - smoothstep(0.02, 0.022, eye)) * uFire; if (d < 0.01) discard; gl_FragColor = vec4(vec3(0.91, 0.0, 0.11) * d, d); if (uXray > 0.5) discard; return;
          }
          if (uSkin < 1.5 && uBlink > 0.5 && all(greaterThan(e, vec2(0.0))) && all(lessThan(e, vec2(1.0)))) t = texture2D(uShut, e);
          // The dark picture brings its white edge along (tools/art/poses.py).
          if (uSkin < 1.5 && t.a < 0.99) { float o = 0.0; for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; o = max(o, at(vUv + vec2(cos(a), sin(a)) * 0.62 / uSize).a); } t += vec4(1.0) * smoothstep(0.3, 0.7, o) * (1.0 - t.a); }
          if (t.a < 0.01) discard;
          if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a;
          gl_FragColor = t;
        }`,
    }))
    m.frustumCulled = false; m.renderOrder = 5; this.group.add(m); this.body = m
    const pick = (names: readonly string[]) => Object.fromEntries(names.map((n) => [n, poses[n]]))
    this.rage = new Rage(pick(RAGE)); this.hello = new Hello(pick(SWEET)); this.group.add(this.rage.figure.group, this.hello.figure.group)
    // Before the hit the cracks paint over the fingers. After it the same palm
    // occludes even shards whose depth has moved in front of the torso.
    this.arm=new THREE.Mesh(new THREE.PlaneGeometry(1,1,12,16),new THREE.ShaderMaterial({
      ...over,depthTest:false,uniforms:this.u,
      vertexShader: /* glsl */ `varying vec2 vUv; ${stand}
        void main(){
          vec2 q=vec2(position.x+.5,.5-position.y);vUv=q;
          vec2 pt=vec2(300.,165.)+q*vec2(280.,360.);
          vec2 d=pt-vec2(409.,340.);
          float a=uHair.w*smoothstep(0.,80.,-d.y);
          pt+=mat2(cos(a)-1.,sin(a),-sin(a),cos(a)-1.)*d;
          gl_Position=projectionMatrix*viewMatrix*vec4(stand(pt/vec2(529.,884.)),1.);
        }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform vec4 uHair,uFace;uniform float uSkin;uniform sampler2D uReach;${BONES}
        void main(){
          vec2 uv=(vec2(560.*uHair.z,uSkin>1.5?720.:0.)+vUv*vec2(560.,720.))/vec2(2240.,1640.);
          vec4 t=texture2D(uReach,uv);
          if(t.a<.01 && uSkin<1.5)discard;
          // Only the inked palm crosses the glass. The sleeve stays behind the chips.
          if (uSkin>1.5 && uHair.z==2.) {
            if(vUv.x + vUv.y*.23 < .41*uFace.z) discard;
            if(vUv.x>.215 && t.g>.49 && t.b>.42) {
              float highlight=smoothstep(.085,.19,t.r-t.g);
              t.rgb=mix(vec3(.129,.07,.102)*t.a,vec3(1.,.115,.096)*t.a,highlight);
            }
          }
          if(t.a<.96) {
            vec2 edge=vec2(3.)/vec2(2240.,1640.);
            float e=max(max(texture2D(uReach,uv+vec2(edge.x,0.)).a,texture2D(uReach,uv-vec2(edge.x,0.)).a),
              max(texture2D(uReach,uv+vec2(0.,edge.y)).a,texture2D(uReach,uv-vec2(0.,edge.y)).a));
            t+=vec4(1.,.93,.88,1.)*smoothstep(.3,.8,e)*(1.-t.a);
          }
          if(t.a<.02)discard;
          if(uXray>.5)t.rgb=bones(t.rgb,t.a)*t.a;
          gl_FragColor=t;
        }`,
    }))
    this.arm.frustumCulled=false; this.arm.renderOrder=5.42
    this.group.add(this.arm)
    KEPT.forEach((o, i) => {
      const cx = o.reduce((s, q) => s + q[0], 0) / o.length, cy = o.reduce((s, q) => s + q[1], 0) / o.length, idx = THREE.ShapeUtils.triangulateShape(o.map((q) => new THREE.Vector2(...q)), []), g = new THREE.BufferGeometry(), uv: number[] = []
      const push = (list: V2[]) => list.forEach((q) => uv.push(q[0], q[1]))
      // Cut fine enough to follow her neck.
      const cutUp = (a: V2, b: V2, c: V2, n: number): void => { if (!n) return push([a, b, c]); const h = (p: V2, q: V2): V2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], x = h(a, b), y = h(b, c), z = h(c, a); cutUp(a, x, z, n - 1); cutUp(x, b, y, n - 1); cutUp(z, y, c, n - 1); cutUp(x, y, z, n - 1) }
      for (const [a, b, c] of idx) cutUp(o[a], o[b], o[c], i ? 0 : 3)
      g.setAttribute('position', new THREE.Float32BufferAttribute(uv.flatMap((_, j) => (j % 2 ? [] : [uv[j], uv[j + 1], 0])), 3))
      const u = { ...this.u, uGo: { value: 0 }, uI: { value: i }, uC: { value: new THREE.Vector2(cx, cy) }, uE: { value: o.map((q) => new THREE.Vector2(...q)) } }
      const p = new THREE.Mesh(g, new THREE.ShaderMaterial({
        ...over, uniforms: u, vertexShader: `varying vec2 vUv; uniform float uGo, uI; uniform vec2 uC; ${stand} void main() { vUv = position.xy;
          vec3 c = stand(uC), w = stand(vUv) - c; float a = uGo * uGo * (uI < 0.5 ? 1.5 : -2.2), s = sin(a), k = cos(a), b = uGo * 1.3; w = vec3(k * w.x - s * w.y, s * w.x + k * w.y, 0.0); w = vec3(w.x, w.y * cos(b), w.y * sin(b));
          w += c + vec3((uI - 0.6) * 9.0 * uGo, -160.0 * uGo * uGo, -1.0 - 26.0 * uGo); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
        fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uSweet, uShut; uniform vec2 uSize, uE[${o.length}]; uniform float uBlink; ${BONES}
          void main() {
            vec4 t = texture2D(uSweet, vUv); vec2 e = (vUv - vec2(${SHUT[0]}, ${SHUT[1]})) / vec2(${SHUT[2] - SHUT[0]}, ${SHUT[3] - SHUT[1]});
            if (uBlink > 0.5 && all(greaterThan(e, vec2(0.0))) && all(lessThan(e, vec2(1.0)))) t = texture2D(uShut, e);
            // What was behind her comes along on the piece: sky, in one flat tone.
            t.rgb += vec3(0.89, 0.8, 1.0) * (1.0 - t.a);
            float d = 1e3; vec2 p = vUv * uSize; for (int i = 0; i < ${o.length}; i++) { vec2 a = uE[i] * uSize, b = uE[i == ${o.length - 1} ? 0 : i + 1] * uSize, r = b - a; d = min(d, length(p - a - r * clamp(dot(p - a, r) / dot(r, r), 0.0, 1.0))); }
            float f = fwidth(d); t.rgb = mix(vec3(1.0), t.rgb, clamp((d - 0.42) / f, 0.0, 1.0)); t.rgb = mix(vec3(0.0392), t.rgb, clamp((d - 0.12) / f, 0.0, 1.0));
            if (uXray > 0.5) t.rgb = bones(t.rgb, 1.0);
            gl_FragColor = vec4(t.rgb, 1.0);
          }`,
      }))
      p.frustumCulled = false; p.renderOrder = 5.05 + i * 0.01; this.group.add(p); this.kept.push({ m: p, u })
    })
  }
  xray(on: boolean) {
    this.rage.figure.xray(on); this.hello.figure.xray(on)
    for (const mesh of this.group.children.filter((o) => (o as THREE.Mesh).isMesh) as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[]) {
      mesh.material.blendDstAlpha = on ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor
    }
  }
  get ink() { return this.rage.ink.m }
  /** Seconds since she stamped; long ago when she is not performing. */
  get since() { return this.attack.acting ? stamped(this.attack.second) : 99 }
  update(p: number, time: number, second:number|null, still:boolean, exposure:boolean) {
    const w = C.w, dark = p < w.law[1], calm = p >= w.crack[0]
    // A blink every few seconds, and never while the glass is cracking.
    this.u.uBlink.value = !calm && (time % 3.7 > 3.56 || time % 9.1 > 8.98) ? 1 : p > w.break[1] && time % 5.3 > 5.17 ? 1 : 0
    const open = !still && !exposure && p >= 1.557 && p < w.pour[0] - .0016; this.attack.acting = open
    this.attack.pose(p,time,second,still,exposure)
    this.u.uNod.value=this.attack.angle
    this.arm.visible=this.attack.hair.z>=0
    this.u.uFire.value = dark ? span(p, w.on, w.on + 0.004) * (time % 2.9 > 2.8 ? 0 : 1) : 0.5 + 0.5 * Math.sin(time * 5)
    this.u.uPour.value = span(p, ...w.pour)
    this.kept.forEach((k, i) => { k.u.uGo.value = span(p, w.pour[0] + i * 0.001, w.pour[0] + 0.0095 + i * 0.001); k.m.visible = LAW.uSkin.value === 2 && p >= w.break[0] && k.u.uGo.value < 1 })
    // While he reads she performs in whole drawings; both pieces of the shell are drawn on them. Before and after she is this one picture.
    const raging = this.rage.update(open, this.attack.second, time), greeting = this.hello.update(!still && !exposure && p >= 1.51 && p <= w.crack[0], this.attack.met, time), act = raging || greeting, s = open ? this.rage.first : this.hello.first
    this.u.uLand.value.set(s.skew, s.squash, s.lift); this.body.visible = !act; if (act) { this.arm.visible = false; for (const k of this.kept) k.m.visible = false }
  }
}

/* ---------------------------------------------------------------- the shell */
/** Popped open one over the other, like windows on a desk: centre and half size in half screens, and when. */
const OPENED: { at: V3 | null; x: number; y: number; w: number; h: number; t: number }[] = [
  { at: [GIRL.x, 83, Z], x: 0, y: 0, w: 0.15, h: 0.2, t: 0 },
  { at: null, x: -0.52, y: -0.34, w: 0.3, h: 0.3, t: 0.17 }, { at: null, x: 0.56, y: 0.2, w: 0.3, h: 0.36, t: 0.3 }, { at: null, x: 0.47, y: -0.56, w: 0.33, h: 0.34, t: 0.41 },
  { at: null, x: -0.62, y: 0.46, w: 0.4, h: 0.42, t: 0.5 }, { at: null, x: 0.7, y: -0.34, w: 0.42, h: 0.4, t: 0.58 }, { at: null, x: -0.2, y: -0.6, w: 0.46, h: 0.42, t: 0.65 },
  { at: null, x: 0.42, y: 0.66, w: 0.6, h: 0.42, t: 0.71 }, { at: null, x: 0, y: 0, w: 1.12, h: 1.2, t: 0.79 },
]
const G = 205
interface Cut { eye: THREE.Vector3; ray(x: number, y: number): THREE.Vector3; ndc(v: V3): V2; aspect: number }
/**
 * While the sweet city arrives, a frame is drawn twice: sweet behind the panes, dusk everywhere else. When it breaks it is a
 * picture of itself, taken just before the blow: each splinter carries its own piece of it, and hangs where the thing it
 * shows is standing, so the sky comes down behind the houses and the road under his wheels comes up in slabs.
 */
export class Shell {
  readonly windows: THREE.Mesh; readonly panes: THREE.Mesh; private veil: THREE.Mesh; readonly shards: THREE.Mesh; readonly cracks: THREE.Mesh
  private view: THREE.WebGLRenderTarget | null = null; private taken = ''
  private u = { uView: { value: null as THREE.Texture | null }, uRes: { value: new THREE.Vector2(1, 1) }, uT: { value: 0 }, uD: { value: 0 }, uXray: ghost, uWin: { value: OPENED.map(() => new THREE.Vector4()) }, uPx: { value: 1 }, uDeep: { value: -1 } }
  constructor() {
    const u = this.u, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aI', new THREE.InstancedBufferAttribute(new Float32Array(OPENED.map((_, i) => i)), 1)); g.instanceCount = OPENED.length
    const VERT = /* glsl */ `attribute float aI; uniform vec4 uWin[${OPENED.length}]; uniform vec2 uRes; uniform float uPx, uDeep; varying vec2 vP; varying vec2 vH; varying float vI;
        void main() { vec4 w = uWin[int(aI + 0.5)]; vI = aI; vH = w.zw * uRes * 0.5; vP = position.xy * (vH + 14.0 * uPx); gl_Position = w.z <= 0.0 ? vec4(2.0) : vec4(w.xy + vP / (uRes * 0.5), uDeep, 1.0); }`
    const BOX = `float box(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }`
    // The panes themselves are only depth. First they are the one place that is open, for the sweet city; then the one place that is shut, for the dusk round it.
    this.panes = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, colorWrite: false, depthFunc: THREE.AlwaysDepth, vertexShader: VERT, fragmentShader: `varying vec2 vP; varying vec2 vH; uniform float uPx; ${BOX} void main() { if (box(vP, vH, 9.0 * uPx) > 0.0) discard; gl_FragColor = vec4(0.0); }` }))
    const all = new THREE.BufferGeometry(); all.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
    this.veil = new THREE.Mesh(all, new THREE.ShaderMaterial({ uniforms: u, colorWrite: false, depthFunc: THREE.AlwaysDepth, vertexShader: `uniform float uDeep; void main() { gl_Position = vec4(position.xy, uDeep, 1.0); }`, fragmentShader: `void main() { gl_FragColor = vec4(0.0); }` })); this.veil.frustumCulled = false
    this.windows = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: u, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: VERT,
      fragmentShader: /* glsl */ `varying vec2 vP; varying vec2 vH; varying float vI; uniform vec4 uWin[${OPENED.length}]; uniform vec2 uRes; uniform float uPx; ${BONES} ${BOX}
        void main() {
          float r = 9.0 * uPx, d = box(vP, vH, r);
          if (d <= -2.4 * uPx && vH.y - vP.y >= 32.0 * uPx) discard;
          // Whatever opened later lies on top.
          for (int i = 0; i < ${OPENED.length}; i++) if (float(i) > vI + 0.5 && uWin[i].z > 0.0 && box(gl_FragCoord.xy - (uWin[i].xy * 0.5 + 0.5) * uRes, uWin[i].zw * uRes * 0.5, r) <= 0.0) discard; const vec3 PEN = vec3(0.54, 0.41, 0.82);
          if (d > 0.0) { if (box(vP - vec2(7.0, -7.0) * uPx, vH, r) > 0.0) discard; gl_FragColor = vec4(PEN * 0.62, 1.0 - uXray); return; }
          float bar = vH.y - vP.y; vec3 c;
          if (bar < 30.0 * uPx) {
            c = mod(vI, 3.0) < 0.5 ? vec3(1.0, 0.77, 0.89) : mod(vI, 3.0) < 1.5 ? vec3(0.83, 0.77, 0.98) : vec3(0.72, 0.92, 0.86);
            for (int i = 0; i < 3; i++) { float o = length(vP - vec2(vH.x - (18.0 + 19.0 * float(i)) * uPx, vH.y - 15.0 * uPx)) - 5.5 * uPx; if (o < 0.0) c = i == 0 ? vec3(1.0, 0.55, 0.78) : i == 1 ? vec3(1.0, 0.89, 0.55) : vec3(1.0, 0.98, 0.94); if (abs(o) < 0.9 * uPx) c = PEN; }
          } else if (bar < 32.0 * uPx || d > -2.4 * uPx) c = PEN; else discard;
          if (d > -2.4 * uPx) c = PEN;
          gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray);
        }`,
    }))
    this.shards = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      uniforms: u, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `attribute vec3 aC, aV, aX, aB; attribute vec2 aUv; attribute vec4 aM; uniform float uT; varying vec2 vUv; varying vec3 vB; varying vec3 vN; varying float vK;
        vec3 turn(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }
        attribute vec3 aN;
        void main() {
          float t = min(max(0.0, uT - aM.x), aM.z); vUv = aUv; vB = aB; vK = aM.w;
          // It jumps first, all at once; the fall takes over from there.
          float a = aM.y * (t + 0.05 * (1.0 - exp(-t * 26.0))); vN = turn(aN, aX, a);
          vec3 w = aC + turn(position, aX, a) + aV * (t * 0.8 + 0.055 * (1.0 - exp(-t * 22.0))); w.y -= 0.5 * ${G.toFixed(1)} * abs(aM.w) * t * t;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vB; varying vec3 vN; varying float vK; uniform sampler2D uView; uniform float uT, uPx; ${BONES}
        void main() {
          vec3 f = fwidth(vB), q = vB / max(f, vec3(1e-6)); float e = min(q.x, min(q.y, q.z)) / uPx; bool front = vN.z < 0.0;
          vec3 c = texture2D(uView, vUv).rgb;
          // From behind the picture still shows, as print shows through glass: no splinter is ever a blank card.
          if (!front) c = mix(c, vK < 0.0 ? vec3(1.0, 0.77, 0.89) : vec3(0.83, 0.77, 0.98), 0.42);
          // Glass: one flat flash as it turns through the light.
          if (front && uT > 0.02 && vN.y > 0.3 && vN.y < 0.55) c = mix(c, vec3(1.0), 0.72);
          if (uT > 0.0) c = mix(vec3(1.0, 0.985, 0.95), c, clamp(e - 1.3, 0.0, 1.0));
          gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray);
        }`,
    }))
    this.cracks = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      uniforms: u, side: THREE.DoubleSide, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: `attribute vec2 aS; varying vec2 vS; void main() { vS = aS; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `varying vec2 vS; uniform float uD; ${BONES}
        void main() {
          // Opens behind its own tip: a hair of ink first, then red shows through.
          float open = clamp((uD - vS.y) * 3.2, 0.0, 1.0), a = abs(vS.x); if (uD <= vS.y || a > open) discard;
          vec3 c = a < open * 0.62 - 0.12 ? vec3(0.91, 0.0, 0.11) : a < open * 0.84 ? vec3(0.0392) : vec3(1.0);
          gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray);
        }`,
    }))
    this.windows.renderOrder = 9; this.shards.renderOrder = 4.8; this.cracks.renderOrder = 5.7
    for (const m of [this.windows, this.shards, this.cracks]) { m.frustumCulled = false; m.visible = false }
    this.panes.frustumCulled = false
  }
  /** Room for the second look. Given back when he is elsewhere: it is as large as the window. */
  target(r: THREE.WebGLRenderer) {
    const s = r.getDrawingBufferSize(new THREE.Vector2()), k = Math.min(1, 2880 / s.x), w = Math.round(s.x * k), h = Math.round(s.y * k)
    if (!this.view || this.view.width !== w || this.view.height !== h) { this.view?.dispose(); this.view = new THREE.WebGLRenderTarget(w, h, { samples: 4, stencilBuffer: true, generateMipmaps: false }); this.taken = '' }
    this.u.uView.value = this.view.texture
    return this.view
  }
  free() { if (!this.view) return; this.view.dispose(); this.view = null; this.taken = ''; this.u.uView.value = null }
  /** Two cities in one frame, and every pixel is still painted once. */
  between(r: THREE.WebGLRenderer, cam: THREE.Camera, sweet: () => void) {
    // Painted, not cleared: a clear in the middle of a frame makes the card put the whole picture away and fetch it again.
    const lay = (all: number, panes: number) => { this.u.uDeep.value = all; r.render(this.veil, cam); this.u.uDeep.value = panes; r.render(this.panes, cam) }
    lay(-1, 1); sweet(); lay(1, -1)
  }
  /** Draw a thing once where nobody sees it: its buffers are on the card before its first frame. */
  static warm(r: THREE.WebGLRenderer, o: THREE.Object3D, cam: THREE.Camera, to: THREE.WebGLRenderTarget) { const v = o.visible; o.visible = true; r.setRenderTarget(to); r.render(o, cam); r.setRenderTarget(null); o.visible = v }
  /** Does the broken picture still have to be taken for this window? */
  missing(r: THREE.WebGLRenderer) { const s = r.getDrawingBufferSize(new THREE.Vector2()); return this.taken !== `${s.x}x${s.y}` }
  /** `cam` stands where the shell breaks, and the picture has just been drawn from there. */
  shatter(r: THREE.WebGLRenderer, cam: THREE.PerspectiveCamera) {
    const s = r.getDrawingBufferSize(new THREE.Vector2()); this.taken = `${s.x}x${s.y}`
    const v = new THREE.Vector3(), eye = cam.position.clone()
    cutGlass(this.shards.geometry, this.cracks.geometry, {
      eye, aspect: s.x / s.y, ray: (x, y) => v.set(x, y, 0.5).unproject(cam).sub(eye).normalize().clone(), ndc: (q) => { v.set(...toWorld(...q)).project(cam); return [v.x, v.y] },
    })
  }
  /** The windows open in his path; `cam` is the eye of this frame. */
  update(p: number, cam: THREE.PerspectiveCamera, tall: boolean) {
    const w = C.w, t = span(p, ...w.law), v = new THREE.Vector3()
    this.u.uRes.value.copy(U.uRes.value); this.u.uPx.value = U.uDpr.value
    this.windows.visible = t > 0 && t < 1
    if (this.windows.visible) OPENED.forEach((o, i) => {
      const e = clamp((t - o.t) / (i === OPENED.length - 1 ? 0.2 : 0.11)), k = e <= 0 ? 0 : 0.35 + 0.65 * spring(e)
      let x = o.x, y = o.y; if (o.at) { v.set(...toWorld(...o.at)).project(cam); x = v.x; y = v.y }
      this.u.uWin.value[i].set(x, y, o.w * k * (tall && i < 8 ? 1.7 : 1), o.h * k * (tall && i < 8 ? 0.62 : 1))
    })
    this.u.uD.value = p < w.break[0] ? 2.9 * (1 - (1 - span(p, ...w.crack)) ** 1.7) : 0
    this.cracks.visible = p > w.crack[0] && p < w.break[0]
    this.u.uT.value = span(p, ...w.break) * 1.7; this.shards.visible = p >= w.break[0] && p < w.off
  }
}
function cutGlass(shards: THREE.BufferGeometry, cracks: THREE.BufferGeometry, q: Cut) {
  const r = rng(1059), A = q.aspect, N = env.lite ? 16 : 24, [fx, fy] = q.ndc([GIRL.x, 0.5, Z]), at = (x: number, y: number): V2 => [fx + x / A, fy + y]
  const P: V2[][] = [], S: number[] = [], K = env.lite ? 1.62 : 1.45
  for (let i = 0, R = 0.075; R < A + 2.4; i++, R *= K) {
    S.push(R); const row: V2[] = []
    for (let j = 0; j < N; j++) { const a = -Math.PI / 2 + ((j + (j ? r.r(-0.3, 0.3) : 0)) / N) * 6.28319, l = R * r.r(0.84, 1.18); row.push(at(Math.cos(a) * l, Math.sin(a) * l)) }
    P.push(row)
  }
  // Straight down is the crack that stays in the road: the glass splits along it, not near it.
  for (let i = 0; i < S.length; i++) { let x = GIRL.x, b = q.ndc([x, 0.5, Z]); while (x > GIRL.x - 118 && fy - b[1] < S[i]) { x -= 0.5; b = q.ndc([x, 0.5, Z + crackZ(x)]) } if (x > GIRL.x - 118) P[i][0] = b }
  const land = (d: THREE.Vector3) => (d.y < -1e-3 ? (0.62 - q.eye.y) / d.y : 1e9), O = toWorld(0, 0, 0)
  /** Metres along this ray to what stands there: ground, people, houses, she, the letters, or the sky. */
  const reach = (x: number, y: number): [number, boolean] => {
    const d = q.ray(x, y), g = land(d); let t = Math.min(g, 430), ground = g < 430
    const hit = (s: number, ok: (h: THREE.Vector3) => boolean) => { if (s > 0 && s < t) { const h = d.clone().multiplyScalar(s).add(q.eye), l = new THREE.Vector3(h.z - O[2], h.y, O[0] - h.x - Z); if (ok(l)) { t = s; ground = false } } }
    for (const s of [-1, 1]) { hit((O[0] - Z - s * 13.4 - q.eye.x) / d.x, (l) => l.x > 880 && l.x < 990 && l.y < 11); hit((O[0] - Z - s * 34 - q.eye.x) / d.x, (l) => l.x > 860 && l.x < 1130 && l.y < 15) }
    for (let X = 862; X < 1000; X += 27) hit((O[2] + X - 1.6 - q.eye.z) / d.z, (l) => Math.abs(l.z) > 34 && Math.abs(l.z) < 62 && l.y < 21)
    hit((O[2] + GIRL.x - 1 - q.eye.z) / d.z, (l) => l.y < 98 && Math.abs(l.z) < (l.y < 42 ? 11 : l.y < 70 ? 28 : 15)); hit((O[2] + MONITOR.x - 2 - q.eye.z) / d.z, (l) => l.y > 20 && l.y < 100 && Math.abs(l.z) > 16)
    return [t * 0.985, ground]
  }
  const fwd = q.ray(0, 0), o: Record<string, number[]> = { position: [], aC: [], aV: [], aX: [], aB: [], aUv: [], aM: [], aN: [] }
  const cell = (c: V2[]) => {
    if (c.every((v) => v[0] < -1.02) || c.every((v) => v[0] > 1.02) || c.every((v) => v[1] < -1.02) || c.every((v) => v[1] > 1.02)) return
    const n = c.length, mx = c.reduce((s, v) => s + v[0], 0) / n, my = c.reduce((s, v) => s + v[1], 0) / n, seen = [...c, [mx, my] as V2].map((v) => reach(clamp(v[0], -1, 1), clamp(v[1], -1, 1)))
    const ground = seen.every((s) => s[1]), near = Math.min(...seen.map((s, i) => { const d = q.ray(...(i < n ? c[i] : ([mx, my] as V2))); return s[0] * d.dot(fwd) }))
    const W = c.map((v) => { const d = q.ray(...v); return q.eye.clone().addScaledVector(d, ground ? land(d) : near / d.dot(fwd)) }), m = W.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(n)
    const size = Math.max(...W.map((v) => v.distanceTo(m))), far = near / 125, out = new THREE.Vector2((mx - fx) * A, my - fy), l = out.length() || 1; out.divideScalar(l)
    // Out from the blow and toward him; a slab of road has only one way to go, up.
    const kick = r.r(0.7, 1.3) * Math.max(far, 0.3), vel = new THREE.Vector3(-out.x * 34 * kick, (ground ? r.r(30, 58) : 16 * out.y + r.r(4, 26)) * kick, -r.r(4, 26) * kick * clamp((near - 45) / 50))
    const spin = r.r(1.4, 4.6) * (r.chance(0.5) ? 1 : -1), axis = new THREE.Vector3(r.r(-1, 1), r.r(-0.4, 0.4), r.r(-0.35, 0.35)).normalize(), wait = Math.min(0.2, 0.012 + l * 0.07) + r.r(0, 0.03)
    // Heavy enough that even a slab of sky as tall as the window has gone under when the blow is over.
    const T = 1.6 - wait, g = Math.max(far, near < 70 ? 0.62 : 0.35, (m.y + size + 4 + vel.y * (0.8 * T + 0.055)) / (0.5 * G * T * T)) * (r.chance(0.3) ? -1 : 1)
    // A few stay in the ground where they came down, clear of the road and of every word.
    let stop = 9; const lands = -(m.x - (O[0] - Z)); { const lift = m.y - size * 0.5, gg = G * Math.abs(g), t = (vel.y * 0.8 + Math.sqrt(Math.max(0, (vel.y * 0.8) ** 2 + 2 * gg * lift))) / gg, side = Math.abs(lands - vel.x * 0.8 * t), ahead = m.z + vel.z * 0.8 * t - q.eye.z; if (size < Math.min(6.5, ahead * 0.065) && size > 1.6 && near < 105 && ahead > 46 && side > ROADW + 2 + size * 1.05 && r.chance(0.8)) stop = t }
    const nn = new THREE.Vector3().subVectors(W[1], W[0]).cross(new THREE.Vector3().subVectors(W[2], W[0])).normalize(); if (nn.dot(fwd) > 0) nn.negate()
    for (let i = 1; i < n - 1; i++) for (const [j, b] of [[0, 0], [i, 1], [i + 1, 2]]) {
      const w = W[j].clone().sub(m); o.position.push(w.x, w.y, w.z); o.aC.push(m.x, m.y, m.z); o.aV.push(vel.x, vel.y, vel.z); o.aX.push(axis.x, axis.y, axis.z); o.aN.push(nn.x, nn.y, nn.z)
      // Barycentric, with the inner seams of a fan pushed out of reach: only true edges are cut edges.
      o.aB.push(b === 0 ? 1 : 0, b === 1 || i < n - 2 ? 1 : 0, b === 2 || i > 1 ? 1 : 0); o.aUv.push((c[j][0] + 1) / 2, (c[j][1] + 1) / 2); o.aM.push(wait, spin, stop, g)
    }
  }
  const L: { a: V2; b: V2; s0: number; s1: number; w: number }[] = [], heart: V2[] = P[0]
  const big = env.lite ? [0, 5, 9, 12] : [0, 4, 8, 13, 17, 20], ray = P[0].map((_, j) => (big.includes(j) ? 2.1 : j % 3 === 1 ? 1.1 : 0.55)), reachOf = P[0].map((_, j) => (big.includes(j) ? 9 : j % 3 === 1 ? r.r(0.9, 2.2) : r.r(0.2, 0.7)))
  const edge = (a: V2, b: V2, s0: number, s1: number, w: number) => L.push({ a, b, s0, s1, w })
  for (let j = 0; j < N; j++) { cell([[fx, fy], heart[j], heart[(j + 1) % N]]); edge([fx, fy], heart[j], 0, S[0], ray[j]) }
  for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < N; j++) {
    const n = (j + 1) % N, a = P[i][j], b = P[i + 1][j], c = P[i + 1][n], d = P[i][n]
    const split = r()
    if (split < 0.3) { cell([a, b, c]); cell([a, c, d]) } else if (split < 0.6) { cell([a, b, d]); cell([b, c, d]) } else cell([a, b, c, d])
    // Not every seam shows before the blow: a few rays run all the way, others give up, and here and there two are joined.
    const w = j === 0 ? 2.6 : ray[j]; if (S[i] < reachOf[j]) edge(a, b, S[i] * 0.9, S[i + 1] * 0.9, w * (S[i + 1] < reachOf[j] ? 1 : 0.6))
    if (S[i] < Math.min(reachOf[j], reachOf[n]) && r.chance(i < 2 ? 0.75 : 0.24)) { const later = S[i] + 0.4 + r.r(0, 0.5); edge(a, d, later, later + 0.12, 0.55) }
  }
  for (const k in o) { const n = k === 'aM' ? 4 : k === 'aUv' ? 2 : 3; shards.setAttribute(k, new THREE.Float32BufferAttribute(o[k], n)) }
  // A secondary fracture follows the existing spoke to the point of pressure.
  // Project the palm, not the centre of the viewport (the two lenses differ).
  const hand=q.ndc([GIRL.x,59,Z+20]), near=(v:V2)=>Math.hypot(A*(v[0]-hand[0]),v[1]-hand[1])
  let root=L[0].b
  for(const l of L) if(l.b[0]>fx && near(l.b)<near(root))root=l.b
  const bend:V2=[mix(root[0],hand[0],.68)+.022/A,mix(root[1],hand[1],.68)-.022]
  edge(root,bend,1.06,1.35,.94);edge(bend,hand,1.35,1.52,.86)
  edge(hand,[hand[0]-.115/A,hand[1]+.103],1.52,1.91,.69)
  edge(hand,[hand[0]+.09/A,hand[1]+.06],1.52,1.74,.51)
  const pos: number[] = [], sv: number[] = []
  for (const e of L) {
    if (Math.max(Math.abs(e.a[0]), Math.abs(e.a[1])) > 2.5 && Math.max(Math.abs(e.b[0]), Math.abs(e.b[1])) > 2.5) continue
    // In front of the whole city but behind his kart, except on the road, where he stands on it.
    const w3 = (x: V2, dx: number, dy: number) => { const d = q.ray(x[0] + dx, x[1] + dy); return q.eye.clone().addScaledVector(d, Math.min(land(d) * 0.985, 43 / d.dot(fwd))) }
    const dx = (e.b[0] - e.a[0]) * A, dy = e.b[1] - e.a[1], l = Math.hypot(dx, dy) || 1, h0 = 0.0085 * e.w * (0.75 + e.s0 * 0.35), h1 = 0.0085 * e.w * (0.75 + e.s1 * 0.35), n: V2 = [-dy / l, dx / l]
    const c = (x: V2, h: number, s: number) => w3(x, (n[0] * h * s) / A, n[1] * h * s), [a0, a1, b0, b1] = [c(e.a, h0, -1), c(e.a, h0, 1), c(e.b, h1, -1), c(e.b, h1, 1)]
    for (const [v, s, t] of [[a0, -1, e.s0], [b0, -1, e.s1], [b1, 1, e.s1], [a0, -1, e.s0], [b1, 1, e.s1], [a1, 1, e.s0]] as [THREE.Vector3, number, number][]) { pos.push(v.x, v.y, v.z); sv.push(s, t) }
  }
  cracks.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cracks.setAttribute('aS', new THREE.Float32BufferAttribute(sv, 2))
}
export const loadGirl = async (dir: string, half: boolean) => {
  const names = [...RAGE, ...SWEET], get = (n: string) => cutout(`${dir}${n}.webp`, half), [[a, b, c, d], poses] = await Promise.all([Promise.all(['sweet', 'wrong', 'shut', 'reach'].map(get)), Promise.all(names.map((n) => get('pose-' + n)))])
  return { girl: new Girl(a, b, c, d, Object.fromEntries(names.map((n, i) => [n, poses[i]]))), textures: [a, b, c, d, ...poses] }
}
