import { G } from '../world/timing'
import { T } from '../districts/popup/score'
import { C } from '../districts/clips/score'
import { smooth, span } from '../core/rand'
import { F } from '../districts/final/score'
import { W } from '../districts/pencereler/score'
import { K } from '../districts/kaynak/score'
import { BEATS, DIVE0, LEGS, STRIKE } from '../score'
import { RESTS } from '../rests'
import { OPEN } from '../ui'
import TAPE from './theme.json'

/**
 * "One Key Down", the film's own song, as one performance that never stops counting while it is on. Its layers start together
 * and only open and close, on beats; the band walks from one part of the song to another on bar lines. The scroll never touches the tempo:
 * p says where he is, the song answers at its next beat.
 */
export type Layer = 'drums' | 'bass' | 'band' | 'colour'
const LAYERS: Layer[] = ['bass', 'drums', 'band', 'colour']
interface Mix { bass: number; drums: number; band: number; /** drums without their feet: 0 the whole kit, 1 only hats and rim */ light?: number; /** brass with a mute in the bell, 0 to 1 */ mute?: number; /** the colour of this page */ colour?: number }
type Path = [first: number, last: number][]
/** Stretches of the song in bars, walked in order and then again. Different lengths, so nobody hears a round. */
const PATHS = {
  groove: [[9, 15], [17, 24], [81, 87], [111, 115], [29, 36], [72, 79]],
  pocket: [[81, 87], [17, 24], [29, 34], [9, 15], [72, 79], [111, 115]],
  chorus: [[29, 36], [111, 115], [12, 15], [85, 88], [17, 24], [72, 79]],
  build: [[17, 28], [29, 36], [9, 15], [81, 87], [72, 79]],
  race: [[72, 79], [111, 115], [85, 88], [12, 15]],
  rails: [[9, 15], [72, 79], [111, 115], [85, 88]],
  // Four pages, four hands: clipped keys, a muted trumpet, a clockwork, a held chord. No page sounds like the one before.
  keys: [[25, 32], [17, 24], [81, 87], [72, 79]],
  answer: [[111, 115], [12, 15], [81, 87], [17, 24]],
  clock: [[81, 87], [17, 24], [9, 15], [72, 79]],
  pull: [[111, 115], [85, 88], [72, 79]],
  gallop: [[81, 87], [17, 24], [72, 79], [9, 15]],
  hold: [[97, 104], [17, 24], [81, 87], [9, 15]],
  verse: [[17, 20], [72, 79], [111, 115], [85, 88], [12, 15]],
  last: [[101, 106], [81, 87], [17, 24], [9, 15], [72, 79]],
} satisfies Record<string, Path>
export interface Place { id: string; from: number; path: keyof typeof PATHS; mix: Mix; /** sung on the way there, and again only for somebody who has gone back to before it */ sing?: 'sung' | 'road' | 'head'; /** added at the bar lines he stays for: after how many bars, what the desk then says */ grows?: [number, Mix][]; /** which of the page colours goes with it */ colour?: 'keys' | 'answer' | 'clock' | 'hold' | 'gallop'; /** nobody has harnessed the band yet: see `loose` */ wild?: boolean; /** heard through a wall */ wall?: boolean; /** sits down on the next beat, in mid-phrase */ cut?: boolean; /** whole bars it is owed, even if he is already past it */ stay?: number; /** the part starts on the next beat, not the next bar */ now?: boolean }
const off = -99
/** He jumps for the film strip, and there the band is waiting for him. */
const leap = LEGS.find((l) => l.p0 >= K.start && l.how === 'jump')
export const BACK = leap ? leap.p0 + (leap.p1 - leap.p0) * (leap.lead ?? 0) : C.fall[1]
/** The theme closes properly before the clips: the record's own last bar and its last hit. */
export const ENDING = C.dusk[0]
/** What the song does where. Levels in dB on top of the record; the page to be read is another arrangement, not a lower volume. */
const places: Place[] = [
  // The snarl alone, in the frame in which the key hits the bottom.
  { id: 'key', from: STRIKE, path: 'groove', mix: { bass: 2.5, drums: off, band: off }, now: true },
  { id: 'fall', from: DIVE0 + 0.006, path: 'groove', mix: { bass: 1.5, drums: 0, band: off } },
  { id: 'city', from: BEATS.build + 0.004, path: 'groove', mix: { bass: 0, drums: -5, band: off, light: 1 } },
  // From the first step towards the tower: "One key down, the whole city stands up!" takes as long as he does.
  { id: 'name', from: 0.3005, path: 'chorus', mix: { bass: 0, drums: 0, band: 1 }, sing: 'sung', now: true },
  { id: 'role', from: 0.497, path: 'pocket', mix: { bass: 0, drums: -4, band: -7, light: 0.55 } },
  { id: 'tram', from: BEATS.ride + 0.02, path: 'pocket', mix: { bass: 0, drums: -2, band: -3, light: 0.35 } },
  { id: 'site', from: BEATS.site, path: 'build', mix: { bass: 0, drums: -5, band: off, light: 1 } },
  // The crew works: the drums make room for hammers and feet. One falls, and everything stops with him: he raises his arm into silence, and only when he is up again does the band dare.
  { id: 'blocks', from: G.land[0] - 0.004, path: 'build', mix: { bass: 0, drums: -13, band: off, light: 0.85 } },
  { id: 'stuck', from: G.fall, path: 'build', cut: true, now: true, mix: { bass: off, drums: off, band: off } },
  { id: 'fixing', from: G.return, path: 'build', mix: { bass: 0, drums: -4, band: -12, light: 0.4 } },
  { id: 'title', from: G.retry, path: 'chorus', mix: { bass: 0, drums: 0, band: 0 } },
  { id: 'play', from: G.play, path: 'pull', now: true, mix: { bass: 1.5, drums: 1, band: 2.5 } },
  // Through the glass: the song stays outside, somewhere behind the rain.
  { id: 'vesper', from: G.glass + 0.0006, path: 'pull', cut: true, wall: true, mix: { bass: -9, drums: -9, band: -5 } },
  { id: 'home', from: G.back + 0.0004, path: 'chorus', now: true, mix: { bass: 0, drums: 0, band: 1 } },
  { id: 'page', from: OPEN[0] + 0.004, path: 'keys', colour: 'keys', mix: { bass: -5, drums: -11, band: off, light: 0.75, colour: 0 } },
  { id: 'cover', from: T.lay[1], path: 'groove', mix: { bass: -1, drums: off, band: off } },
  { id: 'flat', from: T.open[1], path: 'groove', mix: { bass: -0.5, drums: -2, band: -14, light: 0.5 } },
  { id: 'colour', from: T.stomp, path: 'groove', mix: { bass: 0, drums: 0, band: -2 }, now: true },
  // Verse two is about this very book: "I drew a road across a book … the first car took the corner wide". The one voice between the tower and the clips.
  { id: 'road', from: T.land, path: 'verse', mix: { bass: 1, drums: 0.5, band: 2 }, sing: 'road' },
  { id: 'read', from: T.rise[0] + 0.004, path: 'answer', colour: 'answer', mix: { bass: -5, drums: -11, band: -11, mute: 0.9, light: 0.75, colour: 0 } },
  { id: 'drive', from: T.fold[0], path: 'race', mix: { bass: 0, drums: -1, band: 0 } },
  // ENDING: see below. Between here and FROM only the clips have a voice.
  { id: 'rails', from: BACK, path: 'rails', mix: { bass: 5.5, drums: off, band: off } },
  { id: 'hare', from: K.strike, path: 'rails', mix: { bass: 0, drums: 0, band: 2 }, now: true },
  { id: 'press', from: K.open, path: 'clock', colour: 'clock', mix: { bass: -4, drums: -14, band: -14, light: 1, mute: 1, colour: 2 } },
  // A wild horse: everybody plays the right notes, nobody together. Only the hats keep the count, or it would be a mistake and not a game.
  { id: 'wild', from: K.leave + 0.0008, path: 'rails', mix: { bass: -1, drums: 2, band: -2, light: 1 }, wild: true, now: true },
  { id: 'shod', from: K.shoes, path: 'rails', mix: { bass: 0, drums: 1, band: -2 }, wild: true },
  { id: 'pull', from: K.audit, path: 'pull', now: true, stay: 1, mix: { bass: 1.5, drums: 0.5, band: 2.5 } },
  { id: 'tools', from: K.tools - 0.0012, path: 'hold', colour: 'hold', mix: { bass: -4, drums: -10, band: off, light: 0.9, colour: 0 } },
  { id: 'dusk', from: K.go + 0.0008, path: 'gallop', colour: 'gallop', mix: { bass: 1, drums: -1, band: -1, light: 0.3, colour: 0 } },
  // "I never had upstairs neighbors, 'til I built the upstairs over my head": on the way to the house, and to its end while the windows light up.
  { id: 'last', from: K.release - 0.004, path: 'last', mix: { bass: -2, drums: -2.5, band: 0 }, sing: 'head' },
  // The neighbours have the band now. He reads, and hears it through the ceiling.
  { id: 'house', from: W.lit - 0.004, path: 'last', wall: true, mix: { bass: 0, drums: 3, band: 5 } },
  { id: 'street', from: W.leave + 0.0008, path: 'last', mix: { bass: -2, drums: -2.5, band: 0 } },
  // The street gets as small as the loudspeaker on his desk. A key's worth of silence, then his sentence and the bass, in the room.
  { id: 'desk', from: F.start + 0.012, path: 'pocket', mix: { bass: 2, drums: 1, band: 1, light: 0 } },
  { id: 'blink', from: F.blink - 0.006, path: 'pocket', mix: { bass: off, drums: off, band: off }, now: true },
  // The band comes back into the room one by one, towards the hand; what he says then, he says into silence.
  { id: 'again', from: F.answer - 0.008, path: 'groove', mix: { bass: 0, drums: off, band: off }, grows: [[1, { bass: 0, drums: -8, band: off, light: 1 }], [2, { bass: 0, drums: -3, band: -8, light: 0.4 }], [3, { bass: 0, drums: 0, band: 1 }]] },
  { id: 'undo', from: F.read + 0.0006, path: 'groove', mix: { bass: off, drums: off, band: off }, now: true },
  // The empty line belongs to whoever writes on it.
  { id: 'line', from: F.look, path: 'groove', mix: { bass: off, drums: off, band: off }, now: true },
]
/** A page of reading that nobody has written a line for still gets an arrangement of its own, and gives the music back afterwards. */
const HANDS: Pick<Place, 'path' | 'colour' | 'mix'>[] = [
  { path: 'answer', colour: 'answer', mix: { bass: -5, drums: -11, band: -11, mute: 0.9, light: 0.75, colour: 0 } }, { path: 'hold', colour: 'hold', mix: { bass: -4, drums: -10, band: off, light: 0.9, colour: 0 } },
  { path: 'keys', colour: 'keys', mix: { bass: -5, drums: -11, band: off, light: 0.75, colour: 0 } }, { path: 'clock', colour: 'clock', mix: { bass: -4, drums: -13, band: -9, light: 1, mute: 1, colour: 0 } },
]
{
  let hand = 0
  for (const r of RESTS) {
    if (!r.text || r.b < T.end || r.a >= F.start || (r.b > ENDING && r.a < BACK) || places.some((q) => q.from > r.a - 0.03 && q.from <= r.b)) continue
    const before = places.filter((q) => q.from <= r.a).pop()!
    places.push({ id: 'page' + hand, from: r.a - 0.004, ...HANDS[hand++ % HANDS.length] }, { ...before, id: before.id + '+', sing: undefined, from: r.b + 0.0008 })
  }
}
export const PLACES = places.sort((a, b) => a.from - b.from)
const BACKWARDS: Place = { id: 'rewind', from: 0, path: 'race', mix: { bass: -3, drums: -4, band: off, light: 0.3 }, now: true }, BOOK: Mix = { bass: 0, drums: -1, band: 4 }
const LAST_HIT = { bar: 116, ring: 1.9 }
/**
 * Nobody hears a loop who hears no end: a place walks through a minute of the record without coming back to a bar, sits down layer by
 * layer on the way, and then leaves him in peace. His next move, however small, brings the band back on the beat.
 * Seconds in one place, and what is taken off its mix.
 */
const TIRED: [number, Partial<Mix>][] = [[16, { band: -8, drums: -4, light: 0.7 }], [32, { band: off, bass: -2, drums: -7, light: 0.9 }], [47, { drums: off, bass: -4 }], [60, { bass: off }]]
/** After the last line the song sits down sooner: here the finale will begin. */
const SPENT = 11

type Chunk = { at: number; first: number; last: number }
const chunks = Object.fromEntries(Object.entries(TAPE.chunks).filter(([k, c]) => 'first' in c && !k.startsWith('c-'))) as Record<string, Chunk>, tints = TAPE.chunks as unknown as Record<string, Chunk>, words = TAPE.chunks as unknown as Record<string, { at: number; end: number }>
const bar = (n: number) => TAPE.bars[n - 1], beats = TAPE.beats as [number, number][]
const home = (n: number) => Object.keys(chunks).find((k) => n >= chunks[k].first && n <= chunks[k].last)!
const amp = (db: number) => (db <= -90 ? 0 : 10 ** (db / 20))
/** Where a sung line is over, seconds of the song: nobody is cut off in a word. */
const LINES = [31.79, 34.04, 36.19, 37.46, 54.25, 55.76, 57.05, 195.55, 198.1]
/** How far each layer runs behind the hats at `p`, in sixteenths. Two camps and one distance: a canon can be enjoyed, five opinions cannot. HAFIZA: the band, heard twice, agrees with itself. ARAÇLAR: the kick comes in under the hats, where the hooves are.
 *  KURALLAR: the bass locks. DENETİM: everybody together, at full weight. No wrong note before it: a listener took one for a fault of the page. */
const loose = (p: number) => ({ twin: p < K.memory ? 3 : 0, bass: p < K.reins ? 3 : 0 })
const TIGHT = { twin: 0, bass: 0 }, STEP16 = 60 / 128.7 / 4
/** A new part starts a breath before its downbeat, or the crossfade would eat the attack. */
const LEAD = 0.012
/** From "One" to the bar after "Keep it down!", seconds. */
const QUIET = bar(31) + 0.35 - bar(29)
/** A held note of the bass, seconds of the song. */
const LONG = 26.95
/** What is fetched, in the order the film needs it, and the place it is needed for. The bass of the first bars is one small file. */
const ORDER: [string, number][] = [['a-bass', 0], ['a-drums', 0], ['sung', 0], ['b-bass', 0], ['b-drums', 0], ['a-band', 0], ['b-band', 0], ['race-bass', 0.27], ['race-drums', 0.27], ['race-band', 0.27], ['out-bass', T.open[1]], ['out-drums', T.open[1]], ['out-band', T.open[1]], ['c-keys', BEATS.site], ['road', T.lay[1]], ['c-answer', T.lay[1]], ['c-answer2', T.lay[1]], ['c-clock', C.fall[0]], ['last-bass', C.fall[0]], ['last-drums', C.fall[0]], ['last-band', C.fall[0]], ['c-hold', K.strike], ['c-gallop', K.leave], ['head', C.fall[0]], ['undo', K.tools], ['dare', K.tools]]

const weight = (m: Mix) => Math.max(m.band, -30) + Math.max(m.drums, -30) + Math.max(m.bass, -30)
interface Voice { src: AudioBufferSourceNode; env: GainNode }
export class Theme {
  /** The bus of the engine. */
  private lanes: Record<Layer, { in: GainNode; hats: BiquadFilterNode; hats2: BiquadFilterNode; level: GainNode }>
  private sings: GainNode; private box: BiquadFilterNode[]; private side: GainNode[]
  private files = new Map<string, AudioBuffer>(); private asked = new Set<string>(); private busy = 0
  private on: Partial<Record<Layer, Voice>> = {}
  /** Song seconds minus context seconds. One number for all layers: they cannot drift. */
  private shift = 0; private playing = false
  private range: [number, number] = [9, 15]; private step = 0; private place: Place | null = null; private walking: Place | null = null; private chunk = ''
  /** Did he walk into this place, forwards and at a human pace? Decided at the door: by the bar line he may already stand still. */
  private came: Place | null = null; private walkedIn = false; private obey = 0; private stood = 0; private grown = 0; private lineEnd = 0; private pickup = 0; private phrase = 0
  /** What the bass is behind by at this moment, in sixteenths. */
  private behind = 0; private owed: Place | null = null; private paid = 0; private breath = 0; private twin: { late: GainNode; pans: StereoPannerNode[] }; private p = 0
  private since = 0; private tired = 0; private sung = new Set<string>(); private mouth: Voice | null = null
  /** The last hit is on its way or still ringing until this moment. */
  private closing = 0; private closed = false
  constructor(private ctx: BaseAudioContext, bus: GainNode, private fetch: (file: string) => Promise<AudioBuffer>, private echo: (n: AudioNode, a: number, b: number) => void) {
    this.box = (['highpass', 'lowpass'] as const).map((type) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = type === 'highpass' ? 8 : 20000; f.Q.value = 0.8; return f })
    // Left and right folded into each other by `side`: a loudspeaker on a desk has no width.
    const split = ctx.createChannelSplitter(2), join = ctx.createChannelMerger(2); this.side = [0, 1, 2, 3].map((i) => { const g = ctx.createGain(); g.gain.value = i === 0 || i === 3 ? 1 : 0; split.connect(g, i >> 1); g.connect(join, 0, i & 1); return g })
    this.box[0].connect(this.box[1]); this.box[1].channelCount = 2; this.box[1].channelCountMode = 'explicit'; this.box[1].connect(split); join.connect(bus)
    const lane = () => { const i = ctx.createGain(), hats = ctx.createBiquadFilter(), hats2 = ctx.createBiquadFilter(), level = ctx.createGain(); for (const f of [hats, hats2]) { f.type = 'highpass'; f.frequency.value = 8; f.Q.value = 0.6 } level.gain.value = 0; i.connect(hats).connect(hats2).connect(level).connect(this.box[0]); return { in: i, hats, hats2, level } }
    this.lanes = { drums: lane(), bass: lane(), band: lane(), colour: lane() }; this.lanes.band.hats2.type = 'lowpass'; this.lanes.band.hats2.frequency.value = 20000
    this.sings = ctx.createGain(); this.sings.connect(bus)
    // The band's other opinion of the same bars, for as long as the horse is wild.
    { const { level } = this.lanes.band, wait = ctx.createDelay(1), late = ctx.createGain(), pans = [0, 0].map(() => ctx.createStereoPanner()); wait.delayTime.value = 3 * STEP16; late.gain.value = 0; level.disconnect(); level.connect(pans[0]).connect(this.box[0]); level.connect(late).connect(wait).connect(pans[1]).connect(this.box[0]); this.twin = { late, pans } }
  }
  /** Three at a time, in order, and only what lies ahead of him within reach. */
  load(p: number) {
    for (const [id, near] of ORDER) {
      if (this.busy >= 3) return
      if (this.asked.has(id) || p < near || (p > ENDING && p < C.v.on && !id.startsWith('race'))) continue
      this.asked.add(id); this.busy++
      this.fetch(`/sound/theme/${id}.m4a`).then((b) => { this.files.set(id, b) }, () => { setTimeout(() => this.asked.delete(id), 4000) }).finally(() => { this.busy-- })
    }
  }
  private has(n: number) { return this.files.has(home(n) + '-bass') }
  private now() { return this.ctx.currentTime + this.shift }

  /** Seconds until the sung line is over, 0 while nobody sings. */
  get phraseLeft() { const n = this.now(), e = this.mouth && this.playing ? LINES.find((q) => q > n + 0.08) : undefined; return e === undefined ? 0 : e - n }

  private hush(v: Voice, t: number, fade: number) { v.env.gain.cancelScheduledValues(t - fade); v.env.gain.setValueAtTime(1, Math.max(this.ctx.currentTime, t - fade)); v.env.gain.linearRampToValueAtTime(0, Math.max(this.ctx.currentTime + 0.005, t)); v.src.stop(Math.max(this.ctx.currentTime + 0.01, t + 0.02)) }
  private start(l: Layer, when: number, song: number, rise: number) {
    const k = l === 'colour' ? this.tint(song) : this.chunk, b = k && this.files.get(l === 'colour' ? k : k + '-' + l), c = k && (l === 'colour' ? tints[k] : chunks[k]); if (!b || !c) return
    const src = this.ctx.createBufferSource(), env = this.ctx.createGain(); src.buffer = b; src.connect(env).connect(this.lanes[l].in)
    const from = song - c.at - (l === 'bass' ? this.behind * STEP16 : 0), at = when + Math.max(0, -from)
    env.gain.setValueAtTime(0, at); env.gain.linearRampToValueAtTime(1, at + rise); src.start(at, Math.max(0, from)); this.on[l] = { src, env }
  }
  /** The colour of the place he is in, if it was recorded for this moment of the song. */
  private tint(song: number) { const k = this.walking?.colour; return k && Object.keys(tints).find((q) => q.startsWith('c-' + k) && song > tints[q].at && song < bar(tints[q].last + 1) - 0.2) }
  /** The band goes to bar `n`, and is there at context time `t`. */
  private go(n: number, t: number, song = bar(n), rise = 0.01) {
    const same = home(n) === this.chunk && Math.abs(song - (t + this.shift)) < 1e-4
    this.shift = song - t
    if (same && this.playing) return
    for (const l of LAYERS) { const v = this.on[l]; if (v) this.hush(v, t, LEAD); delete this.on[l] }
    this.chunk = home(n); this.playing = true; this.behind = (this.walking?.wild ? loose(this.p) : TIGHT).bass
    for (const l of LAYERS) this.start(l, t - LEAD, song - LEAD, rise)
  }
  private stop(fade: number) { for (const l of LAYERS) { const v = this.on[l]; if (v) this.hush(v, this.ctx.currentTime + fade, fade); delete this.on[l] } this.playing = false; this.place = this.walking = null; this.lineEnd = this.phrase = this.pickup = 0; this.shutUp(fade) }
  private shutUp(fade = 0.12) { if (this.mouth) this.hush(this.mouth, this.ctx.currentTime + fade, fade); this.mouth = null }
  private sing(id: 'sung' | 'road' | 'head', t: number, shift = this.shift) {
    const b = this.files.get(id); if (!b) return
    const src = this.ctx.createBufferSource(), env = this.ctx.createGain(), from = t + shift; src.buffer = b; env.gain.value = id === 'head' ? 0.7 : id === 'road' ? 1.15 : 1; src.connect(env).connect(this.sings)
    const lead = words[id].at - from, when = Math.max(t - LEAD, t + lead); src.start(when, Math.max(0, when + shift - words[id].at)); this.mouth = { src, env }; src.onended = () => { if (this.mouth?.src === src) this.mouth = null }
  }
  /** Open and close at `t`: a hand on a fader, not a fade. */
  private desk(m: Mix, t: number, tau: number) {
    for (const l of LAYERS) {
      const g = this.lanes[l].level.gain, to = m[l] ?? off; g.cancelScheduledValues(t); g.setTargetAtTime(amp(to), t, to <= -90 ? Math.max(tau, 0.05) : tau)
      if (l === 'drums') for (const f of [this.lanes[l].hats, this.lanes[l].hats2]) { f.frequency.cancelScheduledValues(t); f.frequency.setTargetAtTime(8 * (1500 / 8) ** (m.light ?? 0), t, tau) }
      if (l === 'band') for (const [f, open, shut] of [[this.lanes[l].hats, 8, 480], [this.lanes[l].hats2, 20000, 1900]] as const) { f.frequency.cancelScheduledValues(t); f.frequency.setTargetAtTime(open * (shut / open) ** (m.mute ?? 0), t, tau) }
    }
  }
  /** What the desk says here by now. */
  private full(q: Place) { return this.grown && q.grows ? q.grows[this.grown - 1][1] : q.mix }
  private nextBeat(after: number) { for (const [t] of beats) if (t > after) return t; return after }

  /** `v`: film per second. True while the song still owes its last hit: the clip next door waits for it. */
  update(p: number, dir: number, v: number, jump: boolean, wait: boolean) {
    const t = this.ctx.currentTime, clips = !this.back && p >= ENDING && p < BACK
    // He walked over a place that has a bar coming to it: it gets its bar, and then he gets his page.
    if (dir > 0 && !jump) for (const q of PLACES) if (q.stay && this.p < q.from && p >= q.from) { this.owed = q; this.paid = 0; /* The pin cuts everything. One breath, and they come in as one. */ if (this.playing) { this.breath = t + 0.17; this.desk({ bass: off, drums: off, band: off }, t, 0.012) } }
    if (this.owed && (dir < 0 || jump || p > K.go || (this.paid && t > this.paid))) this.owed = null
    this.p = p
    // Whoever goes back to before a sung line is on his way to it again.
    if (dir < 0) for (const q of PLACES) if (q.sing && p < q.from - 0.004) this.sung.delete(q.sing)
    this.load(p)
    if (this.closing && t > this.closing) { this.closing = 0; if (this.playing) this.stop(0.01) }
    if (this.back && (p < STRIKE || dir > 0)) this.back = false
    if (p < STRIKE) { if (this.playing) this.stop(0.25); this.closed = false; return false }
    if (clips) {
      if (this.closing) { if (p > C.w.law[0] && p < BACK) { this.stop(0.18); this.closing = 0 } return !!this.closing }
      if (!this.playing || this.closed) { if (this.playing) this.stop(0.1); return false }
      this.closed = true
      // Forward he is owed an ending. Out of a menu, or in full flight, there is no time for one.
      // In at the next beat, on the same beat of the closing bar: the last hit comes one bar later at most.
      const [n, k] = beats.find(([s]) => s > this.now() + 0.03) ?? [0, 1], wait = n - this.shift - t, first = beats.findIndex(([s]) => s >= bar(LAST_HIT.bar) - 0.01)
      if (jump || dir < 0 || p > C.w.on || !this.files.has('out-drums')) { this.stop(0.12); return false }
      this.shutUp(); this.go(LAST_HIT.bar, t + wait, beats[first + k - 1][0]); this.desk({ bass: 0, drums: 0, band: 1 }, t + wait, 0.01); this.closing = t + wait + bar(LAST_HIT.bar + 1) - beats[first + k - 1][0] + LAST_HIT.ring
      return true
    }
    this.closed = false; if (this.closing) { this.stop(0.05); this.closing = 0 }
    let i = PLACES.length - 1; while (i > 0 && p < PLACES[i].from) i--
    const want = this.back ? BACKWARDS : this.owed ?? PLACES[i]
    // Out of the picture and into the room: the whole street goes into the monitor as the lens leaves it.
    // It stays in there until the band has really stopped, a beat after the picture has.
    { const k = p < F.blink ? smooth(span(p, F.start + 0.004, F.room)) : this.place?.id === 'desk' ? 1 : 0; this.box[0].frequency.setTargetAtTime(8 * (430 / 8) ** k, t, 0.05); this.box[1].frequency.setTargetAtTime(this.place?.wall ? 430 : 20000 * (3000 / 20000) ** k, t, this.place?.wall ? 0.16 : 0.05); for (const [n, g] of this.side.entries()) g.gain.setTargetAtTime(n === 0 || n === 3 ? 1 - k / 2 : k / 2, t, 0.05) }
    if (want !== this.came) { this.came = want; this.pickup = 0; this.walkedIn = dir > 0 && !jump && v < 0.3 }
    if (!this.playing) {
      // The last clip still has a note to finish; the first note of the bass is where it lands.
      if (wait) return false
      const n = PATHS[want.path][0][0]
      if (!this.has(n)) return false
      // The first beat is the key. Anywhere else he walks in on a playing band.
      const struck = (want.id === 'key' || want.id === 'rails') && dir > 0 && !jump
      this.place = this.walking = want; this.range = PATHS[want.path][0]; this.step = 0; this.go(n, t + 0.02, bar(n), struck ? 0.004 : 0.35); this.grown = want.grows?.length ?? 0; this.desk(this.full(want), t, struck ? 0.001 : 0.15); this.since = t; this.tired = 0
      // Whoever comes home plays his phrase to the end before anybody sits down.
      this.phrase = want.id === 'rails' ? bar(n + 4) - this.shift : 0
      return false
    }
    if (this.breath && t < this.breath - 0.05) return false
    this.breath = 0
    // Who still sings is heard out to the end of the line; what sits down waits for him.
    if (this.mouth && !want.sing && want.id !== 'role' && !this.lineEnd) { const q = LINES.find((e) => e > this.now() + 0.08); this.lineEnd = q === undefined || v > 0.3 || jump ? t + 0.1 : q - this.shift; if (this.lineEnd > t + 8) this.lineEnd = t + 0.1; this.hush(this.mouth, this.lineEnd + 0.06, 0.06) }
    if (this.lineEnd && t > this.lineEnd) { this.mouth = null; this.lineEnd = 0 }
    const held = Math.max(this.lineEnd, v < 0.4 ? this.phrase : 0) > t + 0.1
    for (const l of LAYERS) if (!this.on[l] && (l === 'colour' ? this.files.has(this.tint(this.now() + 0.6) ?? '') : this.files.has(this.chunk + '-' + l))) { const s = this.nextBeat(this.now() + 0.03); this.start(l, s - this.shift - LEAD, s - LEAD, 0.01) }
    if (!jump) this.harness(t)
    // Levels: at the next beat.
    if (want !== this.place) {
      // Opening up is a beat away. Sitting down waits for half a bar, and lets the last chord ring a little.
      const down = weight(want.mix) < weight(this.place!.mix) - 6, s = (down && !want.cut ? this.half(this.now() + 0.01) : want.wild ? this.sixteenth(this.now() + 0.01) : this.nextBeat(this.now() + 0.01)) - this.shift
      if ((s - t < 0.06 && !(down && held)) || jump) { if (down && this.place!.mix.band > -90 && !jump) this.echo(this.lanes.band.level, t, s + 0.12); this.grown = want.grows && (dir < 0 || jump) ? want.grows.length : 0; this.desk(this.full(want), s, down ? 0.11 : 0.03); this.place = want; this.since = t; this.tired = 0; if (want === this.owed) this.paid = s + want.stay! * 1.865 - 0.25 }
    } else if (want.grows && this.grown < want.grows.length && this.now() > bar(1) && t - this.since > want.grows[this.grown][0] * 1.865 - 0.5) {
      const s = this.edge(this.now() + 0.01) - this.shift
      if (s - t < 0.06) this.desk(want.grows[this.grown++][1], s, 0.03)
    } else if (this.tired && Math.abs(p - this.stood) > 0.0015) {
      const s = this.nextBeat(this.now() + 0.01) - this.shift
      if (s - t < 0.06) { this.desk(this.full(want), s, 0.04); this.tired = 0; this.since = t; this.stood = p }
    } else if (this.tired < TIRED.length && t - this.since > (want.id === 'last' ? SPENT * (this.tired + 1) : TIRED[this.tired][0])) {
      const s = this.edge(this.now() + 0.01) - this.shift
      if (s - t < 0.06) { const own = this.full(want), m = { ...own }; for (let k = 0; k <= this.tired; k++) for (const [q, d] of Object.entries(TIRED[k][1]) as [keyof Mix, number][]) m[q] = q === 'light' ? Math.max(d, own.light ?? 0) : d === off ? off : (own[q] ?? 0) + d; if (m.band <= -90 && this.tired === 1) this.echo(this.lanes.band.level, t, s + 0.12); if (m.bass <= -90) this.echo(this.lanes.bass.level, t, s + 0.12); this.desk(m, s, m.bass <= -90 ? 0.03 : 0.35); this.tired++; this.stood = p }
    }
    // Somebody upstairs has asked for quiet, and gets it, for as long as he stands there.
    if (this.obey && want.id !== 'name') this.obey = 0
    if (this.obey && this.obey - t < 0.06) { this.echo(this.lanes.band.level, t, this.obey + 0.12); this.desk({ bass: -1.5, drums: -6, band: -14, light: 0.5 }, this.obey, 0.05); this.obey = 0; this.since = t }
    // Parts: at the next bar line, or the next beat where the picture has a downbeat of its own.
    if (want !== this.walking && !held) {
      const n = PATHS[want.path][0][0], fresh = want.sing && !this.sung.has(want.sing) && this.walkedIn && this.files.has(want.sing)
      if (this.walking?.path === want.path && !fresh && !want.colour) this.walking = want
      else if (this.has(n)) {
        // Words that begin before the bar are sung over the end of the part before.
        const early = fresh && !want.now ? bar(n) - words[want.sing!].at : 0
        if (early > 0.1 && !this.pickup) { const e = this.edge(this.now() + early + 0.04) - this.shift; if (e - early - t < 0.07) { this.pickup = e; this.sung.add(want.sing!); this.sing(want.sing!, e - early, bar(n) - e) } return false }
        const s = this.pickup || (want.now && dir > 0 ? this.nextBeat(this.now() + 0.02) : this.edge(this.now() + 0.02)) - this.shift
        if (s - t < 0.07) { this.pickup = 0; this.range = PATHS[want.path][0]; this.step = 0; this.walking = want; this.go(n, s); if (fresh) { this.sung.add(want.sing!); this.sing(want.sing!, s); this.obey = want.sing === 'sung' ? s + QUIET : 0 } }
      }
    }
    // The end of a stretch: on to the next one, or back to the start of this one while the next is still on its way.
    const end = bar(this.range[1] + 1) - this.shift
    if (end - t < 0.09) {
      const path = PATHS[this.walking!.path] as Path; let k = (this.step + 1) % path.length
      for (let c = 0; c < path.length && !this.has(path[k][0]); c++) k = (k + 1) % path.length
      this.step = k; this.range = path[k]; this.go(this.range[0], Math.max(end, t + LEAD + 0.004))
    }
    return false
  }
  /** Each blow puts one layer in its place, within a sixteenth of the blow. */
  private harness(t: number) {
    const q = this.walking?.wild ? loose(this.p) : TIGHT, { late, pans } = this.twin
    late.gain.setTargetAtTime(q.twin ? 0.75 : 0, t, 0.012); pans[0].pan.setTargetAtTime(q.twin ? -0.7 : 0, t, 0.02); pans[1].pan.setTargetAtTime(q.twin ? 0.7 : 0, t, 0.02)
    const s = this.sixteenth(this.now() + 0.012), at = s - this.shift
    if (at - t < 0.05 && this.on.bass && this.behind !== q.bass) { this.behind = q.bass; this.hush(this.on.bass, at, LEAD); this.start('bass', at - LEAD, s - LEAD, 0.006) }
  }
  private sixteenth(after: number) { const i = beats.findIndex(([t]) => t > after), a = beats[i - 1]?.[0] ?? 0, d = (beats[i][0] - a) / 4; return a + Math.ceil((after - a) / d) * d }
  private said = 0
  /** A spoken word of the finale, on the frame it belongs to. Said once, until the film has been run back. */
  say(id: 'undo' | 'dare') {
    const b = this.files.get(id); if (!b || this.sung.has(id)) return 0
    // The city lets him finish, barely: the hand is faster than the sentence.
    const t = Math.max(this.ctx.currentTime, this.said + 0.02); this.said = t + b.duration - 0.33
    // Not the singer's mouth: a change of place must not cut a joke in half.
    this.sung.add(id); const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); g.gain.value = id === 'dare' ? 1.15 : 1.8; s.buffer = b; s.connect(g).connect(this.sings); s.start(t)
    if (id === 'dare') this.echo(g, t + 0.7, t + 1.3)
    return t
  }
  /** GERİ AL: the band runs along until the key is up again, and then it is the first time once more. */
  private back = false
  rewind() { this.back = true; this.sung.clear() }
  /** On the run back his worlds go by: the book's brass for a moment, and on the way to the key the first words of the chorus. */
  pass(what: 'book' | 'over' | 'tower') {
    const t = this.ctx.currentTime
    if (what !== 'tower') { this.desk(what === 'book' ? BOOK : BACKWARDS.mix, t, 0.05); return }
    const b = this.files.get('sung'); if (!b) return
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; g.gain.setValueAtTime(0.78, t); g.gain.setValueAtTime(0.78, t + 1.33); g.gain.linearRampToValueAtTime(0, t + 1.41); s.connect(g).connect(this.sings); s.start(t, 0.2, 1.7)
  }
  /** One long note of the record's bass, pulled up from below: the kart leaves the book. */
  slide() {
    const b = this.files.get('a-bass'), t = this.ctx.currentTime; if (!b || !this.playing) return
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.setValueAtTime(0.5, t); s.playbackRate.exponentialRampToValueAtTime(1, t + 0.62)
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.5, t + 0.05); g.gain.setValueAtTime(1.5, t + 0.6); g.gain.linearRampToValueAtTime(0, t + 0.78); s.connect(g).connect(this.sings); s.start(t, LONG - chunks.a.at, 1.2); s.stop(t + 0.8)
  }
  /** Context time of the next eighth, for what should land on the song. */
  eighth() { if (!this.playing) return 0; const n = this.now() + 0.01, i = beats.findIndex(([t]) => t > n), h = (beats[i - 1][0] + beats[i][0]) / 2; return (h > n ? h : beats[i][0]) - this.shift }
  private half(after: number) { return beats.find(([t, n]) => t > after && n % 2 === 1)?.[0] ?? after }
  private edge(after: number) { return TAPE.bars.find((b) => b > after) ?? after }
  silence() { if (this.playing) this.stop(0.02); this.closing = 0 }
  state() { return { playing: this.playing, place: this.place?.id, bar: this.playing ? TAPE.bars.filter((b) => b <= this.now()).length : 0, files: this.files.size, closing: this.closing > 0 } }
}
