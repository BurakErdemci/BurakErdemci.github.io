import { rng } from '../core/rand'

/**
 * Every sound of the film that is not a song, computed as samples. One idea holds them together: the key he presses.
 * Its knock comes back as landing feet, as the letters of his name, as a key the size of a house. Short, dry, and
 * either without pitch or in E minor, the key of the film's song. As plain samples they also play backwards.
 */
export type Wave = [Float32Array, Float32Array]
/** Everything is computed at this rate; the device converts if its own is another. */
export const RATE = 48000
type Mode = [hz: number, seconds: number, gain: number]

const TAU = Math.PI * 2
const make = (sr: number, seconds: number): Wave => [new Float32Array(Math.ceil(sr * seconds)), new Float32Array(Math.ceil(sr * seconds))]

/** A struck body: each mode rings and dies on its own. `pan` -1..1. */
function strike(w: Wave, sr: number, at: number, modes: Mode[], gain = 1, pan = 0, bend = 0) {
  const s = Math.round(at * sr), l = Math.min(1, 1 - pan), r = Math.min(1, 1 + pan)
  for (const [hz, sec, g] of modes) {
    const n = Math.min(w[0].length - s, Math.round(sec * sr * 7)), k = Math.exp(-1 / (sec * sr))
    let e = g * gain, ph = 0
    for (let i = 0; i < n; i++) { ph += (TAU * hz * (1 + bend * Math.exp(-i / sr / 0.03))) / sr; const v = Math.sin(ph) * e * Math.min(1, i / (0.0004 * sr)); w[0][s + i] += v * l; w[1][s + i] += v * r; e *= k }
  }
}
interface Air { at: number; len: number; /** band, Hz, start and end */ lo?: [number, number]; hi?: [number, number]; gain: number; /** envelope, 0..1 along the length */ env: (t: number) => number; pan?: [number, number]; seed?: number }
/** Moving noise: two one-pole pairs, so a band can open, close and travel. */
function air(w: Wave, sr: number, a: Air) {
  const R = rng(a.seed ?? 7), s = Math.round(a.at * sr), n = Math.min(w[0].length - s, Math.round(a.len * sr)), [h0, h1] = a.hi ?? [18000, 18000], [l0, l1] = a.lo ?? [20, 20], [p0, p1] = a.pan ?? [0, 0]
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0
  for (let i = 0; i < n; i++) {
    const t = i / n, kh = 1 - Math.exp((-TAU * h0 * (h1 / h0) ** t) / sr), kl = 1 - Math.exp((-TAU * l0 * (l1 / l0) ** t) / sr)
    x1 += (R() * 2 - 1 - x1) * kh; x2 += (x1 - x2) * kh; y1 += (x2 - y1) * kl; y2 += (x2 - y1 - y2) * kl
    const v = (x2 - y1 - y2) * a.gain * a.env(t), p = p0 + (p1 - p0) * t
    w[0][s + i] += v * Math.min(1, 1 - p); w[1][s + i] += v * Math.min(1, 1 + p)
  }
}
const die = (k: number) => (t: number) => Math.exp(-t * k) * Math.min(1, t * 200) * Math.min(1, (1 - t) * 30)
const swell = (peak: number) => (t: number) => (t < peak ? (t / peak) ** 1.6 : ((1 - t) / (1 - peak)) ** 1.8)

/** Soft saturation, a fade at the very end so nothing is cut, and a known peak. */
function finish(w: Wave, sr: number, peak: number, drive = 1): Wave {
  let m = 0
  for (const c of w) for (let i = 0; i < c.length; i++) { c[i] = Math.tanh(c[i] * drive); m = Math.max(m, Math.abs(c[i])) }
  const f = Math.round(0.012 * sr)
  for (const c of w) for (let i = 0; i < c.length; i++) c[i] *= (peak / (m || 1)) * Math.min(1, (c.length - 1 - i) / f)
  return w
}
/** One dry break: noise that is over before it can have a pitch. A ringing tone here, however short, is a drop of water. */
function snap(w: Wave, sr: number, at: number, sec: number, gain: number, pan: number, dark: number, R: () => number) {
  const s = Math.round(at * sr), n = Math.min(w[0].length - s, Math.round(sec * sr * 6)), k = 1 - Math.exp((-TAU * dark) / sr), l = Math.min(1, 1 - pan), r = Math.min(1, 1 + pan)
  let x = 0, y = 0, e = gain; const d = Math.exp(-1 / (sec * sr))
  for (let i = 0; i < n; i++) { const v = R() * 2 - 1; x += (v - x) * k; y += (x - y) * 0.035; w[0][s + i] += (x - y) * e * l; w[1][s + i] += (x - y) * e * r; e *= d }
}
/** Paper is a crowd of tiny snaps. */
function crinkle(w: Wave, sr: number, at: number, len: number, count: number, gain: number, shape: (t: number) => number, seed: number, pan: [number, number] = [0, 0]) {
  const R = rng(seed)
  for (let i = 0; i < count; i++) { const t = R(), g = shape(t) * gain * R() ** 2 * 1.6; if (g > 0.002) snap(w, sr, at + t * len, R.r(0.0003, 0.0016), g, pan[0] + (pan[1] - pan[0]) * t + R.r(-0.25, 0.25), R.r(3500, 12000), R) }
}

const KNOCK: Mode[] = [[196, 0.02, 0.9], [440, 0.012, 0.42], [1175, 0.005, 0.25]]
/** The knock of a keycap reaching its bottom; `size` 1 is a key under a finger, 5 a key under a man. */
function knock(w: Wave, sr: number, at: number, size: number, gain = 1, pan = 0) {
  const R = rng(3 + Math.round(at * 977))
  strike(w, sr, at, KNOCK.map(([f, d, g]): Mode => [f / size, d * size ** 1.1, g]), gain, pan)
  snap(w, sr, at, 0.011 * size, 1.5 * gain, pan, 1700 / size ** 0.6, R)
  snap(w, sr, at, 0.0022 * size ** 0.5, 1.5 * gain, pan, 9000 / size ** 0.4, R)
}
/** Fracture: hard plates giving way, one after another, and grit between them. */
function fracture(w: Wave, sr: number, len: number, snaps: number, seed: number, pan: [number, number]) {
  const R = rng(seed)
  for (let i = 0; i < snaps; i++) {
    const t = (i / snaps) ** 1.35 * len * 0.6 + (i ? R.r(-0.008, 0.012) : 0), g = (1 - (0.6 * i) / snaps) * R.r(0.7, 1), p = pan[0] + ((pan[1] - pan[0]) * i) / snaps
    // A plate breaks in two or three stages a few milliseconds apart: that is what makes it hard instead of a hiss.
    for (const [q, h] of [[0, 1], [R.r(0.003, 0.006), 0.7], [R.r(0.009, 0.015), 0.4]]) { snap(w, sr, t + q, R.r(0.0008, 0.0018), 2.2 * g * h, p, 14000, R); snap(w, sr, t + q, R.r(0.005, 0.01), 1.5 * g * h, p, R.r(1100, 2300), R) }
  }
  crinkle(w, sr, 0, len, 260, 0.5, (t) => (1 - t) ** 2, seed + 40, pan)
}
const thud = (w: Wave, sr: number, at: number, hz: number, sec: number, gain: number) => strike(w, sr, at, [[hz, sec, 1], [hz * 1.72, sec * 0.45, 0.35]], gain, 0, 0.9)

/** Breath through a throat as wide as a door: noise in three low, sinking formants, chopped by folds too slow to be a note. */
function beast(sr: number, sec: number, [k0, k1]: [number, number], seed: number): Wave {
  const w = make(sr, sec + 0.12), n = Math.round(sr * sec), R = rng(seed), F = [[190, 0.9, 5], [430, 0.75, 6], [1150, 0.34, 5]], st = F.map(() => [0, 0]); let ph = 0, br = 0
  for (let i = 0; i < n; i++) {
    const u = i / n, k = k0 * (k1 / k0) ** u, e = Math.min(1, u / 0.12) ** 1.4 * (1 - u) ** 0.9; ph += ((34 * k) * (1 + 0.12 * Math.sin(i / sr * 40))) / sr; const fold = Math.exp(-((ph % 1) * 5)), src = (R() * 2 - 1) * (0.35 + 1.5 * fold) + (fold - 0.2) * 0.5
    let v = 0; F.forEach(([f, g, q], j) => { const c = 2 * Math.sin(Math.min(0.24, (Math.PI * f * k) / sr)), s = st[j]; s[0] += c * s[1]; s[1] += c * (src - s[0] - s[1] / q); v += s[1] * g }); br += (src - br) * 0.5
    v = Math.tanh(1.7 * (v + 0.07 * br)) * e; w[0][i] += v; w[1][i] += v
  }
  return finish(w, sr, 0.8)
}
export type Voice = keyof typeof VOICES
export const VOICES = {
  /** The visitor's own finger. */
  tap: (sr: number) => { const w = make(sr, 0.16), R = rng(2); snap(w, sr, 0, 0.0007, 2.4, 0, 16000, R); snap(w, sr, 0.0025, 0.003, 1.2, 0, 5200, R); knock(w, sr, 0.004, 0.8, 0.8); snap(w, sr, 0.052, 0.0006, 0.5, 0, 14000, R); return finish(w, sr, 0.7, 1.4) },
  /** A large soft key goes down: it gives before it lands. */
  press: (sr: number) => { const w = make(sr, 0.34), n = w[0].length; thud(w, sr, 0.012, 74, 0.05, 1); air(w, sr, { at: 0, len: 0.12, lo: [90, 70], hi: [700, 240], gain: 1.8, env: (u) => Math.min(1, u * 12) * Math.exp(-u * 4) * Math.min(1, (1 - u) * 20), seed: 156 }); strike(w, sr, 0.012, [[212, 0.016, 0.34], [495, 0.008, 0.14]]); for (const c of w) for (let i = 0; i < n; i++) c[i] *= Math.min(1, i / (0.012 * sr)) ** 1.5; return finish(w, sr, 0.6) },
  /** One letter of his name set into place. */
  type: (sr: number) => { const w = make(sr, 0.4); knock(w, sr, 0, 1.6); return finish(w, sr, 0.42, 1.2) },
  /** The key that splits the picture: the same knock with the weight of the arm behind it. */
  key: (sr: number) => { const w = make(sr, 0.5); knock(w, sr, 0, 1.25); thud(w, sr, 0, 62, 0.085, 0.8); return finish(w, sr, 0.62, 1.6) },
  crack: (sr: number) => { const w = make(sr, 0.8); { const R = rng(20); for (const [t, g] of [[0, 1], [0.03, 0.7], [0.09, 0.5]]) snap(w, sr, t, 0.03, 2.2 * g, 0, 520, R) } fracture(w, sr, 0.72, 8, 21, [0.15, -0.6]); thud(w, sr, 0.004, 46, 0.14, 1.1); return finish(w, sr, 0.66, 1.5) },
  /** The same crack in the sweet city. */
  split: (sr: number) => { const w = make(sr, 0.6); fracture(w, sr, 0.07, 3, 21, [0.15, 0]); fracture(w, sr, 0.55, 5, 77, [-0.1, 0.5]); return finish(w, sr, 0.5, 1.2) },
  /** Its shell coming off: flat shards, a lot of them, no bells. */
  shell: (sr: number) => {
    const w = make(sr, 1.3), R = rng(9)
for (let i = 0; i < 150; i++) { const t = R() ** 1.7 * 0.75, g = (1 - t / 0.8) * R.r(0.3, 1), p = R.r(-0.8, 0.8); snap(w, sr, t, R.r(0.0006, 0.003), 1.4 * g, p, R.r(5000, 15000), R); }
    air(w, sr, { at: 0, len: 0.5, lo: [1200, 2600], gain: 0.9, env: die(6), seed: 31 })
    return finish(w, sr, 0.5, 1.2)
  },
  /** Ground torn open along a line that runs away from him. */
  tear: (sr: number) => { const w = make(sr, 1.3), R = rng(81); thud(w, sr, 0, 41, 0.11, 1); let t = 0; while (t < 1.1) { const g = (1 - t / 1.25) * R.r(0.5, 1), p = R.r(-0.3, 0.3); snap(w, sr, t, R.r(0.004, 0.011), 1.6 * g, p, R.r(260, 900), R); if (R.chance(0.35)) snap(w, sr, t, 0.001, 0.5 * g, p, 6000, R); t += R.r(0.012, 0.034) } return finish(w, sr, 0.6, 1.5) },
  /** The city has arrived under the visitor. */
  arrive: (sr: number) => { const w = make(sr, 0.9); thud(w, sr, 0, 37, 0.19, 1); air(w, sr, { at: 0, len: 0.6, hi: [420, 120], gain: 2.6, env: die(6), seed: 12 }); crinkle(w, sr, 0.02, 0.5, 40, 0.12, (t) => 1 - t, 13); return finish(w, sr, 0.6, 1.3) },
  /** Shoes on stone, light. */
  land: (sr: number) => { const w = make(sr, 0.32); thud(w, sr, 0, 74, 0.05, 1); air(w, sr, { at: 0, len: 0.11, hi: [900, 260], gain: 2.4, env: die(6), seed: 15 }); air(w, sr, { at: 0.004, len: 0.07, lo: [2400, 3200], gain: 0.28, env: die(5), seed: 16 }); { const R = rng(17); snap(w, sr, 0, 0.0016, 1.1, 0, 9000, R); snap(w, sr, 0.018, 0.004, 0.5, 0, 3500, R) } return finish(w, sr, 0.5, 1.4) },
  /** Shoes on a tram roof: a sheet of metal that is not allowed to ring for long. */
  roof: (sr: number) => { const w = make(sr, 0.5); thud(w, sr, 0, 82, 0.05, 0.9); strike(w, sr, 0, [[330, 0.07, 0.5], [494, 0.05, 0.35], [784, 0.045, 0.22], [1210, 0.03, 0.14], [2090, 0.016, 0.1]], 0.9); air(w, sr, { at: 0, len: 0.08, hi: [1400, 400], gain: 1.6, env: die(6), seed: 18 }); return finish(w, sr, 0.5, 1.3) },
  /** A key as big as a house: a hollow block that goes down and shuts the air in under it. Nothing of the small key in it. */
  giant: (sr: number) => { const w = make(sr, 0.9), R = rng(70); strike(w, sr, 0, [[71, 0.075, 1], [118, 0.06, 0.7], [187, 0.045, 0.5], [301, 0.02, 0.28]], 1, 0, 0.25); air(w, sr, { at: 0.004, len: 0.16, lo: [90, 60], hi: [420, 170], gain: 1.4, env: die(6), seed: 71 }); snap(w, sr, 0, 0.004, 0.8, 0, 2400, R); snap(w, sr, 0.062, 0.011, 0.7, 0.1, 900, R); strike(w, sr, 0.062, [[142, 0.03, 0.5], [233, 0.02, 0.3]], 0.5, 0.1); return finish(w, sr, 0.72, 1.5) },
  /** A heavy leather pad dropped on a back, and its buckle after it. */
  seat: (sr: number) => { const w = make(sr, 0.4), R = rng(80); thud(w, sr, 0, 82, 0.055, 1); air(w, sr, { at: 0, len: 0.12, lo: [140, 100], hi: [1100, 300], gain: 2.6, env: die(6), seed: 81 }); snap(w, sr, 0, 0.007, 0.9, 0, 1200, R); snap(w, sr, 0.052, 0.0012, 0.9, 0.2, 6500, R); strike(w, sr, 0.052, [[2900, 0.008, 0.12], [4350, 0.005, 0.08]], 1, 0.2); return finish(w, sr, 0.55, 1.4) },
  /** Iron shoe on the strip: short, hard, no ring. */
  shoe: (sr: number) => { const w = make(sr, 0.35), R = rng(82); strike(w, sr, 0, [[196, 0.03, 0.9], [612, 0.018, 0.6], [1430, 0.012, 0.42], [2710, 0.008, 0.28]]); snap(w, sr, 0, 0.0012, 1.6, 0, 8000, R); snap(w, sr, 0.004, 0.006, 0.8, 0, 1700, R); thud(w, sr, 0, 98, 0.04, 0.7); return finish(w, sr, 0.58, 1.6) },
  /** Slack leather runs out, and is stopped by a hand. */
  rein: (sr: number) => { const w = make(sr, 0.36), R = rng(83); for (let i = 0; i < 9; i++) snap(w, sr, 0.0055 * i * (1 - i * 0.03), 0.0016, 0.18 + i * 0.05, 0.2 - i * 0.03, 2600, R); snap(w, sr, 0.052, 0.0035, 1.9, 0, 5200, R); snap(w, sr, 0.054, 0.012, 1, 0, 900, R); strike(w, sr, 0.052, [[164, 0.03, 0.5], [331, 0.016, 0.25]]); return finish(w, sr, 0.52, 1.5) },
  /** A steel pin goes home and the catch falls in behind it: the last word on the matter. */
  pin: (sr: number) => { const w = make(sr, 0.4), R = rng(84); snap(w, sr, 0, 0.0009, 1.7, 0, 9500, R); strike(w, sr, 0, [[870, 0.014, 0.5], [2140, 0.012, 0.34], [3480, 0.008, 0.2]]); thud(w, sr, 0.03, 70, 0.07, 1.1); snap(w, sr, 0.03, 0.004, 1.5, 0, 3200, R); strike(w, sr, 0.03, [[238, 0.03, 0.6], [1210, 0.012, 0.3]]); return finish(w, sr, 0.62, 1.6) },
  /** Paper torn, slowly at first, then all at once. */
  rip: (sr: number) => { const w = make(sr, 0.7), R = rng(72); let t = 0; while (t < 0.52) { const u = t / 0.52, g = (0.3 + 0.7 * u) * (R.chance(0.2) ? 1.5 : R.r(0.3, 0.9)), p = 0.3 - 0.6 * u; snap(w, sr, t, R.r(0.001, 0.004), 1.5 * g, p, R.r(900, 3200), R); if (R.chance(0.3)) snap(w, sr, t, R.r(0.004, 0.009), 1.1 * g, p, R.r(380, 800), R); t += R.r(0.003, 0.02) * (1.7 - u) } snap(w, sr, 0.53, 0.02, 1.7, -0.3, 700, R); snap(w, sr, 0.53, 0.003, 1.1, -0.3, 4500, R); return finish(w, sr, 0.45, 1.3) },
  /** Tyres find the road: grit that is thrown back, coarser and faster, and gone. */
  grip: (sr: number) => { const w = make(sr, 0.75), R = rng(73); let t = 0; while (t < 0.62) { const u = t / 0.62, g = Math.sin(Math.min(1, u * 1.6) * Math.PI / 2) * (1 - u) ** 0.7; snap(w, sr, t, R.r(0.0015, 0.006), 1.2 * g, R.r(-0.35, 0.35), R.r(700, 2600), R); t += 0.0105 * (1 - 0.72 * u) * R.r(0.6, 1.5) } air(w, sr, { at: 0, len: 0.5, lo: [120, 200], hi: [420, 900], gain: 0.9, env: swell(0.3), seed: 74 }); return finish(w, sr, 0.42, 1.2) },
  /** The slack of a key before it goes down: spring, then stem. */
  latch: (sr: number) => { const w = make(sr, 0.2), R = rng(75); snap(w, sr, 0, 0.0008, 1.4, 0, 9000, R); strike(w, sr, 0, [[2350, 0.006, 0.12], [3620, 0.004, 0.08]]); snap(w, sr, 0.034, 0.0012, 1, 0, 5200, R); snap(w, sr, 0.036, 0.006, 0.7, 0, 1300, R); snap(w, sr, 0.09, 0.0006, 0.35, 0, 11000, R); return finish(w, sr, 0.4, 1.2) },
  /** Tram bell: a small gong, struck twice. A5, so its minor third is C. */
  bell: (sr: number) => {
    const w = make(sr, 1.6), M: Mode[] = [[440, 0.16, 0.16], [880, 0.3, 0.6], [1046.5, 0.2, 0.22], [1760, 0.15, 0.34], [2411, 0.085, 0.2], [3730, 0.04, 0.12]]
    strike(w, sr, 0, M, 1, 0.12); strike(w, sr, 0.17, M, 0.8, 0.12); return finish(w, sr, 0.34)
  },
  /** A ferry somewhere behind the bridge: E and B, far off. */
  ferry: (sr: number) => {
    const w = make(sr, 2.6), n = w[0].length, dry = new Float32Array(n)
    for (const [f, g, d] of [[82.41, 1, 0], [82.9, 0.7, 1], [123.47, 0.6, 2], [164.81, 0.35, 3]]) {
      let lp = 0, l2 = 0
      for (let i = 0; i < n; i++) { const t = i / sr, e = Math.min(1, t / 0.28) ** 1.5 * Math.min(1, Math.max(0, (1.75 - t) / 0.5)), f1 = f * (1 - 0.018 * Math.exp(-t / 0.12)), ph = (t * f1 + d * 0.23) % 1; lp += ((ph * 2 - 1) - lp) * 0.055; l2 += (lp - l2) * 0.055; dry[i] += l2 * g * e }
    }
    // Two walls of houses answer it.
    for (const [ms, g, p] of [[0, 1, 0], [170, 0.42, -0.7], [310, 0.26, 0.7], [520, 0.13, -0.4]]) { const o = Math.round((ms / 1000) * sr); for (let i = o; i < n; i++) { const v = dry[i - o] * g; w[0][i] += v * Math.min(1, 1 - p); w[1][i] += v * Math.min(1, 1 + p) } }
    return finish(w, sr, 0.3)
  },
  /** One leaf moved through the air. */
  sheet: (sr: number) => { const w = make(sr, 0.5), R = rng(22); let t = 0; while (t < 0.34) { const u = t / 0.34, g = R.r(0.35, 1) * (0.5 + 0.5 * u); snap(w, sr, t, R.r(0.003, 0.009), 0.9 * g, 0.4 - 0.8 * u, R.r(500, 1500), R); if (R.chance(0.6)) snap(w, sr, t + R.r(0, 0.006), 0.0011, 0.8 * g, 0.4 - 0.8 * u, R.r(3000, 7000), R); t += R.r(0.012, 0.05) * (1.3 - 0.7 * u) } snap(w, sr, 0.35, 0.02, 1.3, -0.4, 420, R); snap(w, sr, 0.352, 0.004, 0.7, -0.4, 2600, R); return finish(w, sr, 0.36, 1.3) },
  /* The fight. Iron is a lot of dull modes that stop at once; nothing here is allowed to sing. */
  /** A blade as long as a house goes into the stone. */
  cleave: (sr: number) => { const w = make(sr, 1.2), R = rng(100); thud(w, sr, 0, 44, 0.16, 1.2); strike(w, sr, 0, [[131, 0.1, 0.7], [207, 0.075, 0.5], [349, 0.05, 0.36], [811, 0.03, 0.2], [1370, 0.02, 0.12]], 1, 0.1); snap(w, sr, 0, 0.003, 2, 0, 5200, R); snap(w, sr, 0.006, 0.03, 1.5, 0, 700, R); for (let i = 0; i < 26; i++) snap(w, sr, 0.05 + R() ** 1.6 * 0.6, R.r(0.002, 0.008), R.r(0.1, 0.5), R.r(-0.7, 0.7), R.r(500, 2600), R); return finish(w, sr, 0.9, 2) },
  /** His best blow, and that is all it does. */
  clink: (sr: number) => { const w = make(sr, 0.3), R = rng(101); snap(w, sr, 0, 0.0005, 1.4, 0.1, 15000, R); strike(w, sr, 0, [[2890, 0.03, 0.6], [4470, 0.022, 0.45], [6910, 0.012, 0.25]], 1, 0.1); return finish(w, sr, 0.45) },
  /** One strip of tape, pulled off in one go by somebody who is thinking of something else. */
  peel: (sr: number) => { const w = make(sr, 0.62), R = rng(102); let t = 0; while (t < 0.5) { const u = t / 0.5, g = 0.55 + 0.45 * Math.sin(u * 2.6); snap(w, sr, t, R.r(0.0006, 0.0016), 1.4 * g * R.r(0.6, 1), 0.1 + 0.5 * u, R.r(3000, 6500) * (1 + 0.5 * u), R); if (R.chance(0.4)) snap(w, sr, t, 0.0035, 0.7 * g, 0.1 + 0.5 * u, 1100, R); t += R.r(0.0026, 0.0052) * (1.15 - 0.4 * u) } snap(w, sr, 0.515, 0.0045, 2, 0.6, 2600, R); return finish(w, sr, 0.6, 1.6) },
  /** A rank of organ pipes folds, and its air goes out of it. */
  pipes: (sr: number) => { const w = make(sr, 1.5), R = rng(103), n = w[0].length; for (let k = 0; k < 5; k++) { const f0 = [82.4, 123.5, 164.8, 246.9, 329.6][k], from = 0.03 * k, p = -0.5 + 0.25 * k; let a = 0, b = 0, lp = 0; for (let i = Math.round(from * sr); i < n; i++) { const t = i / sr - from, f = f0 * 2 ** (-(0.32 + 0.05 * k) * Math.min(1.3, t / 0.62) ** 1.7), e = Math.min(1, t / 0.02) * Math.exp(-t * 3.1); a += (TAU * f) / sr; b += (TAU * f * 1.006) / sr; const s = Math.sin(a) + 0.5 * Math.sin(2 * b) + 0.36 * Math.sin(3 * a) + 0.2 * Math.sin(5 * b) + (R() - 0.5) * 0.7; lp += (s - lp) * 0.28; w[0][i] += lp * e * 0.2 * (1 - p); w[1][i] += lp * e * 0.2 * (1 + p) } } for (let i = 0; i < 6; i++) { const t = i * 0.055, f = 171 * 0.84 ** i, p = -0.6 + 0.24 * i; strike(w, sr, t, [[f, 0.045, 0.7], [f * 2.76, 0.026, 0.42], [f * 5.4, 0.013, 0.22]], 1, p); snap(w, sr, t, 0.006, 1.3, p, 2100, R) } thud(w, sr, 0, 52, 0.12, 1.3); snap(w, sr, 0, 0.014, 2.2, -0.2, 2100, R); snap(w, sr, 0.007, 0.009, 1.7, 0.1, 3300, R); return finish(w, sr, 0.85, 1.7) },
  /** Horn is dry: one break, the size of a tree, and then it lands. */
  horn: (sr: number) => { const w = make(sr, 1.2), R = rng(105); fracture(w, sr, 0.11, 4, 106, [0.1, 0.3]); snap(w, sr, 0, 0.018, 1.9, 0.1, 900, R); snap(w, sr, 0.028, 0.012, 1.3, 0.15, 1300, R); strike(w, sr, 0, [[163, 0.035, 1], [287, 0.022, 0.7], [610, 0.01, 0.4]]); thud(w, sr, 0, 61, 0.09, 1.1); thud(w, sr, 0.34, 49, 0.1, 0.9); snap(w, sr, 0.34, 0.022, 1.1, 0.3, 560, R); snap(w, sr, 0.47, 0.012, 0.5, 0.35, 900, R); return finish(w, sr, 0.88, 2) },
  /** A knee in armour. */
  knee: (sr: number) => { const w = make(sr, 1.1), R = rng(107); thud(w, sr, 0, 47, 0.15, 1.3); snap(w, sr, 0, 0.02, 1.4, 0, 620, R); snap(w, sr, 0, 0.013, 2.3, 0, 1900, R); snap(w, sr, 0.009, 0.008, 1.7, -0.2, 3000, R); for (const [t, g, f] of [[0, 1, 180], [0.036, 0.8, 236], [0.09, 0.55, 292], [0.17, 0.36, 214], [0.26, 0.2, 330]]) { strike(w, sr, t, [[f, 0.04, 0.5 * g], [f * 2.71, 0.022, 0.34 * g], [f * 5.2, 0.011, 0.2 * g]], 1, -0.2 + t); snap(w, sr, t, 0.003, 1.1 * g, -0.2 + t, 3600, R) } return finish(w, sr, 0.9, 2) },
  /** The last cut: an edge, and behind it something as heavy as a door that has been cut through. */
  slash: (sr: number) => { const w = make(sr, 0.9), R = rng(108); snap(w, sr, 0, 0.0011, 2.4, -0.2, 15000, R); air(w, sr, { at: 0, len: 0.2, lo: [2600, 700], hi: [15000, 3600], gain: 3, env: die(5), pan: [-0.7, 0.7], seed: 109 }); thud(w, sr, 0.004, 54, 0.12, 1.9); strike(w, sr, 0.004, [[131, 0.07, 1], [218, 0.05, 0.7], [407, 0.026, 0.45], [2210, 0.022, 0.24], [3390, 0.024, 0.2]], 1, -0.1); snap(w, sr, 0.004, 0.034, 2, 0, 520, R); snap(w, sr, 0.03, 0.02, 1.1, 0.2, 900, R); return finish(w, sr, 0.95, 2.2) },
  /** All of him, on the ground, and a second time when the rest of him follows. */
  fallen: (sr: number) => { const w = make(sr, 2.4), R = rng(141); thud(w, sr, 0, 33, 0.3, 2); thud(w, sr, 0, 57, 0.17, 1.4); snap(w, sr, 0, 0.07, 2.2, 0, 360, R); snap(w, sr, 0, 0.012, 1.8, 0, 1500, R); strike(w, sr, 0, [[119, 0.1, 0.7], [203, 0.06, 0.5]]); thud(w, sr, 0.29, 43, 0.16, 1.2); snap(w, sr, 0.29, 0.04, 1.3, 0.2, 480, R); air(w, sr, { at: 0, len: 1.9, lo: [40, 40], hi: [900, 120], gain: 2.6, env: die(4), seed: 110 }); for (let i = 0; i < 46; i++) { const t = 0.07 + R() ** 1.5 * 1.3, g = R.r(0.12, 0.6), p = R.r(-0.8, 0.8), big = R.chance(0.3); snap(w, sr, t, big ? R.r(0.014, 0.03) : R.r(0.002, 0.008), (big ? 1.2 : 0.8) * g, p, big ? R.r(260, 700) : R.r(900, 3200), R) } return finish(w, sr, 0.97, 2.1) },
  /** A blade as long as a street goes past, flat, and hits nothing. */
  swing: (sr: number) => { const w = make(sr, 0.85); air(w, sr, { at: 0, len: 0.8, lo: [70, 180], hi: [420, 1500], gain: 3.2, env: swell(0.42), pan: [-0.95, 0.95], seed: 142 }); air(w, sr, { at: 0.06, len: 0.62, lo: [700, 1900], hi: [1900, 6000], gain: 1.3, env: swell(0.5), pan: [-0.95, 0.95], seed: 143 }); return finish(w, sr, 0.7, 1.5) },
  /** Where the flat blow ends: something solid, and what flies off it. */
  smash: (sr: number) => { const w = make(sr, 1), R = rng(153); thud(w, sr, 0, 56, 0.11, 1.9); snap(w, sr, 0, 0.036, 2.2, 0.1, 480, R); snap(w, sr, 0, 0.009, 1.8, 0.1, 1700, R); strike(w, sr, 0, [[143, 0.05, 0.9], [251, 0.032, 0.6], [470, 0.018, 0.4]], 1, 0.1); for (let i = 0; i < 40; i++) { const t = 0.03 + R() ** 1.7 * 0.7; snap(w, sr, t, R.r(0.0012, 0.006), R.r(0.1, 0.55) * (1 - t / 0.8), R.r(-0.2, 0.9), R.r(900, 4200), R) } return finish(w, sr, 0.9, 2) },
  /** The creature in the armour, hit: air pushed out of something very large. No tone a singer could make. */
  groan: (sr: number) => beast(sr, 0.27, [1.15, 0.86], 154),
  /** The same, when the knee goes: longer, and it sinks. */
  moan: (sr: number) => beast(sr, 0.52, [1, 0.6], 155),
  /** The point of a sword that is too heavy now drags over stone. */
  scrape: (sr: number) => { const w = make(sr, 0.7), R = rng(144); let t = 0; while (t < 0.55) { const u = t / 0.55, g = Math.sin(u * Math.PI) ** 0.6; snap(w, sr, t, R.r(0.0012, 0.003), g * R.r(0.4, 1), -0.4 + 0.8 * u, R.r(1500, 3400), R); if (R.chance(0.3)) strike(w, sr, t, [[1830, 0.006, 0.18 * g], [2970, 0.005, 0.12 * g]], 1, -0.4 + 0.8 * u); t += R.r(0.005, 0.013) } return finish(w, sr, 0.42, 1.5) },
  /** His sword comes down point first and stays there, shivering. */
  stuck: (sr: number) => { const w = make(sr, 1.1), R = rng(145); snap(w, sr, 0, 0.004, 2, 0, 2600, R); snap(w, sr, 0, 0.026, 2.2, 0, 620, R); snap(w, sr, 0.03, 0.012, 1.3, 0.2, 1500, R); thud(w, sr, 0, 62, 0.08, 1.4); for (const [f, d, g] of [[247, 0.09, 0.55], [409, 0.12, 0.45], [677, 0.1, 0.34], [1310, 0.06, 0.2]]) { let ph = 0; const n = Math.round(0.8 * sr); for (let i = 0; i < n; i++) { const q = i / sr; ph += (TAU * f * (1 + 0.004 * Math.sin(TAU * 17 * q))) / sr; const v = Math.sin(ph) * g * Math.exp(-q / d) * (0.75 + 0.25 * Math.cos(TAU * 17 * q)); w[0][i] += v; w[1][i] += v } } return finish(w, sr, 0.6, 1.5) },

  /* The workshop. The drums own everything below 200 Hz and the snare; the crew works above and between them. */
  /** Seven pairs of rubber and tin feet, one at a time. */
  foot: (sr: number) => { const w = make(sr, 0.22), R = rng(111); snap(w, sr, 0, 0.0018, 1.8, 0, 4200, R); snap(w, sr, 0.002, 0.009, 1.2, 0, 1250, R); strike(w, sr, 0, [[238, 0.011, 0.5], [2714, 0.0035, 0.16]]); snap(w, sr, 0.031, 0.0013, 0.9, 0.05, 5600, R); snap(w, sr, 0.034, 0.006, 0.5, 0.05, 1700, R); return finish(w, sr, 0.62, 1.7) },
  /** Hammer on a peg: you hear the head, the peg and how far it still is from home. */
  hammer: (sr: number) => { const w = make(sr, 0.5), R = rng(112); snap(w, sr, 0, 0.0006, 2.8, 0, 15000, R); snap(w, sr, 0.0005, 0.012, 1.7, 0, 1100, R); strike(w, sr, 0, [[213, 0.03, 0.6], [2873, 0.055, 0.34], [4519, 0.045, 0.34], [6240, 0.03, 0.26], [8810, 0.016, 0.16]]); return finish(w, sr, 0.75, 1.8) },
  /** A block pushed over a deck: it sticks, it goes. */
  shove: (sr: number) => { const w = make(sr, 0.6), R = rng(113); let t = 0; while (t < 0.5) { const u = t / 0.5; snap(w, sr, t, R.r(0.004, 0.009), R.r(0.4, 1) * (0.5 + 0.5 * Math.sin(u * 3.1)), -0.3 + 0.6 * u, R.r(700, 1700), R); t += R.r(0.012, 0.026) * (1.2 - 0.5 * u) } return finish(w, sr, 0.42, 1.4) },
  /** The pane over the skylight, and the glass of the big board: one plate, then all its pieces on the way down. */
  glass: (sr: number) => { const w = make(sr, 1.7), R = rng(114); snap(w, sr, 0, 0.0012, 2.4, 0, 14000, R); snap(w, sr, 0, 0.012, 1.5, 0, 1700, R); thud(w, sr, 0, 92, 0.05, 0.8); fracture(w, sr, 0.16, 5, 115, [-0.4, 0.4]); for (let i = 0; i < 74; i++) { const t = 0.012 + R() ** 1.9 * 1.25, g = (1 - t / 1.35) * R.r(0.12, 0.6), f = R.r(2100, 7600), p = R.r(-0.9, 0.9); strike(w, sr, t, [[f, R.r(0.006, 0.026), g], [f * R.r(1.4, 1.75), 0.007, g * 0.6]], 1, p); snap(w, sr, t, 0.0007, g * 1.6, p, 14000, R) } return finish(w, sr, 0.85, 1.7) },
  /** An arm goes up on its ratchet, and holds. */
  servo: (sr: number) => { const w = make(sr, 0.4), R = rng(125); let t = 0, i = 0; while (t < 0.3) { const u = t / 0.3, g = 0.5 + 0.5 * Math.sin(u * 3); snap(w, sr, t, 0.0011, 1.1 * g * (i % 2 ? 0.6 : 1), 0, 4200, R); snap(w, sr, t, 0.0036, 0.6 * g, 0, 1300, R); t += 0.0215 - 0.009 * Math.sin(u * 3.1); i++ } snap(w, sr, 0.325, 0.002, 1.7, 0, 3600, R); snap(w, sr, 0.327, 0.009, 1, 0, 1000, R); return finish(w, sr, 0.5, 1.4) },
  /** A flag gets its wind: one crack of cloth, and then it runs out. */
  flag: (sr: number) => { const w = make(sr, 0.9), R = rng(126); snap(w, sr, 0, 0.007, 1.8, 0, 1900, R); snap(w, sr, 0, 0.0014, 1.2, 0, 6000, R); let t = 0.075; for (let i = 0; i < 9; i++) { const g = 0.95 * 0.76 ** i, p = 0.25 * (i % 2 ? 1 : -1); snap(w, sr, t, 0.013, g, p, 1050, R); air(w, sr, { at: t, len: 0.055, lo: [300, 500], hi: [2600, 1500], gain: 1.6 * g, env: swell(0.3), pan: [p, -p], seed: 127 + i }); t += 0.066 + 0.006 * i } return finish(w, sr, 0.5, 1.4) },
  /** Vesper, below the window: tyres on a wet street, and far away somebody who leans on his horn. */
  street: (sr: number) => { const w = make(sr, 4.2), n = w[0].length, dry = new Float32Array(n); air(w, sr, { at: 0.1, len: 3.3, lo: [420, 260], hi: [2600, 1500], gain: 2.2, env: swell(0.42), pan: [-0.8, 0.8], seed: 140 }); for (const [on, off] of [[1.15, 1.3], [1.42, 1.95]]) for (const f of [311, 392]) { let lp = 0; for (let i = Math.round(on * sr); i < Math.min(n, (off + 0.1) * sr); i++) { const t = i / sr, e = Math.min(1, (t - on) / 0.02) * Math.min(1, Math.max(0, (off + 0.06 - t) / 0.06)); lp += ((((f * t) % 1) - 0.5) * e - lp) * 0.07; dry[i] += lp } } for (const [ms, g, p] of [[0, 0.5, 0.4], [130, 0.42, -0.5], [290, 0.34, 0.6], [470, 0.24, -0.2], [690, 0.16, 0.3]]) { const o = Math.round((ms / 1000) * sr); for (let i = o; i < n; i++) { w[0][i] += dry[i - o] * g * (1 - p); w[1][i] += dry[i - o] * g * (1 + p) } } return finish(w, sr, 0.42) },
  /** The shutter comes down behind him, and it is dry again. */
  shutter: (sr: number) => { const w = make(sr, 0.55), R = rng(116); for (let i = 0; i < 9; i++) { const t = 0.022 * i * (1 - i * 0.03); snap(w, sr, t, 0.003, 0.4 + 0.05 * i, 0, 2300, R); strike(w, sr, t, [[540 + 30 * i, 0.008, 0.16]]) } thud(w, sr, 0.17, 88, 0.05, 1); snap(w, sr, 0.17, 0.006, 1.5, 0, 2000, R); return finish(w, sr, 0.5, 1.5) },
  /** A fingertip on a wet window. */
  finger: (sr: number) => { const w = make(sr, 0.9), R = rng(117); let t = 0, on = 0; while (t < 0.82) { const u = t / 0.82, g = Math.sin(u * Math.PI) ** 0.7 * (0.5 + 0.5 * Math.sin(u * 23) ** 2); on = 0.0021 * (1 - 0.35 * Math.sin(u * Math.PI)); strike(w, sr, t, [[1180 + 420 * Math.sin(u * 5), 0.0016, 0.3 * g]], 1, -0.1 + 0.25 * u); snap(w, sr, t, 0.0012, 0.35 * g, -0.1 + 0.25 * u, 3000, R); t += on * R.r(0.85, 1.15) } return finish(w, sr, 0.3) },
  /** A carriage door on its rail, thrown open. It is at its stop before his first heel comes down, 0.3 s after `C.s.door`. */
  door: (sr: number) => { const w = make(sr, 0.8), R = rng(118); snap(w, sr, 0, 0.003, 1.3, -0.2, 2600, R); let t = 0.03; while (t < 0.16) { const u = t / 0.16; snap(w, sr, t, R.r(0.002, 0.005), 0.6 * R.r(0.5, 1) * (0.5 + 0.5 * u), -0.3 + 0.7 * u, 1100, R); t += 0.0125 * (1.25 - 0.6 * u) } thud(w, sr, 0.17, 67, 0.05, 1.1); snap(w, sr, 0.17, 0.012, 1.7, 0.4, 900, R); snap(w, sr, 0.21, 0.005, 0.5, 0.4, 1700, R); return finish(w, sr, 0.6, 1.7) },
  /** The first breath of rain: air, and a few drops on wood. */
  drops: (sr: number) => { const w = make(sr, 2.4), R = rng(130); air(w, sr, { at: 0, len: 2.3, lo: [500, 900], hi: [2600, 4200], gain: 1.1, env: swell(0.25), pan: [0.4, -0.1], seed: 131 }); for (let i = 0; i < 46; i++) { const t = 0.05 + R() ** 1.3 * 2.1; snap(w, sr, t, R.r(0.0012, 0.004), R.r(0.1, 0.6) * (1 - t / 2.6), R.r(-0.7, 0.7), R.r(900, 3600), R) } return finish(w, sr, 0.35) },
  /** Everything is pulled back out of the street, faster and faster, and then there is nothing. */
  draw: (sr: number) => { const w = make(sr, 1.1), R = rng(134); air(w, sr, { at: 0, len: 1.02, lo: [70, 420], hi: [320, 3600], gain: 2.4, env: (u) => u ** 2.6 * Math.min(1, (1 - u) * 14), pan: [-0.6, 0.6], seed: 135 }); air(w, sr, { at: 0, len: 1.02, lo: [60, 300], hi: [260, 2600], gain: 2.4, env: (u) => u ** 2.6 * Math.min(1, (1 - u) * 14), pan: [0.6, -0.6], seed: 136 }); let t = 0.25; while (t < 0.98) { const u = t / 0.98; snap(w, sr, t, R.r(0.002, 0.006), 0.5 * u ** 3, R.r(-0.7, 0.7), R.r(900, 2600), R); t += R.r(0.012, 0.05) * (1.4 - u) } return finish(w, sr, 0.6) },
  /** Sheet upon sheet is pulled off the houses and rolls up: a crowd of paper over something low. It stops when the wave stands. */
  gather: (sr: number) => { const w = make(sr, 2.2), R = rng(146); let t = 0; while (t < 2.1) { const u = t / 2.1; snap(w, sr, t, R.r(0.002, 0.007) * (1 + u), (0.15 + 0.85 * u ** 1.6) * R.r(0.2, 1), R.r(-0.9, 0.9), R.r(600, 2600), R); t += R.r(0.003, 0.018) * (1.5 - u) } air(w, sr, { at: 0, len: 2.15, lo: [45, 90], hi: [160, 700], gain: 3, env: (u) => u ** 1.7 * Math.min(1, (1 - u) * 12), pan: [-0.3, 0.3], seed: 147 }); return finish(w, sr, 0.6, 1.3) },
  /** A street of ink and paper comes down at once, wide and low, and runs away between the houses. */
  wave: (sr: number) => { const w = make(sr, 3.6), R = rng(137); thud(w, sr, 0, 31, 0.36, 1.7); thud(w, sr, 0.05, 47, 0.22, 1.1); for (const [q, p] of [[0, -0.8], [0.03, 0.8], [0.075, 0]] as const) { snap(w, sr, q, 0.07, 1.5, p, 420, R); air(w, sr, { at: q, len: 2.9, lo: [45, 60], hi: [1500, 170], gain: 2.6, env: die(2.6), pan: [p, -p * 0.4], seed: 138 + Math.round(p * 10) }) } for (let i = 0; i < 260; i++) { const t = 0.02 + R() ** 2.1 * 2.7, g = (1 - t / 2.9) ** 1.4 * R.r(0.1, 0.55); snap(w, sr, t, R.r(0.002, 0.012), g, R.r(-0.95, 0.95), R.r(380, 1900) * (1 - 0.18 * t), R) } return finish(w, sr, 0.95, 1.8) },
  /** The cover of the book, thick as a door: the spine gives in three cracks, then the board goes over. */
  board: (sr: number) => { const w = make(sr, 0.6), R = rng(24); for (const [t, g, f] of [[0, 0.7, 340], [0.07, 1, 270], [0.16, 0.6, 400]]) { strike(w, sr, t, [[f, 0.014, 0.5 * g], [f * 1.93, 0.009, 0.3 * g]], 1, 0.2); snap(w, sr, t, 0.006, 1.3 * g, 0.2, 1500, R); snap(w, sr, t + 0.004, 0.0012, 0.6 * g, 0.2, 5200, R) } air(w, sr, { at: 0.14, len: 0.3, lo: [50, 60], hi: [240, 420], gain: 2.2, env: swell(0.7), pan: [0.2, -0.3], seed: 26 }); return finish(w, sr, 0.5, 1.4) },
  /** A heavy cover or leaf falls flat. */
  slap: (sr: number) => { const w = make(sr, 0.5); thud(w, sr, 0, 88, 0.05, 1); air(w, sr, { at: 0, len: 0.16, hi: [3800, 500], gain: 2.6, env: die(8), seed: 25 }); crinkle(w, sr, 0.015, 0.3, 60, 0.35, (t) => (1 - t) ** 2, 26); return finish(w, sr, 0.55, 1.5) },
  /** He stamps and the ink takes colour. */
  stomp: (sr: number) => { const w = make(sr, 1); thud(w, sr, 0, 49, 0.15, 1.2); knock(w, sr, 0, 2.4, 0.5); air(w, sr, { at: 0, len: 0.25, hi: [2600, 300], gain: 2.2, env: die(7), seed: 28 }); crinkle(w, sr, 0.03, 0.7, 110, 0.35, (t) => (1 - t) ** 1.5, 29, [-0.5, 0.5]); return finish(w, sr, 0.68, 1.6) },
}

/* ---- Loops: seamless by construction, everything is written round the circle. ---- */
export type Bed = keyof typeof BEDS
const round = (sr: number, sec: number, f: (put: (i: number, l: number, r: number) => void, n: number) => void, peak: number): Wave => {
  const n = Math.round(sr * sec), w: Wave = [new Float32Array(n), new Float32Array(n)]
  f((i, l, r) => { const k = ((i % n) + n) % n; w[0][k] += l; w[1][k] += r }, n)
  let m = 0; for (const c of w) for (const v of c) m = Math.max(m, Math.abs(v))
  for (const c of w) for (let i = 0; i < n; i++) c[i] *= peak / m
  return w
}
/** Filtered noise whose filter has already settled when the loop begins. */
const hiss = (n: number, k: number, seed: number) => { const R = rng(seed), src = Float32Array.from({ length: n }, () => R() * 2 - 1), out = new Float32Array(n); let a = 0, b = 0; for (let i = 0; i < 2 * n; i++) { a += (src[i % n] - a) * k; b += (a - b) * k; if (i >= n) out[i - n] = b } return out }
export const BEDS = {
  /** Wheels under a carriage at night: heard through the floor. */
  train: (sr: number) => round(sr, 5.3, (put, n) => { const a = hiss(n, 0.016, 53), b = hiss(n, 0.016, 54), c = hiss(n, 0.11, 55); for (let i = 0; i < n; i++) { const s = 0.82 + 0.18 * Math.sin((TAU * 3 * i) / n), h = 0.05 * c[i] * (0.6 + 0.4 * Math.sin((TAU * 4 * i) / n)); put(i, a[i] * s + h, b[i] * s + h) } }, 0.8),
  /** What a standing wave of ink and paper does: it leans, low, and its sheets rub against each other. */
  crest: (sr: number) => round(sr, 6.7, (put, n) => { const R = rng(148), a = hiss(n, 0.009, 149), b = hiss(n, 0.009, 150), c = hiss(n, 0.2, 151), d = hiss(n, 0.2, 152); for (let i = 0; i < n; i++) { const s = 0.75 + 0.25 * Math.sin((TAU * 2 * i) / n), r = 0.09 * Math.max(0, Math.sin((TAU * 5 * i) / n + 1)) ** 2 + 0.03; put(i, a[i] * 2.4 * s + c[i] * r, b[i] * 2.4 * s + d[i] * r) } for (let k = 0; k < 420; k++) { const at = Math.floor(R() * n), g = R.r(0.02, 0.12), p = R(), e = Math.exp(-1 / (R.r(0.002, 0.007) * sr)); let v = 0, m = g; for (let i = 0; i < sr * 0.03; i++) { v += (R() * 2 - 1 - v) * 0.22; put(at + i, v * m * (1 - p) * 2, v * m * p * 2); m *= e } } }, 0.8),
  /** Rail joints, two axles and two axles, not quite even. They leave with the heart. */
  joints: (sr: number) => { const w = make(sr, 5.62), R = rng(119); for (let k = 0; k < 4; k++) for (const [t, g] of [[0, 1], [0.135, 0.8], [0.5, 0.62], [0.63, 0.5]]) { const at = 0.05 + k * 1.405 + t + R.r(-0.006, 0.006); if (at > 5.4) continue; strike(w, sr, at, [[104, 0.028, 0.8 * g], [233, 0.018, 0.45 * g], [612, 0.007, 0.16 * g]], 1, -0.25 + t * 0.7); snap(w, sr, at, 0.004, 0.5 * g, -0.25 + t * 0.7, 1300, R) } return finish(w, sr, 0.7) },
  /** Another world for a moment: rain on a roof of tin and stone, and a city that hums below it. */
  rain: (sr: number) => round(sr, 5.9, (put, n) => {
    const R = rng(120), a = hiss(n, 0.75, 121), b = hiss(n, 0.75, 122), l = hiss(n, 0.012, 123), m = hiss(n, 0.012, 124); for (let i = 0; i < n; i++) { const g = 0.8 + 0.2 * Math.sin((TAU * 2 * i) / n); put(i, a[i] * 0.2 * g + l[i] * 1.5, b[i] * 0.2 * g + m[i] * 1.5) }
    for (let d = 0; d < 520; d++) { const at = Math.floor(R() * n), big = R.chance(0.07), g = big ? R.r(0.12, 0.3) : R.r(0.015, 0.09), f = big ? R.r(500, 1300) : R.r(1800, 5200), p = R(), k = Math.exp(-1 / ((big ? 0.006 : 0.0015) * sr)); let e = g; for (let i = 0; i < sr * 0.03; i++) { const v = Math.sin((TAU * f * i) / sr) * e * (0.5 + R()); put(at + i, v * (1 - p), v * p); e *= k } }
  }, 0.8),
  wind: (sr: number) => round(sr, 3.1, (put, n) => { const a = hiss(n, 0.4, 51), b = hiss(n, 0.4, 52); for (let i = 0; i < n; i++) put(i, a[i], b[i]) }, 0.8),
}
