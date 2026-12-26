import { W } from './pencereler/score'
import { F } from './final/score'
import { K } from './kaynak/score'
/**
 * A district is a stretch of the film with a start, a held frame and an end, in units of p.
 * The menu will land on a hold directly; nothing outside may depend on what lies between them.
 */
export interface District { id: string; start: number; hold: number; end: number }
export const DISTRICTS: District[] = [
  { id: 'gamachine', start: 0.686, hold: 0.997, end: 1 },
  { id: 'pop-up-racers', start: 1, hold: 1.3, end: 1.407 },
  { id: 'klipler', start: 1.407, hold: 1.94, end: 2.03 },
  { id: 'kaynak', start: K.start, hold: K.hold, end: K.leave },
  { id: 'harness', start: K.leave, hold: K.tools, end: K.end },
  { id: 'pencereler', start: W.start, hold: W.hold, end: W.end },
  { id: 'final', start: F.start, hold: F.end, end: F.end },
]
/** Stretches in which a set is changing hands. The cursor layer keeps small there, so it never steals the reveal. */
export const BUSY: [number, number][] = [[1, 1.05], [1.07, 1.1], [1.11, 1.254], [1.318, 1.345], [1.41, 1.4365], [1.476, 1.505], [1.5215, 1.558], [1.586, 1.612], [1.634, 1.6665], [1.6955, 1.699], [1.7003, 1.71], [1.728, 1.7655], [1.7705, 1.8035], [1.8175, 1.92], [1.978, 2.012]]
BUSY.push([W.start, W.lit], [W.leave, F.room])
BUSY.push([K.start, K.open], [K.leave, K.tools], [K.go, K.dusk])
/** Where the film stops for now. */
export const END = DISTRICTS[DISTRICTS.length - 1].end
