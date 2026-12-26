import { Curves, type Key } from '../../camera'
import type { V3 } from '../../core/kit'
import { mix, smooth, span } from '../../core/rand'
import type { Leg } from '../../score'
import { toWorld } from '../../world/site'
import { KART, ROAD, T } from '../popup/score'

/**
 * Klipler: three music videos leave their screens, and each rules the city by its own graphic law until the
 * next one takes it. Same local frame as before: x along the road, y up, z toward the first visitor's side.
 */
/** The fourth clip stands between the sign and Merge Conflict: everything later moved on by this much film and this much road. */
export const LATER = { p: 0.15, x: 300 }
/** A moment of the later clips, as it was timed before the fourth one came. */
export const later = (p: number) => +(p + LATER.p).toFixed(5)
const q = later
export const C = {
  start: T.end,
  /** The red sky goes out in steps; the sign over the road is the title. */
  dusk: [1.411, 1.434], sign: [1.4365, 1.462],
  /**
   * You're Absolutely Wrong: a sweet city is laid over ours in windows, cracks from under her feet, and on ENOUGH it comes off.
   * `break[0]` is the frame ENOUGH lands on.
   */
  w: { on: 1.4625, law: [1.4795, 1.503], crack: [1.5215, 1.531], break: [1.5355, 1.556], text: [1.554, 1.586], off: 1.625,
    /** She turns to ink and pours into the crack; the crack swells and runs ahead; only then he drives, along it. */ pour: [1.5865, 1.6015], run: [1.5945, 1.6275], go: 1.6005 },
  /** Merge Conflict: the clip plays, its border leaves the screen, the two follow it out; then one line, two hands. */
  m: { on: q(1.459), split: q(1.484), out: [q(1.489), q(1.5005)], fight: [q(1.5005), q(1.517)], text: [q(1.5165), q(1.546)], merge: [1.7066, 1.709], off: q(1.584),
    /** Calm before the storm. The fight dies and the quiet picture stands; the key goes down; light and breath climb; the hit, where the two faces and the gradient start. The sound binds to these four. */
    hush: [1.6957, 1.699], press: 1.7003, rise: [1.7006, 1.7066], burst: 1.7066,
    /** The key under a hand that pushes the film: it begins to sink, it gives way (from here nothing waits for the hand, `RUNS` in rests.ts), and `press` is the bottom. */ ready: 1.7, give: 1.7001,
    /** Where the song begins to climb. */ climb: 1.7015 },
  /** Her Sabah Baştan: night on the left, morning on the right, and he drives from one into the other. */
  s: { lift: [1.7445, 1.755], trace: [1.755, 1.764],
    /** The rest at the window ends. One swipe: the door opens on this frame, he runs, and the night gathers into the wave. */
    door: 1.7715, run: [1.7745, 1.794], rise: [1.787, 1.803],
    /** The wave is held as long as `text` stands. Next swipe: the lip comes down, and from `morning` on the page is empty. */
    break: 1.818, morning: 1.829,
    on: q(1.578), law: [q(1.584), q(1.602)], text: [1.8035, 1.8175], off: q(1.69) },
  /** Vorathul: footage, claws, out, over the city; then the bar. */
  v: { blows: [
    { id: 'cleave', p: 1.9268, weight: .95, damage: 0 },
    { id: 'parry', p: 1.9281, weight: .36, damage: 1 },
    { id: 'sweep', p: 1.9322, weight: .8, damage: 0 },
    { id: 'wings', p: 1.9482, weight: .69, damage: 12 },
    { id: 'horn', p: 1.953, weight: .76, damage: 16 },
    { id: 'stumble', p: 1.9572, weight: .3, damage: 0 },
    { id: 'knee', p: 1.9608, weight: .84, damage: 17 },
    { id: 'last', p: 1.9668, weight: 1, damage: 14 },
    { id: 'stuck', p: 1.9695, weight: .5, damage: 0 },
    { id: 'crash', p: 1.9734, weight: .95, damage: 0 },
  ], patch: 40, grip: [1.9352, 1.9365], tear: [1.9365, 1.9425], release: 1.946,
    on: q(1.67), law: [q(1.703), q(1.722)], claw: [q(1.7275), q(1.7375)], head: [q(1.7365), q(1.7515)], out: [q(1.7515), q(1.7685)], text: [q(1.77), q(1.806)], drain: [q(1.772), q(1.828)] },
  /** The empty bar falls and is a railway. */
  fall: [q(1.83), q(1.849)], day: [q(1.8385), q(1.861)], end: q(1.88),
} as const
/**
 * Remaining film loops. The carriage is layered artwork driven by the hand.
 */
/** From the press on the song is in its final chorus, whose bars are a hair longer: its first downbeat, and one bar. */
const CHORUS = { from: 160.058, bar: 1.3363 }
/** The second of the first part that stands at the same place in its bar, so that one wall goes with both. */
export const sameBeat = (song: number) => (song < 150 ? song : LOOPS.merge.from + ((song - CHORUS.from) / CHORUS.bar) * LOOPS.merge.bar)
export const LOOPS = { merge: { from: 49.28, length: 1.329, bar: 1.329 }, vorathul: { from: 85.78, length: 3.95, bar: 3.95 } } as const
/** One moment of the fight by its name. */
export const blow = (id: (typeof C.v.blows)[number]['id']) => C.v.blows.find((b) => b.id === id)!
/** One film second between the last cut and the crash (pace.ts). */
export const SLOW = 0.0033
export const Z = ROAD.z
/** The later clips keep their own ruler: their x counts from here on, and this puts it on the road. */
export const late = (x: number, y: number, z: number): V3 => toWorld(x + LATER.x, y, z)
/** Where the sets stand along the road. */
export const SIGN = { x: 792, w: 66 }
/** She stands astride the road; his ruler, not the later one. The bubble is at her shoulder, the clip's own screen across from it. */
export const GIRL = { x: 992, h: 106 }
export const MONITOR = { x: 984, y: 34, z: -60, w: 40, h: 23.75 }
export const BUBBLE = { x: 982, y0: 25, y1: 47.5, z0: 36, z1: 90 }
/** The crack down the middle of the road, metres off the centre line. The shell splits along it and the road keeps it. */
const zig = [0.6, -1.3, 1.7, -0.7, 1.2, -1.9, 0.9, -1.1, 2, -0.5, 1.4, -1.6, 0.8, -1.2, 1.8, -0.9]
export const crackZ = (x: number) => { const u = Math.abs(x - GIRL.x) / 9, i = Math.floor(u), e = Math.min(1, u); return e * mix(zig[i % 16], zig[(i + 1) % 16], u - i) }
export const MERGE = { x: 990, y: 62, w: 98, h: 55.1 }
export const DAWN = 1168
export const SABAH = { x: DAWN - 23, y: 38, w: 122, h: 68.625, z: -8 }
export const BOSS = { x: 1575, y: 58, w: 150, h: 84.4 }
export const PARK2 = { x: 1384, z: Z + 11 }
export const STAND: V3 = [1402, 0.45, Z]

/* ---- The way he drives ---- */
const X: [number, number][] = [[1.39, 497.3], [C.start, 614.6], [1.436, 690], [1.462, 713], [1.478, 829], [1.5, 887], [1.51, 900], [C.w.crack[0], 903], [C.w.break[1], 903], [C.w.text[1], 908], [C.w.go, 908],
  ...([[1.484, 862], [1.5005, 893], [1.546, 903], [1.5595, 909], [1.57, 916], [1.584, 1046], [1.61, 1118], [1.624, 1140], [1.655, 1153], [1.69, 1262], [1.722, 1372], [1.7285, PARK2.x], [2.2, PARK2.x]] as const).map(([p, x]): [number, number] => [q(p), x + LATER.x])]
const xC = new Curves(X.map((q) => q[0]), X.map((q) => [q[1]]), X.map((q) => q[1] === PARK2.x + LATER.x))
const lane: [number, number][] = [[C.start, Z + 3], [1.433, Z], [q(1.69), Z], [q(1.7285), PARK2.z]]
const zC = new Curves(lane.map((q) => q[0]), lane.map((q) => [q[1]]), lane.map(() => true))
/** Her Sabah Baştan bends that line between its own two ends and leaves everything outside them alone: at the window, along the shops, before the wave, on the page. */
const DETOUR = [[1.754, 1096], [1.7655, 1121], [1.7705, 1125], [C.s.run[0], 1131], [C.s.rise[0], 1190], [1.794, 1212], [C.s.text[0], 1224], [1.8165, 1238], [C.s.morning, 1265], [1.8375, 1274], [1.8455, 1285]]
const bent = new Curves([C.m.off, ...DETOUR.map(([p]) => p), C.v.law[0]], [[0], ...DETOUR.map(([p, x]) => [x + LATER.x - xC.at(p)[0]]), [0]], [])
export const cruise = (p: number) => ({ x: xC.at(p)[0] + bent.at(p)[0], z: zC.at(p)[0] })
export const PARKED = q(1.7285), OUT_OF_KART = q(1.7355)
const seat = (p: number): V3 => { const k = cruise(p); return toWorld(k.x - 0.3 * KART, 0.46 + 0.66 * KART, k.z) }
/** The giant has gone down, and the one man who did not kneel takes a few steps toward him. The next district finds him there. */
export const STEP = { x: 9, p0: 1.9645, p1: 1.9692 }
/** Where the cleave goes into the road: exactly where the visitor's man was standing. */
export const STRUCK: V3 = [1398, 0.45, Z]
export function clipLegs(): Leg[] {
  const here = () => late(...STAND), near = () => late(STAND[0] + STEP.x, STAND[1], STAND[2])
  const at = (x: number, y: number, side: number) => () => late(x, y, Z + side)
  const aside = at(1402, .45, -14.5), guard = at(1405, 7, -9), flung = at(1395, .45, -11), over = at(1396, 19, -3), landed = at(1395, .45, -8)
  const left = at(1410, .45, -12), right = at(1410, .45, 12), through = at(1420, .45, 1)
  const [parry, sweep, wings, horn, knee, last] = (['parry', 'sweep', 'wings', 'horn', 'knee', 'last'] as const).map((id) => blow(id).p)
  // Hold the contact drawing on the way across. The actor's original leg
  // solver needs a positive apex even for a landing with both feet planted.
  const dash = (p0: number, hit: number, p1: number, a: Leg['a'], b: Leg['b'], height: number, side: number): Leg[] => {
    // Time runs slower after the last cut.
    const still = hit === last ? .0005 : .0012, up = at(1410, height, -side * (hit === last ? 13 : 6))
    return [
      { p0, p1: hit, a, b: up, how: 'jump', apex: 1, lead: .16 },
      { p0: hit, p1: hit + still, a: up, b: up, how: 'jump', apex: .001, settle: .99, into: 'run-side' },
      { p0: hit + still, p1, a: up, b, how: 'jump', apex: 1.8, settle: .15 },
    ]
  }
  return [
    { p0: PARKED, p1: OUT_OF_KART, a: seat, b: here, how: 'jump', apex: 7, lead: 0.12, settle: 0.16 },
    { p0: OUT_OF_KART, p1: 1.9249, a: here, b: here, how: 'face' },
    // Off the spot while the blade is already on its way down: it lands where he stood.
    { p0: 1.9249, p1: 1.9274, a: here, b: aside, how: 'jump', apex: 3, lead: .4, settle: .18 },
    { p0: 1.9274, p1: parry, a: aside, b: guard, how: 'jump', apex: 1.7, lead: .11 },
    { p0: parry, p1: parry + .0007, a: guard, b: guard, how: 'jump', apex: .001, settle: .99, into: 'run-side' },
    { p0: parry + .0007, p1: 1.9304, a: guard, b: flung, how: 'jump', apex: 3, settle: .3 },
    { p0: 1.9304, p1: sweep - .0002, a: flung, b: over, how: 'jump', apex: .6, lead: .45 },
    { p0: sweep - .0002, p1: sweep + .0007, a: over, b: over, how: 'jump', apex: .001, settle: 0 },
    { p0: sweep + .0007, p1: 1.9346, a: over, b: landed, how: 'jump', apex: .6, settle: .3 },
    { p0: 1.9346, p1: C.v.release, a: landed, b: landed, how: 'face' },
    ...dash(C.v.release, wings, 1.9507, landed, right, 9, 1),
    ...dash(1.9507, horn, 1.9552, right, left, 15, -1),
    // The last attack does not even make him jump: he walks through under it.
    { p0: 1.9552, p1: 1.959, a: left, b: through, how: 'run' },
    ...dash(1.959, knee, STEP.p0, through, right, 6, 1),
    ...dash(STEP.p0, last, STEP.p1, right, near, 14, -1),
    { p0: STEP.p1, p1: 9, a: near, b: near, how: 'face' },
  ]
}

/* ---- Laws: where each one starts, and how far it has come ---- */
export const LAWS: { from: V3; t: readonly [number, number]; reach: number }[] = [
  { from: [2100 + LATER.x, 0, Z], t: C.dusk, reach: 1700 },
  // The fourth clip lies over everything at once (see `skin` in build.ts), so its row is set there.
  { from: [0, 0, 0], t: [9, 9], reach: 0 },
  { from: [MERGE.x + LATER.x, MERGE.y - 20, Z], t: [C.m.split, C.m.out[1]], reach: 420 },
  { from: [DAWN + LATER.x, 30, SABAH.z], t: C.s.law, reach: 420 },
  { from: [BOSS.x + LATER.x, BOSS.y, Z], t: C.v.law, reach: 900 },
  { from: [BOSS.x + LATER.x - 120, 0, Z], t: C.day, reach: 2400 },
]
export const reachOf = (i: number, p: number) => { const l = LAWS[i], t = span(p, l.t[0], l.t[1]); return t <= 0 ? -99 : t >= 1 ? 9999 : l.reach * (0.25 * t + 0.75 * t * t) }
/** The border fights: three shoves, each weaker, then it stands. Metres to the side. */
export const shove = (p: number) => { const t = span(p, ...C.m.fight); return t <= 0 || t >= 1 ? 0 : Math.sin(t * Math.PI * 4) * 26 * (1 - t) }
/** How torn the border is, in metres. */
export const torn = (p: number) => mix(26, 5, smooth(span(p, C.m.fight[0], C.m.fight[1])))
export const spring = (t: number) => { const u = Math.min(1, Math.max(0, t)) - 1; return 1 + 2.05 * u * u * u + 1.05 * u * u }

/** Between his landing and the fall of the bar the lens only gives way under the blows: a kick, half of it back, still. */
function jolts(S: typeof late): Key[] {
  const a = C.v.out[1], b = C.v.drain[1]
  const key = (p: number, x = 0, y = 0, z = 0, roll = 0): Key => { const t = span(p, a, b); return { p, hold: true, roll, fov: mix(52, 51.5, t), pos: S(mix(1296, 1299, t) + x, 25 + y, Z + z), at: S(1500, 56 + y * .4, Z + z * .4), m: { pos: S(mix(1284, 1286, t) + x, 32 + y, Z + z), at: S(1500, 54 + y * .4, Z + z * .4), fov: mix(54, 53.5, t), roll: roll * .8 } } }
  const kick: [number, number, number, number, number, number][] = [
    [blow('cleave').p, .0085, 5, -4.2, 0, 1.5], [blow('sweep').p, .0085, 0, 0, -4, -1.4], [blow('wings').p, .015, 2, 0, 1.6, -.8], [blow('horn').p, .015, 2, 0, -1.6, .8],
    [blow('knee').p + .0015, .015, 0, -3, 0, -.8], [blow('last').p, SLOW, 9, 0, 2, 1.6], [blow('stuck').p, SLOW, 0, -1.6, 0, .5], [blow('crash').p, .015, 0, -5, 0, -1.4],
  ]
  return kick.flatMap(([p, sec, x, y, z, r]) => [key(p - .00005), key(p + sec * .016, x, y, z, r), key(p + sec * .055, -x * .4, -y * .45, -z * .4, -r * .45), key(p + sec * .1, x * .15, y * .18, z * .15, r * .15), key(p + sec * .16)])
}

/** Half the width of a cut, and where the second one falls: under water (night/plan.ts). */
const CUT = 0.00002
export const UNDER = (C.s.break + C.s.morning) / 2 + 0.0008
type Shot = (p: number, nx: number, ny: number, d: number, yaw: number, pitch: number, roll: number, fov: number, tall?: { nx?: number; ny?: number; d?: number; fov?: number }) => Key
const S = late
export function clipKeys(_: Shot): Key[] {
  /** From behind the kart, straight down the road. */
  const behind = (p: number, back: number, y: number, atY: number, fov: number, roll = 0, m: { back?: number; y?: number; atY?: number; fov?: number; shift?: [number, number] } = {}): Key => {
    const { x } = cruise(p), at = (b: number, h: number, y1: number) => ({ pos: toWorld(x - b, h, Z), at: toWorld(x + 100, y1, Z) })
    return { p, ...at(back, y, atY), roll, fov, m: { ...at(m.back ?? back * 1.25, m.y ?? y * 1.3, m.atY ?? atY), fov: m.fov ?? fov, shift: m.shift } }
  }
  /** A tall window gives her less width to stand in: come closer with the lens, not with the kart. */
  const NARROW = { fov: 48, atY: 47 }
  return [
    behind(1.436, 34, 13, 17, 54),
    behind(1.462, 33, 12.6, 18, 54),
    behind(1.476, 32, 9, 30, 60, -1.5),
    behind(1.492, 36, 11, 39, 60, 1),
    behind(1.5105, 38.6, 12, 41, 59, 0, NARROW),
    // From here to the blow the lens does not move at all: the glass is cracking, not the camera.
    { ...behind(C.w.crack[0], 38, 12, 41, 59, 0, NARROW), hold: true },
    { ...behind(C.w.break[0], 38, 12, 41, 59, 0, NARROW), hold: true },
    behind(C.w.break[0] + 0.0018, 40, 12.4, 40.5, 61.2, -2, NARROW),
    behind(C.w.break[0] + 0.0062, 38.8, 12.1, 41.6, 59.8, 0.8, NARROW),
    behind(C.w.break[1], 38, 12, 41, 59, 0, NARROW),
    { ...behind(C.w.text[1], 37.5, 12, 41, 58.6, 0, NARROW), hold: true },
    // Never nearer to her than this. The lens backs off and rises while she goes, until the road and its crack are the picture.
    behind(1.5945, 40, 14.5, 36, 59.5, 0, { fov: 49, atY: 41 }),
    behind(C.w.go, 43, 18, 25, 60, 0, { fov: 51, atY: 29 }),
    behind(1.612, 39, 16, 21, 60, -1),
    behind(q(1.476), 32, 9, 34, 60, -2),
    behind(q(1.4865), 36, 11, 38, 60, 2),
    behind(q(1.5005), 40, 12, 41, 60),
    behind(q(1.546), 38, 12, 41, 59),
    behind(q(1.558), 41, 11, 41, 60, 1.5),
    behind(q(1.57), 40, 11, 41, 60),
    // Out from under the wall first, then round to the side: the near houses end at x 1030.
    behind(q(1.577), 34, 10, 24, 60, -2),
    { p: q(1.5845), pos: S(1016, 13, Z + 11), at: S(1090, 21, Z - 9), roll: -2, fov: 58 },
    { p: q(1.592), pos: S(1058, 18, Z + 48), at: S(1094, 23, Z - 26), roll: -1, fov: 56, m: { pos: S(1062, 23, Z + 66), at: S(1088, 24, Z - 26), fov: 54 } },
    { p: q(1.604), pos: S(1122, 25, Z + 88), at: S(1132, 31, -8), roll: 0, fov: 50, m: { pos: S(1122, 30, Z + 122), at: S(1136, 24, -8), fov: 50 } },
    { p: 1.7655, pos: S(1152, 28, Z + 90), at: S(1161, 35, -8), roll: 0, fov: 49, m: { pos: S(1148, 24, Z + 86), at: S(1151, 43, -8), fov: 49 } },
    { p: 1.7705, pos: S(1153, 28, Z + 89), at: S(1161, 35, -8), roll: 0, fov: 49, hold: true, m: { pos: S(1149, 24, Z + 85), at: S(1151, 43, -8), fov: 49 } },
    { p: 1.7732, pos: S(1156, 32, Z + 62), at: S(1158, 34, -8), roll: 0, fov: 49 },
    { p: C.s.run[0] - CUT, pos: S(1158, 34, Z + 46), at: S(1158, 34, -8), roll: 0, fov: 50, hold: true },
    // He has jumped over the lens: from the back of his shirt on we are beside him.
    ...([[C.s.run[0] + CUT, 5, 7.4, 7.2, 12.4, 0], [1.7768, 36, 9, 12.5, 15, -2.5], [1.783, 40, 10, 14.5, 15, -1], [1.788, 50, 13, 18, 11, 0]] as const).map(([p, back, y, atY, dx, roll], i): Key => {
      const x = cruise(p).x - LATER.x + dx
      return { p, pos: S(x - (i ? 4 : 0), y, Z - 5 + back), at: S(x, atY, 0), roll, fov: 44, hold: !i }
    }),
    { p: 1.7955, pos: S(1200, 30, Z + 92), at: S(1184, 38, 0), roll: 1.5, fov: 48, m: { pos: S(1180, 32, Z + 104), at: S(1174, 46, 0), fov: 48 } },
    { p: C.s.rise[1], pos: S(1163, 46, Z + 131), at: S(1163, 53, 0), roll: 0, fov: 50, m: { pos: S(1166, 50, Z + 119), at: S(1166, 62, 0), fov: 49 } },
    { p: 1.8165, pos: S(1164, 45.5, Z + 128), at: S(1164, 53, 0), roll: 0, fov: 50, hold: true, m: { pos: S(1167, 50, Z + 117), at: S(1167, 62, 0), fov: 49 } },
    { p: UNDER - CUT, pos: S(1180, 40, Z + 126), at: S(1184, 40, 0), roll: -2, fov: 52, hold: true },
    // The water was over the lens. What it leaves behind is a page with somebody on it.
    { p: UNDER + CUT, pos: S(1260, 9, Z + 30), at: S(1262, 11.5, 0), roll: 0, fov: 44, hold: true, m: { pos: S(1256.5, 10, Z + 37), at: S(1256.5, 14, 0), fov: 44 } },
    { p: 1.8375, pos: S(1260, 9, Z + 28.5), at: S(1263, 11.5, 0), roll: 0, fov: 44, m: { pos: S(1257, 10, Z + 36), at: S(1257.5, 14, 0), fov: 44 } },
    // Solved so that the next key keeps the speed it always had: from there on this is the old way into Vorathul's street.
    { p: 1.8455, pos: [1151.3632817415375, 11, 1296.5499249482937], yaw: -178.44456988101513, pitch: 9.459868094456576, roll: -1, fov: 56, m: { pos: [1151.3632817415375, 11, 1296.6880581516093], yaw: -178.44456988101513, pitch: 9.459868094456576, roll: -1, fov: 56 } },
    { p: q(1.6965), pos: S(1246, 11, Z + 4), at: S(1420, 40, Z), roll: -1, fov: 56 },
    { p: q(1.7235), pos: S(1302, 23, Z), at: S(1500, 44, Z), roll: 0, fov: 52, m: { pos: S(1290, 30, Z), at: S(1500, 50, Z), fov: 52 } },
    // The lens closes on the window while he climbs out of it, and is thrown wide open by his landing.
    { p: q(1.7365), pos: S(1304, 21, Z), at: S(1500, 35, Z), roll: 1.5, fov: 36, m: { pos: S(1296, 28, Z), at: S(1500, 42, Z), fov: 44 } },
    { p: q(1.7515), pos: S(1304, 21, Z), at: S(1500, 35.5, Z), roll: -1.5, fov: 35, m: { pos: S(1300, 27, Z), at: S(1500, 42, Z), fov: 42 } },
    { p: q(1.7565), pos: S(1300, 24, Z), at: S(1500, 53, Z), roll: 0.8, fov: 53, m: { pos: S(1288, 31, Z), at: S(1500, 54, Z), fov: 54 } },
    { p: q(1.7685), pos: S(1296, 25, Z), at: S(1500, 56, Z), roll: 0, fov: 52, m: { pos: S(1284, 32, Z), at: S(1500, 54, Z), fov: 54 } },
    ...jolts(S),
    { p: q(1.828), pos: S(1299, 25, Z), at: S(1500, 56, Z), roll: 0, fov: 51.5, m: { pos: S(1286, 32, Z), at: S(1500, 54, Z), fov: 53.5 } },
    { p: q(1.8385), pos: S(1299, 24, Z), at: S(1500, 52, Z), roll: 0, fov: 52, m: { pos: S(1286, 32, Z), at: S(1500, 52, Z), fov: 53.5 } },
    { p: q(1.86), pos: S(1320, 24, Z + 6), at: S(1500, 34, Z), roll: 0, fov: 52, m: { pos: S(1306, 30, Z), at: S(1500, 34, Z), fov: 52 } },
    { p: C.end, pos: S(1326, 23, Z + 7), at: S(1500, 31, Z), roll: 0, fov: 52, hold: true, m: { pos: S(1310, 29, Z), at: S(1500, 32, Z), fov: 52 } },
  ]
}

/* ---- Words: each stands on something in the world; corners in local metres, clockwise from the top left ---- */
export interface Panel { sel: string; q: [V3, V3, V3, V3]; w: number; h: number; from: number; to: number; /** tall windows: the strip at the foot goes earlier than the board would */ slabTo?: number; /** the board itself moves: where a corner of it is now */ move?: (p: number, corner: V3) => V3; /** lying down: nothing to read or to click, but whoever stands on a link with the keyboard stays there */ down?: (p: number) => boolean }
const facing = (x: number, z0: number, z1: number, y0: number, y1: number): [V3, V3, V3, V3] => [[x, y1, z0], [x, y1, z1], [x, y0, z1], [x, y0, z0]]
export const NOTE = { x: 1223, y: 43, z: 51, s: 33 }
/** The tablet sinks into the floor with its words on it. */
export const TABLET_OFF = C.v.drain[1] + 0.005
export const tabletY = (p: number) => -34 * span(p, C.v.drain[1] - 0.001, TABLET_OFF) ** 2 - 34 * (1 - spring(span(p, C.v.text[0] - 0.008, C.v.text[0])))
/**
 * The board ducks. On its hinge it folds back flat before the sweep comes over it, and is up again when he has knelt down.
 * Radians from upright; only while the blade is low, so that it can be read wherever else the hand stops.
 */
export const HINGE = { x: 1419, y: 1.6 }
const DUCK = [1.9304, 1.9316, 1.9346, 1.936] as const
export const tabletTilt = (p: number) => 1.5 * (span(p, DUCK[0], DUCK[1]) ** 2 - spring(span(p, DUCK[2], DUCK[3]))) * (p > DUCK[3] ? 0 : 1)
const onHinge = (p: number, [x, y, z]: V3): V3 => { const a = tabletTilt(p), u = x - HINGE.x, v = y - HINGE.y; return [HINGE.x + u * Math.cos(a) + v * Math.sin(a), HINGE.y + v * Math.cos(a) - u * Math.sin(a) + tabletY(p), z] }
export const PANELS: Panel[] = [
  { sel: '#klip', q: facing(SIGN.x - 0.1, Z - SIGN.w / 2 + 2.6, Z + SIGN.w / 2 - 2.6, 15.6, 31.4), w: 470, h: 121, from: C.sign[0], to: 1.489 },
  { sel: '#klip-w', q: facing(BUBBLE.x - 0.9, Z + BUBBLE.z0 + 1.5, Z + BUBBLE.z1 - 1.5, BUBBLE.y0 + 1.2, BUBBLE.y1 - 1.2), w: 312, h: 126, from: C.w.text[0], to: 1.613, slabTo: C.w.pour[0] + 0.004 },
  { sel: '#klip-m', q: facing(MERGE.x + LATER.x - 0.7, Z - 45, Z + 45, 36.5, 51.5), w: 640, h: 107, from: C.m.text[0], to: q(1.585) },
  { sel: '#klip-s', q: ([[-14.1, 14.1], [14.1, 14.1], [14.1, -14.1], [-14.1, -14.1]] as const).map(([a, b]): V3 => [NOTE.x + LATER.x + a, NOTE.y + b, NOTE.z + 0.3]) as [V3, V3, V3, V3], w: 290, h: 290, from: C.s.text[0], to: C.s.text[1] },
  { sel: '#klip-v', q: facing(1417.8 + LATER.x, Z - 74.2, Z - 33.8, 2.6, 22.8), w: 320, h: 160, from: C.v.text[0] - 0.006, to: C.v.drain[1] + 0.0012, move: (p, [x, y, z]) => { const q = onHinge(p, [x - LATER.x, y, z]); return [q[0] + LATER.x, q[1], q[2]] }, down: (p) => tabletTilt(p) > 1 },
]
