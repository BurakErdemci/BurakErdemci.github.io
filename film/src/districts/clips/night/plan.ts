import { clamp, mix, smooth, span } from '../../../core/rand'
import { C, UNDER } from '../score'
import { EDGE } from './street'

const { door, run, rise, text, break: fall, morning } = C.s
/** Hidden under the ink: he has jumped over the lens; the water is over it. In these two frames the sets change. */
export const OVER = run[0]
export { UNDER }
/** How far the street is rolled up (see the shapes in curl.ts). */
export const roll = (p: number) => {
  const a = span(p, rise[0], rise[1]), b = span(p, fall, fall + 0.0044), c = span(p, fall + 0.004, UNDER + 0.001)
  return a < 1 ? 3 * (0.45 * a + 0.55 * a * a * (3 - 2 * a)) : 3 + b ** 1.7 + smooth(c)
}
export interface Stand { foot: number; R: number; up: number }
export const wave = (p: number, tall: boolean): Stand => {
  const a = smooth(span(p, rise[0], rise[1])), b = span(p, fall, UNDER) ** 1.5
  return tall ? { foot: mix(1112, 1158, a) + 60 * b, R: mix(26, 42, a), up: mix(1, 1.3, a) } : { foot: mix(1108, 1150, a) + 74 * b, R: mix(34, 46, a), up: 1 }
}
/** World x at which night ends: ahead of him while he runs, then the wave takes the dark out of the sky with it. */
export const dawn = (p: number) => (p < OVER ? null : p > UNDER ? -4e3 : mix(EDGE, 940, clamp(span(p, rise[0] + 0.002, rise[1] - 0.003)) ** 1.6))
export const open = (p: number) => smooth(span(p, door, door + 0.0019))
export const leap = (p: number) => span(p, door + 0.0006, OVER)
/** He is a step ahead of the kart, all the way. */
export const lead = (p: number) => mix(11.5, 14, span(p, OVER, text[0]))
export const over = (p: number) => { const a = span(p, fall + 0.0036, UNDER - 0.0004), b = span(p, UNDER - 0.0004, UNDER + 0.0012), c = span(p, UNDER + 0.0012, morning + 0.0024); return a < 1 ? a : c > 0 ? 2 + c : 1 + b }
/** The page is over when the lens turns down the road. */
export const TURN = [1.8395, 1.8465] as const
export { EDGE }
