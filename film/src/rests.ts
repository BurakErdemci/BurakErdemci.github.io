import { G } from './world/timing'
import { W } from './districts/pencereler/score'
import { F } from './districts/final/score'
import { K } from './districts/kaynak/score'
import { DISTRICTS, END } from './districts'
import { C, later } from './districts/clips/score'

/**
 * The held pictures of the film, in p. A new stretch of film only has to add its line here.
 * From `a` to `b` the picture reads the same and only drifts. Going forward the film comes to rest on `b`, going back
 * on `a`: either way the hold is behind him, and his next move starts something in its first frame.
 */
export interface Rest {
  a: number; b: number
  /** A page to be read: no gesture passes it, however hard. */ text?: boolean
  /** Seconds the drift from a to b takes. */ drift?: number
  /** Nothing at all drifts here: he stands on `a` from either side, and a new push leaves from the edge it goes to, so it is answered at once. */ one?: boolean
  /** Inside this part the film moves only with the hand, it never plays on by itself. A stop stands at either end of it. */
  hand?: [number, number]
  /** Where the picture stands still again after the hand's part, if that is later: what his last push set falling falls by itself.
   * It is a picture of its own: with `text` no push made before it passes it, or a late swipe would jump over the victory.
   * Keep it right before `b`: while the film creeps through a longer page, the end of the same swipe already counts as the next push. */
  done?: number
}

const HELD: Rest[] = [
  // Nothing at all happens here before the finger moves, so it costs no time.
  { a: 0, b: 0.044, drift: 0.01 },
  { a: 0.272, b: 0.299 }, // the wide city
  { a: 0.459, b: 0.489 }, // the name
  { a: 0.538, b: 0.549 }, // the role
  { a: 0.586, b: 0.612 }, // the tram and the place
  { a: G.work, b: G.test }, // the crew at work
  { a: G.call, b: G.wait }, // one has fallen and puts his hand up
  { a: G.inside, b: G.back }, // through the glass into Vesper
  { a: 0.992, b: 1.001, text: true },
  { a: 1.055, b: 1.0705 }, // the cover
  { a: 1.101, b: 1.1105 }, // first edition
  { a: 1.147, b: 1.153 }, // colour, still flat
  { a: 1.242, b: 1.254 }, // the race, the title and the phone
  { a: 1.292, b: 1.317, text: true },
  { a: 1.446, b: 1.461, text: true }, // the sign over the road
  { a: 1.5105, b: 1.5215 }, // a sweet city, and she is in it
  { a: C.w.text[0] + 0.0075, b: C.w.text[1] - 0.002, text: true }, // You're Absolutely Wrong
  { a: later(1.524), b: later(1.5455), text: true }, // Merge Conflict, split
  { a: C.m.hush[1], b: C.m.ready, text: true, one: true }, // the two at the line, everything dark but one key
  { a: later(1.559), b: later(1.564) }, // merged
  { a: 1.7655, b: 1.7705 }, // Her Sabah Bastan: the window
  { a: 1.805, b: 1.8165, text: true }, // the wave
  { a: later(1.7445), b: later(1.7475) }, // the claws and the head
  { a: later(1.768), b: later(1.829), text: true, hand: [later(1.7725), 1.9678], done: later(1.8288) }, // Vorathul: every blow is his own push, up to the last one
  // The fall leads straight into the moving strip of film.
  { a: K.open, b: K.leave, text: true },
  { a: K.tools, b: K.go, text: true },
  { a: W.lit, b: W.leave, text: true },
  { a: F.room, b: F.away, text: true },
  { a: F.answer, b: F.read },
  { a: F.line, b: F.end, text: true },
]
const PLAIN: Rest[] = HELD.flatMap((r) => (r.hand ? [{ ...r, b: r.hand[0] }, { a: r.done ?? r.hand[1], b: r.b, text: r.text }] : [r]))
/**
 * Where the film cannot be held: once it is past the beginning of such a part on its way forward it runs to the end of it at the pace
 * of a glide, whatever the hand on it does. A hurrying hand still hurries it, and back is always free. All waiting happens before.
 */
export const RUNS: [number, number][] = [
  // He has pressed ACCEPT BOTH CHANGES, or pushed it down: from there it runs on until the merged picture stands. The song goes up on the way and must not die.
  [C.m.give, later(1.559)],
]
export const HANDS = HELD.flatMap((r) => (r.hand ? [r.hand] : []))
/** In order. A district that has not listed its reading page yet still gets a rest on its hold; the end is always one. */
export const RESTS: Rest[] = [
  ...PLAIN,
  ...DISTRICTS.filter((d) => !HELD.some((r) => d.hold >= r.a && d.hold <= r.b)).map((d) => ({ a: d.hold - 0.002, b: d.hold + 0.002, text: true })),
  ...(HELD.some((r) => r.b >= END) ? [] : [{ a: END, b: END }]),
].sort((x, y) => x.a - y.a)
