import { W } from './districts/pencereler/score'
import { F } from './districts/final/score'
import { K } from './districts/kaynak/score'
import { clamp } from './core/rand'
import { END } from './districts'
import { C } from './districts/clips/score'
import { KEY_T } from './world/site'
import { G } from './world/timing'

/**
 * The pace of the film. Two tools: some moments are given more scroll distance, and each has the time it was cut for.
 * The picture itself stays a pure function of p. Holds need nothing here: they are rests (rests.ts).
 */
interface Stretch { a: number; b: number; /** scroll distance per unit of film, 1 is normal */ far: number; /** seconds this stretch takes when the film plays by itself; a hard push goes faster */ min: number }

/** The whole Gamachine show takes the finger travel it always took, so nothing after it moves on the scrollbar. */
const SHOW = .382892 / (.979 - KEY_T - .002)

const S: Stretch[] = [
  { a: 0, b: 0.05, far: 0.6, min: 0.3 },
  { a: 0.05, b: 0.128, far: 1, min: 0.6 },
  { a: 0.128, b: 0.25, far: 1, min: 0.9 },
  { a: 0.25, b: 0.306, far: 0.7, min: 0.25 },
  { a: 0.306, b: 0.332, far: 1, min: 0.3 },
  { a: 0.332, b: 0.352, far: 2.7, min: 0.55 },
  { a: 0.352, b: 0.391, far: 1.6, min: 0.6 },
  { a: 0.391, b: 0.458, far: 2.1, min: 1.4 },
  { a: 0.458, b: 0.486, far: 1.1, min: 0.3 },
  { a: 0.486, b: 0.532, far: 3, min: 1.5 },
  { a: 0.532, b: 0.555, far: 1.2, min: 0.3 },
  { a: 0.555, b: 0.576, far: 2.6, min: 0.6 },
  { a: 0.576, b: 0.62, far: 1.7, min: 0.8 },
  { a: 0.62, b: 0.686, far: 1.3, min: 0.9 },
  { a: 0.686, b: KEY_T + 0.002, far: 2.2, min: 2.1 },
  ...([
    // [until, seconds]: typed, read, out they come; run, miss, fall, dazed, hand up; the rest is at the hand.
    [G.prompt, .6], [G.release, 2.6], [G.test, 1.6],
    [G.jump, .95], [G.miss, .85], [G.fall, .35], [G.hand, 1.1], [G.call, .35], [G.wait, .3],
    // Back to the start, push, look, second try, stand on it; flag, PLAY, through the glass.
    [G.push, 1.05], [G.fixed, 1.45], [G.retry, .3], [G.safe, .8], [G.last, 1.3], [G.flag, .75], [G.play, 1.65],
    [G.back, 1.5], [.979, .85],
  ] as const).map(([b, min], i, all): Stretch => ({ a: i ? all[i - 1][0] : KEY_T + .002, b, far: SHOW, min })),
  { a: 0.979, b: 1, far: 5, min: .36 },
  { a: 1, b: 1.046, far: 2.4, min: 1.7 },
  { a: 1.046, b: 1.071, far: 1.1, min: 0.5 },
  { a: 1.071, b: 1.1, far: 3, min: 1.2 },
  { a: 1.1, b: 1.1115, far: 1.6, min: 0.3 },
  { a: 1.1115, b: 1.1345, far: 3.4, min: 1.15 },
  { a: 1.1345, b: 1.155, far: 2, min: 0.9 },
  { a: 1.155, b: 1.186, far: 2.4, min: 1 },
  { a: 1.186, b: 1.241, far: 2.2, min: 1.9 },
  { a: 1.241, b: 1.254, far: 3, min: 0.7 },
  { a: 1.254, b: 1.287, far: 1.6, min: 1.1 },
  { a: 1.287, b: 1.318, far: 3.6, min: 1.7 },
  { a: 1.318, b: 1.344, far: 2.4, min: 1.5 },
  { a: 1.344, b: 1.407, far: 2.2, min: 2 },
  { a: 1.407, b: 1.4365, far: 2, min: 1.2 },
  { a: 1.4365, b: 1.462, far: 2.6, min: 1.2 },
  { a: 1.462, b: 1.51, far: 2.4, min: 2.4 },
  { a: 1.51, b: 1.5215, far: 1.6, min: 0.3 },
  // From the hand to ENOUGH: as long as the scream before the drop.
  { a: 1.5215, b: C.w.break[0], far: 2.4, min: 1 },
  { a: C.w.break[0], b: 1.562, far: 2.4, min: 1.3 },
  { a: 1.562, b: 1.586, far: 2.6, min: 1.1 },
  { a: 1.586, b: 1.612, far: 2.2, min: 1.3 },
  { a: 1.612, b: 1.634, far: 2, min: 1.1 },
  { a: 1.634, b: 1.6665, far: 2.4, min: 1.9 },
  { a: 1.6665, b: 1.696, far: 2.6, min: 1.1 },
  // The clock is averaged over 0.0084 of film, so these four share their seconds. What a hand gets is measured by tools/breath.mjs.
  { a: 1.696, b: C.m.press, far: 2, min: 4.8 },
  { a: C.m.press, b: C.m.climb, far: 3, min: 0.9 },
  { a: C.m.climb, b: C.m.burst, far: 3, min: 6.4 },
  { a: C.m.burst, b: 1.715, far: 2.1, min: .2 },
  { a: 1.715, b: 1.7655, far: 1.8, min: 2.5 },
  { a: 1.7655, b: 1.7705, far: 2.6, min: 0.3 },
  // The door is thrown open; then he needs his strides, and the wave its weight.
  { a: 1.7705, b: C.s.run[0], far: 4, min: 0.75 },
  { a: C.s.run[0], b: C.s.rise[0], far: 3.4, min: 1.5 },
  { a: C.s.rise[0], b: C.s.text[0], far: 3.2, min: 2.6 },
  { a: C.s.text[0], b: 1.8165, far: 2, min: 0.4 },
  // The wave draws its breath before it falls, 0.6 s; the sound does it with it. (Averaged like the calm above.)
  { a: 1.8165, b: C.s.break, far: 3, min: 6.2 },
  { a: C.s.break, b: C.s.morning, far: 3, min: 0.05 },
  // Long enough for a hand to be raised.
  { a: C.s.morning, b: 1.8375, far: 3, min: 1.9 },
  { a: 1.8375, b: 1.8465, far: 3, min: 0.95 },
  { a: 1.8465, b: 1.872, far: 1.8, min: 1 },
  { a: 1.872, b: 1.92, far: 2.4, min: 2.5 },
  // The fight: his two attacks, the hand, and from there on the visitor's cuts, closer together.
  // A swipe is fastest where it begins, and it begins with his first blow: that one gets the most time.
  { a: 1.92, b: 1.9288, far: 2.6, min: 1.62 },
  { a: 1.9288, b: 1.9352, far: 2.6, min: 0.6 },
  { a: 1.9352, b: 1.9425, far: 2.3, min: 0.34 },
  // He looks at his arm.
  { a: 1.9425, b: 1.9482, far: 2.3, min: 0.48 },
  // (The clock is averaged over its neighbourhood: the slow fall reaches back into the way to the last cut, so that one is given little.)
  { a: 1.9482, b: 1.9612, far: 2, min: 0.5 },
  { a: 1.9612, b: 1.9668, far: 2, min: 0.05 },
  // The last cut lands and his part is over: a breath, the sword comes down, and only then the giant.
  { a: 1.9668, b: 1.9734, far: 2, min: 3 },
  { a: 1.9734, b: 1.98, far: 2, min: 0.4 },
  { a: 1.98, b: END, far: 1.7, min: 2.36 },
]
S[S.length - 1].b = K.start
S.push(
  { a: K.start, b: K.leave, far: 2, min: 2.85 },
  { a: K.leave, b: K.memory, far: 3.2, min: 2.55 },
  { a: K.memory, b: K.reins, far: 3.2, min: 2.58 },
  { a: K.reins, b: K.tools, far: 3.2, min: 2.35 },
  { a: K.tools, b: K.go, far: 1, min: .3 },
  { a: K.go, b: K.pull, far: 2, min: .65 },
  { a: K.pull, b: K.release, far: 2.7, min: 2.55 },
  { a: K.release, b: K.end, far: 1.6, min: 1.42 },
  { a: W.start, b: W.leave, far: 1.5, min: 1.48 },
  { a: W.leave, b: W.end, far: 3.3, min: 2.14 },
  { a: F.start, b: F.away, far: .65, min: .25 },
  { a: F.away, b: F.read, far: 2, min: 1.9 },
  { a: F.read, b: F.end, far: 2, min: 2.2 },
)
/** Total scroll in units of the old even page; the page height is this times a fixed base. */
export const LENGTH = S.reduce((s, x) => s + (x.b - x.a) * x.far, 0)
export function toFilm(s: number) {
  let left = clamp(s) * LENGTH
  for (const x of S) { const d = (x.b - x.a) * x.far; if (left <= d) return x.a + left / x.far; left -= d }
  return END
}
export function toScroll(p: number) {
  let sum = 0
  for (const x of S) { if (p <= x.b) return (sum + (Math.max(p, x.a) - x.a) * x.far) / LENGTH; sum += (x.b - x.a) * x.far }
  return 1
}
const on = (p: number) => S.find((x) => p < x.b) ?? S[S.length - 1]
/** Pace at p, film per second, and the scroll distance its moment is given. The reel (reel.ts) turns both into motion. */
export const speedAt = (p: number) => { const x = on(p); return (x.b - x.a) / x.min }
export const farAt = (p: number) => on(p).far
