import type { Key } from '../../camera'
import type { V3 } from '../../core/kit'
import { clamp, mix, smooth, span } from '../../core/rand'
import type { Leg } from '../../score'
import { toWorld } from '../../world/site'

/**
 * Pop-Up Racers: one book, two editions. Everything here is light and always loaded; the sets come later.
 * Local frame is the site's: x right, y up, z toward the visitor.
 */
export const BOOK = { hinge: 120, w: 70, z0: 8, z1: 60, top: 7.6, cover: 8.4 }
export const ROAD = { z: 34, w: 22, y: 0.4, x0: 34, x1: 850 }
export const T = {
  /** The page he pushed open is printed as the cover while it still stands, then lies down. */
  print: 1.003, lay: [1.009, 1.034],
  spring: 1.071, open: [1.0725, 1.092],
  /** The leaf turns under his leap and is still falling when he lands. */
  turn: [1.1155, 1.136], stomp: 1.1335,
  /** Three beats: colour runs out, the land stands up, then the pack, the title and last the phone. Then nothing moves. */
  land: 1.155, pack: 1.186, title: 1.2, phone: [1.224, 1.241],
  /** The turned page stands up again to be read. */ rise: [1.254, 1.274], text: 1.269, fold: [1.318, 1.332],
  leap: 1.3255, seat: 1.3365, go: 1.3435, end: 1.407,
} as const
export const IMPACT = { x: 176, z: 57 }

/** Fast entry, small overshoot, still: the same landing every part of the city has. */
export const spring = (t: number) => { const u = clamp(t) - 1; return 1 + 2.05 * u * u * u + 1.05 * u * u }

/* ---- Cover ---- */
/** 0 closed, 1 lying open. It gives under him first, then throws him. */
export const coverTurn = (p: number) => 0.085 * smooth(span(p, T.spring, T.spring + 0.004)) + 0.915 * smooth(span(p, T.spring + 0.0035, T.open[1]))
export const hingeY = (turn: number, a: number, b: number) => mix(a, b, smooth(turn))

/* ---- His kart ---- */
/** The driver is drawn two model units tall and pivots on the cockpit rim at (0, 0.66, -0.3). */
export const KART = 4.2
/** A tongue of the page folds down to the road; wheels never leave the ground between the two. */
export const RAMP = { x0: 190.2, x1: 219 }
export const groundY = (x: number) => mix(BOOK.top + 0.14, ROAD.y + 0.06, clamp((x - RAMP.x0) / (RAMP.x1 - RAMP.x0)))
/** Where a kart stands on page, ramp or road: both axles on the ground. */
export function onGround(x: number, z: number): { at: V3; pitch: number } {
  const f = 0.72 * KART, r = 0.66 * KART, a = groundY(x + f), b = groundY(x - r)
  return { at: [x, b + ((a - b) * r) / (f + r), z], pitch: Math.atan2(a - b, f + r) }
}
export const PARK = { x: 184.6, z: ROAD.z + 3 }
/** One long swerve on the empty road: he drives it because he can. */
const weave = (x: number) => { const u = clamp((x - 270) / 230); return -4.6 * Math.sin(u * 2 * Math.PI) * Math.sin(u * Math.PI) }
/** Past this district the road belongs to the next one, which says where he is on it. */
export const onward: { at: null | ((p: number) => { x: number; z: number }) } = { at: null }
export function hisKart(p: number) {
  if (p > T.end && onward.at) { const a = onward.at(p), b = onward.at(p + 0.0004), dx = b.x - a.x; return { ...onGround(a.x, a.z), x: a.x, turn: dx > 0.02 ? (b.z - a.z) / dx : 0, squat: 0 } }
  const t = span(p, T.go, T.end), x = PARK.x + 430 * (t * t * (1.9 - 0.9 * t)), turn = weave(x + 2) - weave(x - 2)
  return { ...onGround(x, PARK.z + weave(x)), x, turn: turn / 4, squat: p > T.seat ? Math.exp(-(p - T.seat) / 0.0025) * 0.5 : 0 }
}
const S = toWorld
const c = (x: number, y: number, z: number) => () => S(x, y, z)
const EDGE = 186
const onCover = (p: number): V3 => { const a = Math.min(coverTurn(p) * Math.PI, 0.27), r = EDGE - BOOK.hinge; return S(BOOK.hinge + r * Math.cos(a), BOOK.cover + r * Math.sin(a), 52) }
const seat = (p: number): V3 => { const k = hisKart(p); return S(k.at[0] - 0.3 * KART, k.at[1] + 0.66 * KART - k.squat, k.at[2]) }

export function popupLegs(from: (p: number) => V3, until: number): Leg[] {
  const page = c(185.5, BOOK.top, 51), lands = c(IMPACT.x, BOOK.top, IMPACT.z)
  const grass = c(171.5, BOOK.top, 58), clear = T.land + 0.012
  // Both throws start by the free edge and go high: measured, he clears the turning cover by 11 m and the leaf by 7.
  return [
    { p0: 1.008, p1: 1.046, a: from, b: c(EDGE, BOOK.cover, 52), how: 'jump', apex: 24, lead: 0.11, settle: 0.145 },
    { p0: 1.046, p1: T.spring, a: c(EDGE, BOOK.cover, 52), b: c(EDGE, BOOK.cover, 52), how: 'stand' },
    { p0: T.spring, p1: 1.1, a: onCover, b: page, how: 'jump', apex: 22, lead: 0.12, settle: 0.16 },
    { p0: 1.1, p1: 1.1115, a: page, b: page, how: 'stand' },
    { p0: 1.1115, p1: 1.1345, a: page, b: lands, how: 'stomp', apex: 44, lead: 0.1, settle: 0.035 },
    { p0: 1.1345, p1: T.land, a: lands, b: lands, how: 'proud' },
    { p0: T.land, p1: clear, a: lands, b: grass, how: 'jump', apex: 1.8, lead: 0.14, settle: 0.12 },
    { p0: clear, p1: T.leap, a: grass, b: grass, how: 'proud' },
    { p0: T.leap, p1: T.seat, a: grass, b: seat, how: 'jump', apex: 8, lead: 0.2, settle: 0.12, into: 'jump-in' },
    { p0: T.seat, p1: until, a: seat, b: seat, how: 'drive' },
  ]
}

type Shot = (p: number, nx: number, ny: number, d: number, yaw: number, pitch: number, roll: number, fov: number, tall?: { nx?: number; ny?: number; d?: number; fov?: number }) => Key
export function popupKeys(shot: Shot): Key[] {
  const low: [number, number] = [0, -0.3]
  return [
    { p: 1.015, pos: S(26, 36, 124), at: S(40, 18, 20), roll: 0, fov: 52, shift: [-0.12, 0], m: { pos: S(28, 40, 150), at: S(44, 18, 20), fov: 50, shift: [0, 0.08] } },
    { p: 1.034, pos: S(138, 50, 122), at: S(148, 9, 34), roll: 1.5, fov: 49, m: { pos: S(140, 92, 140), at: S(150, 8, 34), fov: 46, shift: low } },
    { p: 1.05, pos: S(153, 50, 107), at: S(155, 6, 36.5), roll: 0, fov: 47, m: { pos: S(155, 112, 112), at: S(155, 8, 36), fov: 46, shift: low } },
    { p: 1.069, pos: S(154, 48.5, 104.5), at: S(155.4, 6, 36.8), roll: 0, fov: 47, m: { pos: S(155, 110, 109), at: S(155, 8, 36), fov: 46, shift: low } },
    { p: 1.086, pos: S(140, 58, 146), at: S(146, 19, 32), roll: -1.5, fov: 50, m: { pos: S(150, 112, 132), at: S(150, 14, 34), fov: 47, shift: low } },
    { p: 1.109, pos: S(134, 58, 138), at: S(134, 7, 36), roll: 0, fov: 50, m: { pos: S(152, 112, 118), at: S(152, 8, 35), fov: 47, shift: low } },
    { p: 1.1235, pos: S(141, 50, 146), at: S(147, 28, 32), roll: 1.5, fov: 51, m: { pos: S(153, 92, 140), at: S(153, 22, 33), fov: 47, shift: low } },
    { p: 1.136, pos: S(145, 43, 130), at: S(149, 13, 34), roll: -1, fov: 49, m: { pos: S(154, 84, 134), at: S(154, 14, 32), fov: 46, shift: low } },
    { p: 1.155, pos: S(146, 42, 131), at: S(149, 15, 32), roll: 0, fov: 49, m: { pos: S(154, 80, 136), at: S(154, 16, 30), fov: 46, shift: low } },
    { p: 1.186, pos: S(146, 36, 131), at: S(148, 24, 20), roll: 0.8, fov: 49, m: { pos: S(153, 58, 146), at: S(153, 24, 20), fov: 46, shift: low } },
    { p: 1.226, pos: S(148, 32, 130), at: S(149.5, 29.5, 16), roll: 0, fov: 48.5, shift: [0.03, 0], m: { pos: S(153, 46, 147), at: S(153, 27, 16), fov: 46, shift: low } },
    { p: 1.254, pos: S(148.5, 31.5, 129), at: S(150, 29.5, 16), roll: 0, fov: 48.5, shift: [0.03, 0], m: { pos: S(153, 45, 146), at: S(153, 27, 16), fov: 46, shift: low } },
    // Far enough back that the whole circuit stays beside the page.
    { p: 1.277, pos: S(157, 32, 150), at: S(158.5, 29.5, 14), roll: 0, fov: 48, shift: [0.37, 0], m: { pos: S(152, 40, 150), at: S(153, 31, 14), fov: 45, shift: [0, 0.4] } },
    { p: 1.318, pos: S(157.4, 31.8, 148.5), at: S(158.7, 29.5, 14), roll: 0, fov: 48, shift: [0.37, 0], m: { pos: S(152, 40, 148.5), at: S(153, 31, 14), fov: 45, shift: [0, 0.4] } },
    { p: 1.3345, pos: S(186.5, 19, 86), at: S(182, 14, 40), roll: -2, fov: 50, m: { pos: S(186, 25, 98), at: S(182, 16, 40), fov: 48, shift: [0, -0.1] } },
    { p: 1.3405, pos: S(188.5, 17, 67), at: S(184.6, 12.5, 37), roll: 0, fov: 48, m: { pos: S(188.5, 18, 71), at: S(184.6, 12.5, 37), fov: 46 } },
    shot(1.3565, -0.06, -0.14, 30, -154, -9, 2, 54, { nx: 0, fov: 48 }),
    shot(1.374, -0.12, -0.2, 22, -163, -6, 0, 56, { nx: 0, fov: 48 }),
    shot(T.end, -0.2, -0.24, 25, -161, -4.6, 0, 55, { nx: -0.1, fov: 48 }),
  ]
}
