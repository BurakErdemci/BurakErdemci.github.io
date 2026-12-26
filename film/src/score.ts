import { W, windowLegs } from './districts/pencereler/score'
import { F } from './districts/final/score'
import { K, rise, sourceKeys, sourceLegs } from './districts/kaynak/score'
import * as THREE from 'three'
import { Curves, lens, type Key } from './camera'
import { RING2, TOWER, onRing } from './world/tower'
import { LINE, ROLE_X } from './world/plain'
import { G } from './world/timing'
import { CATCH, KEY_T, STEPS, catchY, toWorld } from './world/site'
import { LA, LA_Z, LB, M_PER_PX, YAW0, type V2 } from './crack'
import { KART, T, onward, popupKeys, popupLegs } from './districts/popup/score'
import { PARKED, clipKeys, clipLegs, cruise } from './districts/clips/score'
import { mix, span } from './core/rand'
import type { V3 } from './core/kit'

export { G }

/** The score: every time in the film lives here or in the birth times of the sets. */
export const BEATS = { hold: 0, press: 0.05, dive: 0.128, build: 0.25, name: 0.4, ride: 0.55, site: 0.69 }
/** Reduced motion shows these frames and nothing between them. Three on the tram: tall screens see one car at a time. */
export const STILLS = [0.02, 0.085, 0.29, 0.47, 0.545, 0.588, 0.5995, 0.614, G.work, G.call, G.inside, 0.999, 1.06, 1.107, 1.248, 1.3, 1.407, 1.455, 1.516, 1.575, 1.685, 1.6995, 1.712, 1.768, 1.811, 1.8365, 1.94, 2.03]
STILLS.push(K.hold, K.tools, W.hold, F.away, F.read, F.end)
export const STRIKE = 0.074

/** World z the camera falls onto, and the same point in the illustration. */
export const LAND_Z = 60
const a = (LA_Z - LAND_Z) / M_PER_PX, L = Math.hypot(LB[0] - LA[0], LB[1] - LA[1])
export const FOCUS: V2 = [LA[0] + ((LB[0] - LA[0]) / L) * a, LA[1] + ((LB[1] - LA[1]) / L) * a]

export const DIVE0 = 0.128
const tramKeys: [number, number, boolean?][] = [[0.52, 380, true], [0.548, 560], [0.584, 692], [0.618, 742], [0.65, 830], [0.7, LINE.x1 - 47.5, true]]
const tramC = new Curves(tramKeys.map((k) => k[0]), tramKeys.map((k) => [k[1]]), tramKeys.map((k) => !!k[2]))
/** Tram tail position along the line. */
export const tramX = (p: number) => tramC.at(p)[0]

/* ---- The runner's route ---- */
export interface Leg {
  p0: number; p1: number; a: (p: number) => V3; b: (p: number) => V3
  how: 'run' | 'jump' | 'stand' | 'surf' | 'reins' | 'stomp' | 'proud' | 'drive' | 'face'
  /** Jumps: height above the higher end, and the shares of the leg spent crouching before and settling after. */
  apex?: number; lead?: number; settle?: number
  /** Clip that takes over from the leap on the way down. */
  into?: string
}
const c = (x: number, y: number, z: number) => () => [x, y, z] as V3
/** Tall screens show one car at a time and dolly along all three, so there he has to run with them. */
export const stage = { tall: false }
const roofRun = () => (stage.tall ? 36 : 22)
const onRoof = (x: () => number) => (p: number): V3 => roof(x())(p)
const roof = (x: number) => (p: number): V3 => [tramX(p) + x, LINE.deck + 0.16 + 4.12, LINE.z + 0.55]
const perch = (() => {
  const q = onRing(RING2, 13.2, 1.7), ca = Math.cos(TOWER.face), sa = Math.sin(TOWER.face)
  return [TOWER.x + q.x * ca + q.z * sa, 78.3, TOWER.z - q.x * sa + q.z * ca] as V3
})()
const step = (i: number, dx = 0) => { const s = STEPS[i]; return c(...toWorld(s.x + dx, s.y, s.z + 1.5)) }
const loose = (p: number): V3 => toWorld(CATCH.x, CATCH.y + catchY(Math.max(p, CATCH.up + 0.022)), CATCH.z)
const role = c(ROLE_X + 17.6, LINE.deck + 0.05, LINE.z + 3.2)
/** Seconds since the visitor made him jump, or null. Residual play: he always lands where he stood. */
export const play = { hop: null as number | null }
export const HOP = 0.7
export function hopY() { const t = play.hop; return t === null || t < 0.1 || t > HOP ? 0 : 6.4 * 4 * ((t - 0.1) / (HOP - 0.1)) * (1 - (t - 0.1) / (HOP - 0.1)) }
/** Keycap travel under the runner's weight. */
export function keySink(p: number) {
  const t = Math.min(1, Math.max(0, (p - KEY_T + 0.0006) / 0.004))
  return 2.1 * t * (2 - t)
}
const onKey = (p: number) => toWorld(STEPS[0].x, STEPS[0].y - keySink(p), STEPS[0].z + 1)
const RUN = G.play, HOPS = 0.0078
onward.at = cruise
export const LEGS: Leg[] = [
  { p0: 0.306, p1: 0.332, a: c(-26, 15.1, -74.6), b: c(-4.5, 15.1, -77.4), how: 'run' },
  { p0: 0.332, p1: 0.352, a: c(-4.5, 15.1, -77.4), b: c(2.2, 0.08, -64), how: 'jump', apex: 3, lead: 0.1, settle: 0.16 },
  { p0: 0.352, p1: 0.391, a: c(2.2, 0.08, -64), b: c(5, 0.08, -100), how: 'run' },
  { p0: 0.391, p1: 0.458, a: c(5, 0.08, -100), b: c(...perch), how: 'jump', apex: 17, lead: 0.085, settle: 0.09 },
  { p0: 0.458, p1: 0.486, a: c(...perch), b: c(...perch), how: 'stand' },
  { p0: 0.486, p1: 0.532, a: c(...perch), b: role, how: 'jump', apex: 30, lead: 0.135, settle: 0.1 },
  { p0: 0.532, p1: 0.555, a: role, b: role, how: 'stand' },
  { p0: 0.555, p1: 0.574, a: role, b: roof(10.5), how: 'jump', apex: 3.4, lead: 0.12, settle: 0.16 },
  { p0: 0.574, p1: 0.587, a: roof(10.5), b: roof(10.5), how: 'surf' },
  { p0: 0.587, p1: 0.616, a: roof(10.5), b: onRoof(roofRun), how: 'run' },
  { p0: 0.616, p1: 0.646, a: onRoof(roofRun), b: onRoof(roofRun), how: 'surf' },
  { p0: 0.646, p1: 0.686, a: onRoof(roofRun), b: roof(41.3), how: 'run' },
  { p0: 0.686, p1: 0.72, a: roof(41.3), b: loose, how: 'jump', apex: 8, lead: 0.13, settle: 0.18 },
  { p0: 0.72, p1: KEY_T + 0.0012, a: loose, b: onKey, how: 'stomp', apex: 16, lead: 0.13, settle: 0.03 },
  { p0: KEY_T + 0.0012, p1: RUN, a: onKey, b: onKey, how: 'stand' },
  { p0: RUN, p1: RUN + HOPS, a: onKey, b: step(1), how: 'jump', apex: 5.5, lead: 0.16, settle: 0.17 },
  { p0: RUN + HOPS, p1: RUN + 2 * HOPS, a: step(1), b: step(2), how: 'jump', apex: 5.5, lead: 0.12, settle: 0.17 },
  { p0: RUN + 2 * HOPS, p1: RUN + 3 * HOPS, a: step(2), b: step(3, -1.4), how: 'jump', apex: 6, lead: 0.12, settle: 0.2 },
  { p0: RUN + 3 * HOPS, p1: 1.008, a: step(3, -1.4), b: step(3, -1.4), how: 'proud' },
  ...popupLegs(step(3, -1.4), PARKED),
  ...clipLegs(),
]
// Close the open-ended pose supplied by the previous district.
LEGS[LEGS.length - 1].p1 = K.start
LEGS.push(...sourceLegs())
LEGS[LEGS.length - 1].p1 = W.lift
LEGS.push(...windowLegs())
/** Position on a leg; jumps are true parabolas between uneven heights, with the feet still during crouch and landing. */
export function legAt(l: Leg, p: number): V3 {
  const t = span(p, l.p0, l.p1), A = l.a(p), B = l.b(p)
  if (l.how !== 'jump' && l.how !== 'stomp') return [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)]
  const u = flight(l, t)
  const top = Math.max(A[1], B[1]) + (l.apex ?? 2), up = Math.sqrt(top - A[1]), dn = Math.sqrt(top - B[1]), k = up / (up + dn)
  const y = u < k ? top - (top - A[1]) * (1 - u / k) ** 2 : top - (top - B[1]) * ((u - k) / (1 - k)) ** 2
  return [mix(A[0], B[0], u), y, mix(A[2], B[2], u)]
}
export const flight = (l: Leg, t: number) => span(t, l.lead ?? 0, 1 - (l.settle ?? 0))
export const legFor = (p: number) => LEGS.find((l) => p >= l.p0 && p < l.p1)
export const himAt = (p: number): V3 => legAt(legFor(p) ?? LEGS[0], p)
/** Body height in metres. He is drawn larger where the sets are larger, and changes only while he flies. */
const tallC = new Curves([0.391, 0.45, 0.555, 0.574, 0.69, 0.772, T.leap, T.seat], [[2.9], [4.2], [4.2], [3.5], [3.5], [6.3], [6.3], [KART * 2]], [true, true, true, true, true, true, true, true])
export const tallAt = (p: number) => tallC.at(p)[0] + 6.6 * rise(p)

/* ---- Camera ---- */
const S = toWorld
export function cameraKeys(h0: number, aspect: number): Key[] {
  const N: V3 = [TOWER.x + 1.5, 67.4, TOWER.z]
  /**
   * Framing by where he is in the picture: middle of the body at (nx, ny) in half screens, `d` metres away.
   * Tall windows have no room for lead space, so there he stays near the middle and a little further off.
   */
  const shot = (p: number, nx: number, ny: number, d: number, yaw: number, pitch: number, roll: number, fov: number, tall: { nx?: number; ny?: number; d?: number; fov?: number } = {}): Key => {
    const f = himAt(p), t = tallAt(p) / 2, R = Math.PI / 180
    const pos = (x: number, y: number, far: number, fv: number): V3 => {
      const k = lens(fv, aspect), v = new THREE.Vector3(x * k * aspect, y * k, -1).multiplyScalar(far).applyEuler(new THREE.Euler(pitch * R, yaw * R, roll * R, 'YXZ'))
      return [f[0] - v.x, Math.max(1.5, f[1] + t - v.y), f[2] - v.z]
    }
    const F = tall.fov ?? fov
    return { p, him: true, pos: pos(nx, ny, d, fov), yaw, pitch, roll, fov, m: { pos: pos(tall.nx ?? nx * 0.4, tall.ny ?? ny, tall.d ?? d * 1.1, F), yaw, pitch, roll, fov: F } }
  }
  const T = 60
  const keys: Key[] = [
    { p: DIVE0, pos: [0, h0, LAND_Z], yaw: YAW0, pitch: -90, hold: true },
    { p: 0.2, pos: [0, 620, LAND_Z], yaw: -9, pitch: -90 },
    { p: 0.226, pos: [0, 168, LAND_Z + 26], yaw: 0, pitch: -74, roll: 0, fov: 50 },
    { p: 0.25, pos: [-4, 58, 122], yaw: -1, pitch: -14, roll: 1.5, fov: 50 },
    { p: 0.272, pos: [-13, 47, 118], at: [6, 27, -300], roll: 0, fov: 48, m: { pos: [-6, 60, 150], at: [2, 30, -300] } },
    { p: 0.302, pos: [-13, 45, 110], at: [6, 26, -300], roll: 0, fov: 48, m: { pos: [-6, 58, 142], at: [2, 30, -300] } },
    { p: 0.332, pos: [1.5, 7.5, -30], at: [-0.5, 12.8, -78], roll: -2, fov: 50, m: { pos: [1.5, 7.5, -20], at: [-2.5, 12.6, -78] } },
    { p: 0.35, pos: [5, 2, -44.5], at: [1.5, 3.8, -90], roll: -4, fov: 52, m: { pos: [5, 2, -42], at: [2, 3.6, -90], roll: -3 } },
    { him: true, p: 0.3945, pos: [9.4, 1.7, -78], at: [6.6, 6, -124], roll: -3, fov: 54, m: { pos: [8, 1.7, -76], at: [5.6, 5.4, -124] } },
    shot(0.406, -0.24, 0, 26, -22, 9, 2, 56),
    shot(0.42, -0.26, 0.34, 34, -30, 13, -1, 55, { ny: 0.25 }),
    shot(0.438, -0.06, 0.62, 58, -38, 18, -4, 50, { ny: 0.42, fov: 46 }),
    { him: true, p: 0.457, pos: [15, 34, -183], at: N, roll: -6, fov: 41.5, m: { pos: [3, 30, -170], at: [TOWER.x + 1, 64, TOWER.z], roll: -5, fov: 38 } },
    { him: true, p: 0.4915, pos: [16.6, 35, -184.6], at: N, roll: -6.6, fov: 40.4, m: { pos: [4.5, 31, -171.5], at: [TOWER.x + 1, 64, TOWER.z], roll: -5.5, fov: 37 } },
    shot(0.501, 0.27, 0.2, 34, -28, 13, -3, 48, { nx: 0.06, fov: 42 }),
    shot(0.5095, 0.29, 0.12, 30, -20, 10, 4, 48, { nx: 0.08, fov: 42 }),
    shot(0.518, 0.33, 0.16, 35, -14, 4, 4, 48, { nx: 0.12, fov: 42 }),
    shot(0.5255, 0.42, 0.24, 44, -9, 3, 1, 47, { nx: 0.4, d: 50, fov: 45 }),
    { him: true, p: 0.533, pos: [ROLE_X - 6, 15.4, -249], at: [ROLE_X, 20.4, LINE.z], roll: -2.4, fov: 46, m: { pos: [ROLE_X, 14, -243], at: [ROLE_X + 1.5, 19, LINE.z], roll: -2, fov: 47 } },
    { him: true, p: 0.553, pos: [ROLE_X - 3, 15.8, -250.5], at: [ROLE_X, 20.4, LINE.z], roll: -2, fov: 45.5, m: { pos: [ROLE_X - 2, 14.2, -244], at: [ROLE_X, 19, LINE.z], roll: -1.6, fov: 47 } },
    shot(0.5695, -0.06, 0.32, 33, -1, 1.5, -1.2, 46, { nx: 0, d: 30, fov: 38 }),
    { p: 0.586, pos: [22, 27.6, -266], at: [22.6, 26.4, LINE.z], rel: true, roll: -1, fov: 46, m: { pos: [11, 26.4, -276], at: [11, 26.2, LINE.z], fov: 33 } },
    { p: 0.614, pos: [21.8, 27.5, -265.6], at: [22.4, 26.4, LINE.z], rel: true, roll: -1, fov: 45.5, m: { pos: [37, 26.4, -276], at: [37, 26.2, LINE.z], fov: 32 } },
    { p: 0.634, pos: [-4, 31.6, -288.5], at: [24, 27.4, -300.5], rel: true, roll: -5, fov: 56, m: { pos: [-2, 32, -287], at: [27, 27.6, -300.5], fov: 54 } },
    { p: 0.65, pos: [2, 29.7, -301.1], at: [T, 27.4, -300], rel: true, roll: 0, fov: 60, m: { fov: 50 } },
    { p: 0.6885, pos: [22, 29.7, -301.2], at: [T + 25, 27.8, -299], rel: true, roll: 0, fov: 56, m: { fov: 48 } },
    shot(0.7, -0.08, -0.02, 26, -88, -2, 2, 54, { fov: 48 }),
    shot(0.7145, -0.12, -0.2, 28, -90, -6, -1.5, 54, { fov: 48 }),
    shot(0.7285, -0.12, -0.16, 31, -92, -5, -0.5, 53, { fov: 48 }),
    shot(0.744, -0.18, 0.02, 40, -94, -2, 1, 52, { fov: 48 }),
    { p: 0.7705, pos: S(-31, 25, 92), at: S(-21.5, 30.5, 0), roll: 0, fov: 50, m: { pos: S(-28, 26, 104), at: S(-20, 28.5, 0), fov: 46 } },
    { p: G.release, pos: S(-22, 25, 88), at: S(-19, 30, 0), fov: 50, hold: true, m: { pos: S(-21, 25, 95), at: S(-18, 30, 0), fov: 46 } },
    ...[G.work, G.test].map(p => ({ p, pos: S(-19, 14, 76), at: S(-17, 16, 26), roll: -2, fov: 50, hold: true, m: { pos: S(-17, 37, 90), at: S(-17, 18, 30), roll: 0, fov: 46 } })),
    ...[G.jump, G.last].map(p => ({ p, pos: S(-13.6, 12, 62), at: S(-12.8, 12, 26), fov: 48, hold: true, m: { pos: S(-16.5, 36, 80), at: S(-16.5, 22.5, 30), fov: 46 } })),
    ...[G.flag + .001, G.play].map((p, i) => ({ p, pos: S(-2, 16, 62 - i), at: S(0, 17, 26), roll: 3, fov: 48, hold: true, m: { pos: S(-8, 31, 69 - i), at: S(-5.6, 22, 14), roll: 2, fov: 46 } })),
    { p: .912, pos: S(-13, 24, 76), at: S(-16, 28, 0), fov: 49, m: { pos: S(-15, 26, 87), at: S(-16, 28, 0), fov: 46 } },
    ...[G.inside, G.back].map(p => ({ p, pos: S(-17, 38, .55 + Math.min(17, 31 / aspect) / lens(46, aspect)), at: S(-17, 38, 0), fov: 46, hold: true })),
    { p: G.editor, pos: S(-17, 38, 79), at: S(-17, 39, 0), fov: 48, m: { pos: S(-17, 38, 99), at: S(-17, 39, 0), fov: 46 } },
    { p: 0.96, pos: S(-10, 25, 104), at: S(-17, 31.5, 0), roll: 0, fov: 52, shift: [-0.525, 0], hold: true, m: { pos: S(-15, 26, 100), at: S(-17, 32, 0), fov: 48, shift: [0, 0.36] } },
    { p: 1, pos: S(-11, 25.4, 103), at: S(-17, 31.5, 0), roll: 0, fov: 52, shift: [-0.525, 0], hold: true, m: { pos: S(-15, 26, 99), at: S(-17, 32, 0), fov: 48, shift: [0, 0.36] } },
    ...popupKeys(shot),
    ...clipKeys(shot),
    ...sourceKeys(),
  ]
  // Offsets are world offsets; keys that count from the tram are brought home first.
  return keys.map((k) => { const h = himAt(k.p); return { ...k, h: k.rel ? [h[0] - tramX(k.p), h[1], h[2]] : h } })
}
