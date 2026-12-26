import { C, later } from './districts/clips/score'
import { F } from './districts/final/score'
import { K } from './districts/kaynak/score'
import { W } from './districts/pencereler/score'
import { toClock } from './reel'
import { HANDS, RESTS } from './rests'
import { clamp } from './core/rand'
import { G } from './world/timing'

/**
 * The cut of the film for whoever only watches: how long each held picture stands. One line per rest, addressed by any
 * moment inside it, so a rest that moves with its set keeps its time. A rest without a line is timed by the words on
 * it (`byText`), and a line whose rest is gone does nothing; `node tools/flow.mjs --table` prints both cases.
 */
export interface Hold {
  at: number; /** seconds it stands */ hold: number; /** seconds the way to it takes; else the pace of a swipe */ way?: number
}
export const HOLDS: Hold[] = [
  { at: 0.285, hold: 1.1 }, // the wide city: the fall has just ended, one breath
  { at: 0.475, hold: 2.6 }, // his name
  { at: 0.545, hold: 2.8 }, // what he does, two lines
  { at: 0.6, hold: 3.7 }, // three carriages, three words; on an upright screen they pass one by one
  { at: G.test, hold: 2.1 }, // seven at work
  { at: G.wait, hold: 2.2 }, // he fell; six look at him, and nobody says anything
  { at: G.inside, hold: 1.3 }, // the hand through the glass
  { at: 1, hold: 7.4 }, // the page about Gamachine
  { at: 1.06, hold: 1.7 }, // the cover
  { at: 1.105, hold: 1.5 }, // first edition
  { at: 1.15, hold: 0.8 }, // colour, and it must not stay flat for long
  { at: 1.25, hold: 2.6 }, // the race
  { at: 1.3, hold: 6.8 }, // the page about Pop-Up Racers
  { at: 1.455, hold: 5.2 }, // the sign over the road
  { at: 1.516, hold: 2.6 }, // too sweet for too long
  { at: C.w.text[0] + 0.01, hold: 4.4, way: 1.9 }, // ENOUGH. The way there is as long as the scream
  { at: later(1.535), hold: 3.4 }, // the split; the press is what everybody waits for
  { at: C.m.hush[1], hold: 3.6 }, // the dark, two palms at one line: the climb needs this quiet
  { at: later(1.5615), hold: 6, way: 4.75 }, // the key goes down by itself and the climb takes as long as after a push; then both at one microphone, long enough for "two girls, one line"
  { at: 1.768, hold: 2.4 }, // the heart in the window
  { at: 1.81, hold: 4.6 }, // the night as a wave, and the words
  { at: later(1.746), hold: 1.1 }, // claws and head: a threat, not a portrait
  { at: later(1.77), hold: 3.8 }, // he stands, and there is a sentence about him
  { at: 1.979, hold: 2 }, // the giant lies there, the bar is empty
  { at: K.hold, hold: 6.5 }, // the hare and the press
  { at: K.tools, hold: 6.5 }, // the horse and the tools
  { at: W.hold, hold: 5.6 }, // four windows
  { at: F.away, hold: 1.5 }, // it was a monitor
  { at: F.read, hold: 2.6 }, // the sentence, answered
]
const E = 1e-4
export const restAt = (p: number) => RESTS.findIndex((r) => p >= r.a - E && p <= r.b + E)
/** Its line in the table, if somebody has timed it. */
export const timed = (i: number) => HOLDS.find((h) => restAt(h.at) === i)

/** About 20 letters a second, read once without haste; a button is only recognised. */
export const byText = (letters: number, page: boolean) => clamp(1.5 + letters / 20, page ? 3 : 1.8, 11)

/** The pace of a swipe (reel.ts), a little calmer on the long ways: nobody has asked for the next picture yet. */
export const wayTo = (from: number, to: number) => { const d = Math.abs(toClock(to) - toClock(from)); return d / clamp((d / 2.8) * 0.9, 0.95, 1.25) }

/**
 * Where only a hand moves the film, it is played the way a good player would: he strikes, lets it land, waits for the
 * next opening, and takes his time before the last one. `p` is where a stroke comes to rest, a breath behind its contact.
 */
export interface Stroke { p: number; /** film seconds per second */ speed: number; /** seconds he waits after it */ wait: number }
/** Contacts inside such a stretch, and their weight. */
const BLOWS: [number, number][] = [...C.v.blows.map((b): [number, number] => [b.p, b.weight]), [C.v.tear[1], 0.9]]
export function strokes(p: number): Stroke[] {
  const h = HANDS.find(([a, b]) => p >= a - E && p < b - E); if (!h) return []
  let hits = BLOWS.filter(([q]) => q > h[0] && q < h[1]).sort((a, b) => a[0] - b[0])
  // A new fight without named blows: even strokes, every third one heavy.
  if (!hits.length) { const n = Math.max(2, Math.round((toClock(h[1]) - toClock(h[0])) / 0.55)); hits = Array.from({ length: n }, (_, i) => [h[0] + ((h[1] - h[0]) * (i + 0.7)) / n, i % 3 === 2 ? 0.9 : 0.5]) }
  const past = 0.0012
  return hits.map(([q, w], i): Stroke => ({ p: Math.min(h[1], q + past), speed: 1.9 + 0.6 * w, wait: i === hits.length - 2 ? 0.8 : i === hits.length - 1 ? 0.5 : 0.1 + 0.35 * w })).filter((s) => s.p > p + E)
}
