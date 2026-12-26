import { G } from '../world/timing'
import { mix, smooth, span } from '../core/rand'
import { C, LATER, cruise } from '../districts/clips/score'
import { T } from '../districts/popup/score'
import { BEATS, DIVE0, LEGS, STRIKE } from '../score'
import { BACK } from './theme'
import { F } from '../districts/final/score'
import { K } from '../districts/kaynak/score'
import { NAME } from '../world/tower'
import { KEY_T, at } from '../world/site'
import { OPEN } from '../ui'
import { RESTS } from '../rests'
import type { Voice } from './voices'

/** Where every sound of the film happens. Moments go by the names the picture uses, so a set that moves takes its sound along. */

/** The frame in which his hand leaves the sweet picture. The film rests on the very edge of the crack, and resting must not break it. */
export const LEAVE = Math.max(C.w.crack[0], ...RESTS.filter((r) => r.a < C.w.crack[0] && r.b > C.w.crack[0] - 0.003).map((r) => r.b)) + 0.0004

/* ---- Short sounds, on a moment of the film ---- */
export interface Cue { at: number; v: Voice | 'slide' | 'undo' | 'dare' | 'hurt0' | 'hurt1' | 'hurt2' | 'hurt3' | 'step0' | 'step1' | 'step2' | 'step3' | 'step4' | 'step5'; gain: number; rate?: number; pan?: number; /** heard over a song */ over?: boolean; /** waits for the next eighth of the theme */ beat?: boolean; /** a blow: the song flinches by this much, 0 to 1; never on the way back, and again only for somebody who has gone back this far (p) */ weight?: number; again?: number; /** a swell of so many seconds that ends on its moment instead of beginning there; not before `from`, the edge of the picture he rests in */ upto?: number; from?: number; /** seconds after its moment */ after?: number; /** for so many seconds his singing steps back 3 dB */ wince?: number }
/** The edge of the picture in which the wave hangs. */
const CREST = RESTS.filter((r) => r.b < C.s.break).pop()!.b
/** Where his bare heel meets the street, from the way he has made, as the drawing counts it (night/index.ts: STRIDE, 1128.6; night/plan.ts: lead). Not further than
 *  to where the wave stands: from there he runs by the clock, small and far away, and is not heard. tools/blows.mjs holds this against the picture. */
export const FEET = (() => {
  const n = (p: number) => (cruise(p).x - LATER.x + mix(11.5, 14, span(p, C.s.run[0], C.s.text[0])) - 1128.6) / 16.5, out: number[] = []
  for (let p = C.s.run[0], k = Math.floor(n(p)); p < C.s.rise[1] - 0.004; p += 0.00001) if (Math.floor(n(p)) > k) { k++; out.push(+p.toFixed(5)) }
  return out
})()
/** The six blows of the duel, whoever adds to them. None is as loud as ENOUGH, and the last comes nearest. A blow without a sound of its own gets one of its weight. */
const HITS: Record<string, [Voice, number]> = { cleave: ['cleave', 0.42], parry: ['clink', 1.1], sweep: ['smash', 0.43], stumble: ['scrape', 1], crash: ['fallen', 0.29], stuck: ['stuck', 0.62], wings: ['pipes', 0.38], horn: ['horn', 0.46], knee: ['knee', 0.35], last: ['slash', 0.34] }
const byWeight = (w: number): [Voice, number] => (w > 0.9 ? ['fallen', 0.3] : w > 0.78 ? ['cleave', 0.42] : w > 0.6 ? ['knee', 0.4] : w > 0.42 ? ['shoe', 0.8] : ['clink', 1])
export const soundOf = (b: { id: string; weight: number }) => HITS[b.id] ?? byWeight(b.weight)
const blow = (id: string, or: number) => C.v.blows.find((b) => b.id === id)?.p ?? or
const duel: Cue[] = [
  ...C.v.blows.map((b): Cue => { const [v, g] = soundOf(b); return { at: b.p, v, gain: g * (0.25 + 0.75 * b.weight), over: true, weight: b.weight > 0.5 ? b.weight : /* A small sound needs a small hole to be heard in. */ 0.6, again: 0.0028 } }),
  // The flat blow is heard coming, and it arrives. Two of the blows get an answer, a moment late and from somewhere deep in the armour: a creature, not the singer.
  // From the knee on he sings no new line; what is left is a breath that sinks until the ground cuts it off. The sword stands in the road.
  { at: blow('sweep', 0), v: 'swing', gain: 0.42, over: true, upto: 0.42, from: blow('parry', 0) + 0.0004 },
  { at: blow('wings', 0), v: 'groan', gain: 0.4, rate: 1.12, after: 0.08, wince: 0.25, over: true, again: 0.0028 }, { at: blow('knee', 0), v: 'moan', gain: 0.32, after: 0.095, wince: 0.5, over: true, again: 0.0028 },
  { at: blow('knee', 0) + 0.0016, v: 'slap', gain: 0.22, rate: 0.55, pan: -0.2, over: true, again: 0.0028 }, { at: blow('crash', 0), v: 'hurt3', gain: 0.85, over: true, upto: 1.12, from: blow('stuck', blow('last', 0) + 0.0006) + 0.0002 }, ...(C.v.blows.some((b) => (b.id as string) === 'stuck') ? [] : [{ at: 1.9724, v: 'stuck', gain: 0.6, pan: 0.35, over: true, again: 0.0028 } as Cue]),
  // The clerk: thumb on the strip, the strip, and he lets it drop.
  { at: C.v.grip[1], v: 'latch', gain: 0.3, rate: 1.25, pan: 0.3, over: true, again: 0.0028 }, { at: C.v.tear[0] + 0.0004, v: 'peel', gain: 0.6, over: true, weight: 0.45, again: 0.004 }, { at: C.v.release, v: 'slap', gain: 0.16, rate: 1.5, pan: 0.6, over: true, again: 0.004 },
]

/** Most of his landings are left to the bass. These few say what he lands on; the one heavy landing of the film is the giant key. */
const lands = (from: number, v: Voice, gain: number, rate = 1): Cue[] => LEGS.filter((l) => Math.abs(l.p0 - from) < 1e-6).map((l) => ({ at: l.p1 - (l.p1 - l.p0) * (l.settle ?? 0), v, gain, rate }))
const landings: Cue[] = [...lands(0.332, 'land', 0.42, 1.15), ...lands(0.555, 'roof', 0.5), ...lands(T.spring, 'slap', 0.22, 1.3)]

/** His name is typed: each letter lands like a key. */
const letters: Cue[] = [[NAME.erdemci, 7], [NAME.burak, 5]].flatMap(([t, n]) => Array.from({ length: n }, (_, i): Cue => ({ at: t + i * NAME.step + 0.0125, v: 'type', gain: [0.3, 0.42, 0.26, 0.38, 0.46, 0.3, 0.4][i], rate: [1.05, 0.86, 1.3, 0.95, 1.16, 0.8, 1.24][i], pan: (i / (n - 1) - 0.5) * 0.7 })))

/** The last letter locks the name. */
letters.push({ at: NAME.burak + 4 * NAME.step + 0.0165, v: 'giant', gain: 0.34, rate: 1.9 })

const cues: Cue[] = [
  { at: STRIKE + 0.0015, v: 'key', gain: 0.62 },
  { at: STRIKE + 0.002, v: 'crack', gain: 0.5 },
  { at: BEATS.build + 0.001, v: 'arrive', gain: 0.5 },
  { at: BEATS.build + 0.018, v: 'ferry', gain: 0.5, pan: 0.25 },
  ...letters,
  { at: BEATS.ride + 0.012, v: 'bell', gain: 0.3, pan: -0.3, beat: true },
  { at: KEY_T, v: 'giant', gain: 0.71 },
  // The prompt is typed on the big screen.
  ...[0.1, 0.22, 0.33, 0.47, 0.6, 0.74].map((c, i): Cue => ({ at: at(c), v: 'tap', gain: 0.15 + 0.05 * (i % 2), rate: [1.1, 1.22, 1.04, 1.16, 1, 1.25][i], pan: -0.2 + 0.07 * i })),
  // The crew: seven pairs of feet, three hammer blows, a fall, the block that goes home, the same jump again, the flag, PLAY.
  { at: G.release, v: 'latch', gain: 0.4, rate: 0.9 },
  ...G.land.map((t, i): Cue => ({ at: t, v: 'foot', gain: 0.5 + 0.06 * (i % 3), rate: [1.35, 1.6, 1.45, 1.75, 1.3, 1.55, 1.9][i], pan: -0.45 + 0.15 * i })),
  ...G.blows.map((t, i): Cue => ({ at: t, v: 'hammer', gain: 0.42 + 0.05 * i, rate: [0.94, 1, 1.12][i], pan: 0.2 - 0.2 * i, weight: 0.35 })),
  { at: G.seated, v: 'foot', gain: 0.45, rate: 0.9, pan: 0.3 }, { at: G.miss, v: 'foot', gain: 0.55, rate: 0.7 }, { at: G.fall, v: 'crack', gain: 0.4, rate: 1.35 },
  { at: G.hand + 0.0008, v: 'servo', gain: 0.95 }, { at: G.return + 0.0004, v: 'servo', gain: 0.5, rate: 0.8 }, { at: mix(G.return, G.ready, 0.55), v: 'foot', gain: 0.5, rate: 0.95, pan: -0.2 }, { at: G.ready, v: 'foot', gain: 0.6, rate: 0.85, pan: 0.05 }, { at: G.push, v: 'shove', gain: 0.85, weight: 0.35 }, { at: G.fixed, v: 'giant', gain: 0.5, rate: 1.4, weight: 0.7 }, { at: G.safe, v: 'foot', gain: 0.85, rate: 0.7 }, { at: G.safe, v: 'roof', gain: 0.42, rate: 1.25, weight: 0.75 }, { at: G.flag, v: 'flag', gain: 1, weight: 0.8 },
  // PLAY is the big key once more. Then the glass: the pane over Vesper, and the one he has been behind all the time.
  { at: G.play, v: 'giant', gain: 0.46, rate: 0.95, weight: 1 }, { at: G.play, v: 'key', gain: 0.4 }, { at: G.glass, v: 'glass', gain: 0.23, weight: 0.6 }, { at: G.inside, v: 'street', gain: 0.5 }, { at: G.editor, v: 'shutter', gain: 0.9, weight: 0.7 },
  // The panel is torn out of the picture.
  { at: OPEN[0], v: 'rip', gain: 0.5, pan: 0.2 },
  { at: T.lay[1] - 0.001, v: 'slap', gain: 0.62, rate: 0.72 },
  { at: T.open[0] + 0.001, v: 'board', gain: 0.6 },
  { at: T.open[1] - 0.001, v: 'slap', gain: 0.3, rate: 0.95 },
  { at: T.turn[0] + 0.002, v: 'sheet', gain: 0.55 },
  { at: T.stomp, v: 'stomp', gain: 0.52 },
  { at: T.rise[0] + 0.004, v: 'rip', gain: 0.4, rate: 1.2, pan: -0.25 },
  // Rubber takes hold of the road.
  { at: T.go + 0.0006, v: 'grip', gain: 0.5, pan: 0.1 },
  // A slide on the bass carries the kart out of the book.
  { at: T.go, v: 'slide', gain: 1 },
  { at: LEAVE, v: 'split', gain: 0.36, over: true },
  { at: C.w.break[0], v: 'shell', gain: 0.4, over: true },
  // She has gone into the crack, and it tears on ahead of him: the border of the next clip.
  { at: C.w.run[0], v: 'tear', gain: 0.5, over: true },
  // ACCEPT BOTH CHANGES is a button, and somebody presses it.
  { at: C.m.press, v: 'press', gain: 0.4, over: true, again: 0.0025 }, { at: C.m.burst, v: 'arrive', gain: 0.13, over: true, again: 0.0025 },
  // A fingertip draws on the wet window.
  { at: C.s.trace[0], v: 'finger', gain: 0.55, pan: 0.1, over: true, again: 0.004 }, { at: mix(C.s.trace[0], C.s.trace[1], 0.52), v: 'finger', gain: 0.45, rate: 0.9, pan: 0.2, over: true, again: 0.004 },
  // The door, rain on his face, and his bare feet on the wet street, one sound for each contact in the picture (tools/steps.py). The first two have the street
  // for themselves (`late`), then she begins; two more get a gap in the band.
  { at: C.s.door, v: 'door', gain: 0.5, pan: 0.15, weight: 0.4, over: true, again: 0.003 }, { at: C.s.door + 0.0012, v: 'drops', gain: 0.4, over: true, again: 0.003 },
  ...FEET.map((at, i): Cue => ({ at, v: `step${i % 6}` as Cue['v'], gain: [1, 1.05, 0.9, 0.9, 1.15, 0.95][i % 6], weight: [0, 0, 0, 0, 0.62, 0.5][i % 6], rate: [1, 1.03, 0.98, 1.02, 0.97, 1.01][i % 6], pan: (i % 2 ? 0.16 : -0.16) + 0.04 * i, over: true, again: 0.0014 })),
  { at: C.s.rise[1], v: 'gather', gain: 0.42, over: true, upto: 2.2, from: C.s.rise[0] },
  // The wave draws its breath, and comes down: ink and paper, not sea.
  { at: C.s.break, v: 'draw', gain: 0.56, over: true, upto: 1.1, from: CREST + 0.00005 }, { at: C.s.break, v: 'wave', gain: 0.09, over: true, again: 0.003 },
  ...duel,
  // The missing frame snaps into the film strip.
  { at: K.strike, v: 'key', gain: 0.8, rate: 0.85 },
  // Four blows on the horse: a pad on his back, iron on the strip, a rein pulled tight, a pin through the collar.
  { at: K.memory, v: 'seat', gain: 0.65, pan: -0.15 }, { at: K.shoes, v: 'shoe', gain: 0.62, pan: 0.2 }, { at: K.reins, v: 'rein', gain: 0.75, pan: -0.1 }, { at: K.audit, v: 'pin', gain: 0.55, pan: 0.1 },
  // Back in his room: one key in the silence, under the tower. Then he reaches, and the city objects.
  { at: mix(F.blink, F.answer, 0.42), v: 'tap', gain: 0.5 },
  // The hand comes near and the red key already gives a little.
  { at: mix(F.reach, F.finger, 0.55), v: 'latch', gain: 0.32 },
  // "Undo" is the last word of his sentence and the key under his finger.
  { at: F.read + 0.0008, v: 'undo', gain: 1 }, { at: F.look, v: 'dare', gain: 1 },
  ...landings,
]
export const CUES = cues.sort((a, b) => a.at - b.at)

/* ---- Beds: they only sound while something moves ---- */
export const DIVE = [DIVE0 - 0.004, BEATS.build + 0.006] as const

/* ---- Songs ---- */
export interface Part { /** Name of the stretch in cuts.json */ id: string; /** p from which it plays */ from: number; /** Belongs to one push forward: never heard on the way back, never held. */ once?: boolean; /** from here on it holds its breath: the next stretch is a blow */ /** how far he has to go back before the part before it returns */ back?: number; /** seconds of nothing before it */ late?: number; /** seconds it takes to come up */ soft?: number; /** second of the song at which it is entered from further on */ again?: number; /** it leads up to a frame: from `from` on the film runs by itself (`RUNS`), and second `hit` of the song is heard at `to` */ climb?: { from: number; to: number; hit: number }; hush?: number; /** a shock wears off: after so many seconds it steps back and loses its edge */ calms?: number }
export interface Song {
  id: string
  /** Heard from behind walls while `far` runs, thrown open while its law takes the city, shut again when the next one is on its way. */
  far: readonly [number, number]; open: readonly [number, number]; shut: readonly [number, number]
  parts: Part[]
  /** Past this the next clip begins: whoever is still singing is cut off. */ next: number
  /** Seconds of the song at which a word is over, for a `hush`. */ words?: number[]
  /** Where one part breaks off for another, its last moment rings on in a large dark room. */ rings?: boolean
  /** Here the whole song is drawn in, down to a thread, before a blow. */ draws?: readonly [number, number]
  /** From here on no new line is sung; the word that is being sung is the last. */ ends?: number
  /** No echo behind his last word: something else falls there. */ dry?: boolean
  /** It begins in the open and is not faded in, after so many seconds of only the place itself. */ breath?: number
  /** Longest line it may finish on the way out, seconds. */ waits?: number
  /** Layers that leave him one after another, as his bar drains. */ loses?: Partial<Record<'drums' | 'bass' | 'band', [number, number]>>
}
const hit = (id: string, d: number): [number, number] => { const p = blow(id, mix(C.v.drain[0], C.v.drain[1], d)); return [p, p + 0.0006] }
/** The night train: it is there with the carriage and is left behind when the door opens. */
export const TRAIN = { in: [C.s.law[0] - 0.003, C.s.law[1]], joints: C.s.door + 0.0006, out: [C.s.door, C.s.run[0]] } as const
/** He lies there and nobody plays: only the hall itself is heard. */
export const HALL = [G.fall + 0.0004, G.return] as const
/** Inside Vesper it rains. */
export const VESPER = [G.glass, G.back + 0.0004] as const
export const SONGS: Song[] = [
  {
    id: 'wrong', far: [C.sign[1] - 0.012, C.w.on], open: C.w.law, shut: [C.w.pour[0] + 0.001, C.w.pour[1]],
    // The sweet part stays for as long as the sweet city stands; the hand that cracks it is answered by the scream, and the drop belongs to the frame of ENOUGH.
    parts: [{ id: 'sweet', from: 0 }, { id: 'scream', from: LEAVE, once: true }, { id: 'drop', from: C.w.break[0], calms: 2 }], next: C.m.split,
  },
  { id: 'merge', rings: true, far: [C.w.go + 0.01, C.w.go + 0.017], open: [C.m.split, C.m.out[1]], shut: [C.m.off - 0.019, C.m.off - 0.007], 
    // The fight breaks off, and two small voices say what it was about. The press, a climb that ends on the frame of the hit, and everything at once.
    // Back, each is entered at a sentence, and the climb is only for the way there.
    parts: [{ id: 'main', from: 0 }, { id: 'calm', from: C.m.hush[0], back: 0.0015, again: 142.4 }, { id: 'rise', from: C.m.press, once: true, climb: { from: C.m.climb, to: C.m.burst, hit: 160.335 } }, { id: 'both', from: C.m.burst, back: 0.0025, again: 160.335 }], next: C.s.law[1], waits: 2 },
  // She begins in the open when the carriage is there; the train runs under her (`TRAIN`). The door is the first word of "Seni buraya o getirdi", and from
  // there the song needs no help: it runs, and her last note goes up with the wave. The wave takes a breath in (`draws`), falls, and leaves almost nothing.
  { id: 'sabah', far: [C.s.law[0], C.s.law[0] + 0.0004], open: [C.s.law[0], C.s.law[0] + 0.0012], shut: [C.v.law[0] - 0.006, C.v.law[0]], rings: true, draws: [CREST + 0.0001, C.s.break - 0.0005],
    parts: [{ id: 'main', from: 0, again: 144.66 }, { id: 'run', from: C.s.door, back: 0.001, again: 163.32, late: 0.8 }, { id: 'fall', from: C.s.break, once: true }, { id: 'morning', from: C.s.morning, late: 0.55, soft: 0.22 }], next: C.v.claw[0], waits: 4.4, dry: true, breath: 0.45 },
  {
    id: 'vorathul', far: [C.v.law[0] + 0.004, C.v.law[0] + 0.009], open: C.v.law, shut: [blow('last', C.v.drain[1]) + 0.0006, C.fall[0] + 0.006],
    // His patch notes are read while he claws at the frame; the blow with which he comes out is the blow in the song.
    parts: [{ id: 'notes', from: 0, hush: C.v.head[1] - 0.0036 }, { id: 'main', from: C.v.out[0] }], next: BACK - 0.002, waits: 1.1, dry: true, breath: 0.95, ends: blow('knee', 1.9608) + 0.0006,
    // Ends of the words of the announcement: the blow interrupts him between two of them.
    words: [80.5, 81.3, 83.4, 84.66, 85.16, 85.74, 86.24, 87.02, 88.52, 88.88, 89.94, 90.74, 91.44, 92.46, 93.56, 94.02, 94.5, 94.9, 95.58],
    // Every blow costs him part of his music: the pipes the orchestra, the horn the drums, the knee the bass. The last one leaves him the end of his breath.
    loses: { band: hit('wings', 0.45), drums: hit('horn', 0.6), bass: hit('knee', 0.8) },
  },
]
/** 0 silent, 1 behind walls, 2 wide open. */
export function stageOf(s: Song, p: number) {
  if (p <= s.far[0] || p >= s.shut[1]) return 0
  const shut = span(p, ...s.shut)
  return smooth(span(p, ...s.far)) + smooth(span(p, ...s.open)) - 2 * smooth(shut)
}
/** Between these the button in the menu warns of what comes. */
export const WARN = [C.w.on, C.w.break[0]] as const
