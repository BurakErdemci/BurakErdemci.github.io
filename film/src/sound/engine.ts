import { clamp, mix, rng, smooth, span } from '../core/rand'
import { BEATS, STRIKE, himAt, legFor } from '../score'
import { CUES, DIVE, HALL, SONGS, TRAIN, VESPER, stageOf, type Cue, type Part, type Song } from './score'
import { RATE, type Bed, type Voice, type Wave } from './voices'
import { C } from '../districts/clips/score'
import { T } from '../districts/popup/score'
import { F } from '../districts/final/score'
import CUTS from './cuts.json'
import { Theme } from './theme'
import { BACK } from './theme'
import { K } from '../districts/kaynak/score'
import { toClock } from '../reel'
import { RESTS } from '../rests'

/**
 * The graph, and what p does to it. No DOM and no wishes of the visitor in here: it takes any AudioContext, so the
 * same code that plays in the page is rendered to a file by tools/sound.mjs.
 *
 *   songs ─┐
 *   cues  ─┼─ gate ─ out        gate is the mute: one ramp, everything behind it
 *   theme ─┘
 */
interface Cut { at: number; /** second of the original song at `at` */ from: number; end: number; loop?: [number, number]; /** in layers instead of one file */ files?: Record<Lane, string>; /** [place in the file, second of the song], one per piece */ map?: [number, number, number?][]; /** words, start and end, in the file: with them voice and band can leave one after the other */ words?: [number, number][]; /** on the way in it leaves something out: at the first place it goes on from the second */ skip?: [number, number]; /** moments at which a sung line is over */ breaths?: number[] }
type Lane = 'all' | 'voice' | 'drums' | 'bass' | 'band'
const cuts = CUTS as unknown as Record<string, { file: string; parts: Record<string, Cut> }>

/** Behind walls: this loud, and nothing above or below these. */
const FAR = 0.42, WALL = [170, 430]
/** Films skip when somebody lands on a page; nothing on the way is played then. */
const LEAP = 0.02
/** Seconds from the start of "My finger's on undo" to its last syllable. */
const DO = 1.44
/** Film per second from which nobody is listening to a city any more: the run back to the start, a jump of the menu. */
const RUSH = 0.42
const SPOKEN = new Set<string>(['slide', 'undo', 'dare'])

interface Playing { srcs: Partial<Record<Lane, AudioBufferSourceNode>>; envs: GainNode[]; cut: Cut; since: number; from: number; hushed: boolean; first?: AudioBufferSourceNode }
const UP = Float32Array.from({ length: 33 }, (_, i) => Math.sin((i / 32) * Math.PI / 2)), DOWN = UP.slice().reverse()
class Track {
  private files = new Map<string, AudioBuffer>(); private asked = new Set<string>()
  private lows; private walls: BiquadFilterNode[]; private level; private edge: BiquadFilterNode; private calm: GainNode; private lanes: Partial<Record<Lane, GainNode>> = {}
  private now: Playing | null = null; private part = -1
  /** Context time at which it has walked out. Songs end where the singer breathes, not where the scroll is. */
  private leaving = 0
  constructor(private e: Engine, readonly song: Song) {
    const c = e.ctx
    this.lows = c.createBiquadFilter(); this.lows.type = 'highpass'; this.lows.frequency.value = WALL[0]; this.lows.Q.value = 0.5
    // Two in a row: a wall, not a tone knob.
    this.walls = [0.54, 1.31].map((q) => { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = WALL[1]; f.Q.value = q; return f })
    this.level = c.createGain(); this.level.gain.value = 0
    this.edge = c.createBiquadFilter(); this.edge.type = 'peaking'; this.edge.frequency.value = 3900; this.edge.Q.value = 0.7; this.calm = c.createGain()
    this.lows.connect(this.edge).connect(this.calm).connect(this.walls[0]).connect(this.walls[1]).connect(this.level).connect(e.songs)
  }
  get held() { return this.files.size > 0 }
  /** It is still finishing its line: nobody else may begin. */
  get ringing() { return this.leaving > this.e.ctx.currentTime }
  private get list() { const c = cuts[this.song.id]; return [c.file, ...Object.values(c.parts).flatMap((q) => (q.files ? Object.values(q.files) : []))] }
  private load() {
    for (const f of this.list) if (!this.asked.has(f)) { this.asked.add(f); this.e.fetch(f).then((b) => { if (this.asked.has(f)) this.files.set(f, b) }, () => { setTimeout(() => this.asked.delete(f), 4000) }) }
  }
  private lane(l: Lane) { return (this.lanes[l] ??= (() => { const g = this.e.ctx.createGain(); g.connect(this.lows); return g })()) }
  private stop(fade: number, at = this.e.ctx.currentTime) {
    const n = this.now; if (!n) return
    this.now = null
    for (const { gain } of n.envs) { gain.cancelScheduledValues(at); gain.setValueAtTime(gain.value, at); gain.linearRampToValueAtTime(0, at + fade) }
    for (const q of [...Object.values(n.srcs), ...(n.first ? [n.first] : [])]) q.stop(at + fade + 0.02)
  }
  private start(id: string, from: number, rise: number, late = 0) {
    const c = this.e.ctx, t = c.currentTime + 0.004 + late, cut = cuts[this.song.id].parts[id], files: Partial<Record<Lane, string>> = cut.files ?? { all: cuts[this.song.id].file }, n: Playing = { srcs: {}, envs: [], cut, since: t, from, hushed: false }
    for (const [l, f] of Object.entries(files) as [Lane, string][]) {
      const src = c.createBufferSource(), g = this.lane(l), way = c.createGain(); src.buffer = this.files.get(f)!
      if (cut.loop) { src.loop = true; [src.loopStart, src.loopEnd] = cut.loop }
      // One envelope per layer: they part again in the lanes behind it.
      way.gain.setValueAtTime(0, t); way.gain.linearRampToValueAtTime(1, t + rise); src.connect(way).connect(g)
      if (cut.skip && from < cut.skip[0]) {
        // Two pieces of one file, joined with the same short crossfade as inside the files.
        const first = c.createBufferSource(), out = c.createGain(), at = t + cut.skip[0] - from, X = 0.022, up = c.createGain()
        first.buffer = src.buffer; first.connect(out).connect(way); out.gain.setValueCurveAtTime(DOWN, at - X, X); first.start(t, from, cut.skip[0] - from)
        src.disconnect(); src.connect(up).connect(way); up.gain.setValueAtTime(0, t); up.gain.setValueCurveAtTime(UP, at - X, X); src.start(at - X, cut.skip[1] - X); n.first = first
      } else if (cut.loop) src.start(t, from); else src.start(t, from, cut.end - from)
      n.srcs[l] = src; n.envs.push(way)
    }
    this.now = n
  }
  /** Place in the file of a second of the song. */
  private place(cut: Cut, song: number) { const m = cut.map?.filter(([, s, r]) => r !== 0 && s <= song + 1e-6).pop(); return m ? m[0] + song - m[1] : cut.at + song - cut.from }
  private until(p: number, to: number, since: number) { return this.e.until(p, to, since) }
  /** Something answers from under the armour: for that moment his singing steps back 3 dB, no more. */
  wince(sec: number, after: number) {
    const g = this.now?.cut.words ? undefined : this.lanes.voice?.gain, t = this.e.ctx.currentTime; if (!g || !this.now || this.song.id !== 'vorathul') return
    g.cancelScheduledValues(t); g.setTargetAtTime(0.7, t + after, 0.015); g.setTargetAtTime(1, t + after + sec, 0.06)
  }
  /** A moment of it in passing. */
  glimpse(second: number, long: number) {
    const c = this.e.ctx, t = c.currentTime, cut = cuts[this.song.id].parts.morning ?? cuts[this.song.id].parts.main, b = this.files.get(cuts[this.song.id].file); if (!b) return
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(9000, t + 0.3); s.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.8, t + 0.12); g.gain.setValueAtTime(0.8, t + long - 0.25); g.gain.linearRampToValueAtTime(0, t + long)
    s.connect(f).connect(g).connect(this.e.songs); s.start(t, second - cut.from + cut.at, long)
  }
  /** Second of the original song that sounds now, for the pictures on the walls. */
  second() {
    const n = this.now; if (!n) return null
    const [a, b] = n.cut.loop ?? [n.cut.at, n.cut.end]; let q = n.from + Math.max(0, this.e.ctx.currentTime - n.since); if (n.cut.skip && n.from < n.cut.skip[0] && q > n.cut.skip[0]) q += n.cut.skip[1] - n.cut.skip[0]; if (q > b) q = a + ((q - a) % (b - a))
    // On the way into its loop a part may leave something out.
    if (!n.cut.loop) q = Math.min(q, b)
    const m = n.cut.map?.filter(([at]) => at <= q + 1e-6).pop()
    return m ? m[1] + (q - m[0]) * (m[2] ?? 1) : n.cut.from + q - n.cut.at
  }
  /** Which stretch belongs to p. A stretch for one push forward is skipped when he comes from further on. */
  private want(p: number) {
    const P = this.song.parts; let i = 0
    while (i + 1 < P.length && p >= P[i + 1].from) i++
    if (i === this.part - 1 && p > P[this.part].from - (P[this.part].back ?? 0)) i++
    if (P[i].once && this.part !== i && this.part !== i - 1) i--
    return i
  }
  /** Seconds until the line that is being sung is over. */
  private line(t: number) {
    const n = this.now!, [a, b] = n.cut.loop ?? [n.cut.at, n.cut.end], list = n.cut.breaths ?? []; let at = n.from + t - n.since; if (n.cut.skip && n.from < n.cut.skip[0] && at > n.cut.skip[0]) at += n.cut.skip[1] - n.cut.skip[0]
    if (at > b) at = a + ((at - a) % (b - a))
    const next = [...list, ...list.filter((q) => q > a).map((q) => q + b - a)].find((q) => q > at + 0.06)
    return next !== undefined && next - at < (this.song.waits ?? 3.4) ? next - at : 0.2
  }
  /** Seconds until the line that is being heard is over; 0 if there is none. */
  get phrase() { return this.now && !this.leaving && this.now.cut.breaths && this.level.gain.value > 0.3 ? this.line(this.e.ctx.currentTime) : 0 }
  /** `settled`: he goes forward, or has stopped. Flying back through a city he only hears its colour. `wait`: somebody else still has the word. */
  update(p: number, dir: number, jump: boolean, wait: boolean, settled: boolean, rush: boolean) {
    const c = this.e.ctx, t = c.currentTime, S = this.song, near = p > S.far[0] - 0.13 && p < S.shut[1] + 0.09
    // From his room one press takes the visitor back through everything: this one song is kept ready for it.
    const ready = S.id === 'sabah' && p > F.start
    if (near || ready) this.load()
    else if (this.held && !this.now && (p < S.far[0] - 0.4 || p > S.shut[1] + 0.4)) { this.files.clear(); this.asked.clear() }
    if (S.rings && this.now) this.room ??= this.listen()
    if (rush) { if (this.now) this.quit(0.18); return 0 }
    const gone = p >= S.shut[0], s = wait ? 0 : stageOf(S, p)
    // Leaving: the line is finished, the last chord dies on the road, and only then is it quiet.
    if (this.now && gone && dir >= 0 && !jump) {
      if (!this.leaving) {
        const end = t + this.line(t), tail = 0.7, g = this.level.gain
        // The next word must not begin; the last one goes on down the road as an echo.
        g.cancelScheduledValues(t); g.setTargetAtTime(g.value, t, 0.01); g.setTargetAtTime(0, end, S.dry ? 0.06 : 0.022); if (!S.dry) this.e.throw(this.level, end - 0.3, end + 0.04)
        this.leaving = end + tail; this.e.exits.push([S.id, +t.toFixed(2), +(end - t).toFixed(2), +((this.second() ?? 0) + end - t).toFixed(2)])
      } else if (p > S.next && this.leaving > t + 0.16) { this.level.gain.cancelScheduledValues(t); this.level.gain.setTargetAtTime(0, t, 0.035); this.leaving = t + 0.15 }
      if (t > this.leaving) this.quit(0.01)
      return 1
    }
    // He has said his last word; standing there does not make him begin again.
    if (gone && !this.now && !this.leaving && dir >= 0) return 0
    if (this.leaving) { if (this.now) this.quit(0.05); else if (t > this.leaving) this.leaving = 0; return 0 }
    const x = clamp(s - 1) * (settled ? 1 : 0.32), g = s <= 1 ? s * FAR : mix(FAR, 1, x ** 1.4), suck = S.draws && this.part >= 0 && this.part < 2 ? smooth(span(p, ...S.draws)) : 0, k = jump ? 0.001 : dir < 0 || !settled ? 0.16 : 0.045
    this.level.gain.setTargetAtTime(g * (1 - 0.82 * suck), t, k); this.lows.frequency.setTargetAtTime(mix(WALL[0], 12, x), t, k)
    for (const w of this.walls) w.frequency.setTargetAtTime(WALL[1] * (19500 / WALL[1]) ** (x * (1 - 1.05 * suck)), t, k)
    for (const [l, [a, b]] of Object.entries(S.loses ?? {}) as [Lane, [number, number]][]) this.lane(l).gain.setTargetAtTime(1 - span(p, a, b), t, 0.03)
    if (s <= 0) { if (this.now) this.quit(dir < 0 ? 0.4 : 0.15); return 0 }
    if (this.list.some((f) => !this.files.has(f))) return x
    { const c = S.parts[this.part]?.climb; if (c && dir >= 0) this.lead(p, t, c) }
    const i = this.part < 0 && dir <= 0 ? this.settle(p) : this.want(p), id = S.parts[i].id, cut = cuts[S.id].parts[id]
    if (!this.now || i !== this.part) {
      const cold = this.part < 0, forward = i > this.part, first = !this.e.heard
      this.e.heard = true
      // Forward the cut is the point and lands on the frame; back it is a change of weather.
      const C1 = S.parts[i].climb
      if (this.now) { if (forward && S.rings) this.ring(t, C1 ? 0.8 : 2); if (forward && this.now.cut.words) this.part2(this.now, t, !!C1); else this.stop(forward ? (S.rings ? 0.03 : 0.008) : 0.2) }
      if (!C1) this.hold(t)
      const re = !forward && !cold || cold && dir < 0 ? S.parts[i].again : undefined
      if (C1) {
        // `lead` begins it, when the film has begun to run by itself.
      } else if (re !== undefined) this.start(id, this.place(cut, re), 0.25)
      else if (cold || this.now === null) this.start(id, cold && dir <= 0 && cut.loop ? cut.loop[0] : cut.at, cold ? (S.breath && !jump ? 0.012 : first || jump ? 1.1 : dir < 0 ? 0.8 : 0.35) : forward ? S.parts[i].soft ?? 0.004 : 0.5, cold && !jump && dir > 0 ? S.breath : !cold && forward ? S.parts[i].late : 0)
      // The entrance is a shock. After two seconds the joke is told, and it goes on as music.
      { const q = S.parts[i].calms; for (const [a, open, less] of [[this.calm.gain, 1, 0.83], [this.edge.gain, 0, -4]] as const) { a.cancelScheduledValues(t); a.setTargetAtTime(open, t, 0.002); if (q) a.setTargetAtTime(less, t + (forward ? q : 0), forward ? 0.45 : 0.01) } }
      this.part = i
    }
    // He is on his way out of the quiet picture: no new line begins. If he stays after all, she goes on.
    { const n = this.now, C1 = S.parts[i + 1]?.climb; if (n?.cut.words && C1 && !jump) { const off = dir > 0 && p > C.m.hush[1] + 0.00104; if (off && !n.hushed) { n.hushed = true; this.lastWord(n, t) } else if (n.hushed && p < C.m.hush[1] + 0.001) { n.hushed = false; const g = n.envs[1].gain; g.cancelScheduledValues(t); g.setTargetAtTime(1, t, 0.08) } } }
    if (S.ends) { const n = this.now, g = this.lanes.voice?.gain; if (n && g && n.srcs.voice && p >= S.ends !== this.mute) { this.mute = p >= S.ends; g.cancelScheduledValues(t); if (this.mute && dir > 0) { const end = t + Math.min(0.7, this.line(t)); g.setValueAtTime(g.value, t); g.setTargetAtTime(1, t, 0.02); g.setTargetAtTime(0, end - 0.03, 0.035) } else g.setTargetAtTime(this.mute ? 0 : 1, t, 0.06) } }
    // A held breath before the blow, so that it does not fall into a word.
    const h = S.parts[i].hush, n = this.now
    if (h && n) { const on = p > h && dir >= 0; if (on !== n.hushed && (on || p <= h)) { n.hushed = on; const s = this.second() ?? 0, w = S.words?.find((e) => e > s), at = t + (w ?? s) - s, g = this.lane('all').gain, rate = n.srcs.all?.playbackRate; g.cancelScheduledValues(t); rate?.cancelScheduledValues(t); if (!on) rate?.setTargetAtTime(1, t, 0.01)
      // In the middle of a word: the claw takes the voice out of his mouth. A syllable that only stops sounds like a bad cut.
      if (on && S.words && !(w && w - s < 0.2)) { rate?.setValueAtTime(1, t); rate?.exponentialRampToValueAtTime(0.22, t + 0.24); g.setValueAtTime(1, t + 0.12); g.linearRampToValueAtTime(0, t + 0.25); return x }
      g.setTargetAtTime(on ? 0 : 1, at, on ? 0.012 : 0.1); if (on && S.words) this.e.throw(this.level, at - 0.2, at + 0.03) } } else if (this.lanes.all && !S.parts[i].hush) this.lane('all').gain.setTargetAtTime(1, t, 0.002)
    return x
  }
  /** The room listens all the time and says nothing; when something breaks off it is heard, and only it. */
  private room: { ear: GainNode; mouth: GainNode } | null = null
  private listen() {
    const c = this.e.ctx, n = Math.round(c.sampleRate * 3), b = c.createBuffer(2, n, c.sampleRate), R = rng(61)
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { const s = i / c.sampleRate; l += (R() * 2 - 1 - l) * (0.5 * Math.exp(-s * 1.5) + 0.03); d[i] = l * Math.exp(-s / 0.62) * Math.min(1, s / 0.004) } }
    const ear = c.createGain(), mouth = c.createGain(), v = c.createConvolver(); v.buffer = b; mouth.gain.value = 0; this.level.connect(ear).connect(v).connect(mouth).connect(this.e.songs); return { ear, mouth }
  }
  private ring(t: number, loud: number) {
    const { ear, mouth } = (this.room ??= this.listen())
    mouth.gain.cancelScheduledValues(t); mouth.gain.setValueAtTime(loud, t); mouth.gain.setTargetAtTime(0, t + 2, 0.35)
    ear.gain.cancelScheduledValues(t); ear.gain.setTargetAtTime(0, t + 0.02, 0.008); ear.gain.setValueAtTime(1, t + 3.4)
  }
  /** He goes on in the middle of a line. The word that has begun is sung to its end; the band breaks off, or stays as a bed until somebody else takes over. */
  private part2(n: Playing, t: number, stays: boolean) {
    this.now = null
    const [a, b] = n.cut.loop!, w = n.cut.words!; let at = n.from + t - n.since; if (at > b) at = a + ((at - a) % (b - a))
    const word = w.find(([s, e]) => at > s + 0.03 && at < e), end = t + (word ? Math.min(word[1] - at, 1.6) : 0), over = (g: AudioParam, s: number, f: number) => { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.setValueAtTime(g.value, s); g.linearRampToValueAtTime(0, s + f) }
    over(n.envs[1].gain, word ? Math.max(t, end - 0.075) : t, stays && !word ? 0.18 : 0.085); n.srcs.voice!.stop(end + 0.2)
    if (stays) { this.bed = { g: n.envs[0].gain, s: n.srcs.band! }; return }
    over(n.envs[0].gain, t, 0.03); n.srcs.band!.stop(t + 0.06)
  }
  /** The voice alone ends with the word it is in. */
  private lastWord(n: Playing, t: number) {
    const [a, b] = n.cut.loop!; let at = n.from + t - n.since; if (at > b) at = a + ((at - a) % (b - a))
    const w = n.cut.words!.find(([s, e]) => at > s + 0.03 && at < e), end = w ? t + w[1] - at - 0.075 : t, g = n.envs[1].gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.setValueAtTime(g.value, Math.max(t, end)); g.linearRampToValueAtTime(0, Math.max(t, end) + 0.085)
  }
  private mute = false
  private bed: { g: AudioParam; s: AudioBufferSourceNode } | null = null
  /** The bed goes. */
  private hold(t: number, fade = 0.05) { const b = this.bed; if (!b) return; this.bed = null; b.g.cancelScheduledValues(t); b.g.setValueAtTime(b.g.value, t); b.g.linearRampToValueAtTime(0, t + fade); b.s.stop(t + fade + 0.02) }
  /** The bed goes on until the film runs by itself; from there the way to the hit has a known length, and the climb is entered so far before the word of the hit.
   *  A hurrying hand is faster: then the hit cuts it off. A little late, and the singer's own stutter holds. */
  private lead(p: number, t: number, c: NonNullable<Part['climb']>) {
    if (this.now || p < c.from) return
    const T = this.until(p, c.to, 0), id = this.song.parts[this.part].id; this.hold(t, 0.35); this.start(id, this.place(cuts[this.song.id].parts[id], Math.max(155.66, c.hit - T)), 0.012)
    // It grows out of the quiet and the dark, from wherever it has to begin.
    const way = this.now!.envs[0], dark = this.e.ctx.createBiquadFilter(); dark.type = 'lowpass'; dark.Q.value = 0.5; way.disconnect(); way.connect(dark).connect(this.lane('all')); dark.frequency.setValueAtTime(320, t); dark.frequency.exponentialRampToValueAtTime(1500, t + T * 0.55); dark.frequency.exponentialRampToValueAtTime(20000, t + T)
    const g = way.gain, a = t + 0.004; g.cancelScheduledValues(t); g.setValueAtTime(0.0001, a); g.exponentialRampToValueAtTime(0.13, a + 0.03); g.exponentialRampToValueAtTime(0.42, a + T * 0.6); g.exponentialRampToValueAtTime(1, a + T)
  }
  private settle(p: number) { let i = 0; const P = this.song.parts; while (i + 1 < P.length && p >= P[i + 1].from) i++; return P[i].once ? i - 1 : i }
  private quit(fade: number) { this.stop(fade); this.hold(this.e.ctx.currentTime, fade); this.part = -1; this.leaving = 0; const t = this.e.ctx.currentTime; this.level.gain.cancelScheduledValues(t); this.level.gain.setTargetAtTime(0, t, fade / 3); for (const l of Object.values(this.lanes)) l.gain.setTargetAtTime(1, t + fade + 0.02, 0.001) }
  silence() { this.quit(0.02) }
}

export class Engine {
  readonly gate; readonly songs; readonly cues; private road; private out; private far: BiquadFilterNode[]; private near: GainNode; private hit: GainNode
  /** The film's own song. */
  readonly theme; readonly band: Theme
  /** For the checks: who left when, how long he still sang, and at which second of his song he stopped. */
  readonly exits: [string, number, number, number][] = []
  /** Has any song been heard yet? The first one of a visit comes in slowly. */
  heard = false
  private waves = new Map<string, AudioBuffer>()
  private tracks: Track[]
  private bed
  private settled = true; private still = 0
  /** Film seconds per second, as the hand moves it. */ pace = 0
  private p = -1; private v = 0; private y = 0; private fall = 0
  /** Sounds played towards their moment, because the film runs backwards. */
  private back = new Map<Cue, { src: AudioBufferSourceNode; env: GainNode }>()

  constructor(readonly ctx: BaseAudioContext, readonly fetch: (file: string) => Promise<AudioBuffer>) {
    const bus = () => ctx.createGain()
    this.gate = bus(); this.songs = bus(); this.cues = bus(); this.theme = bus()
    this.gate.gain.value = 0; this.cues.gain.value = 0.9
    this.cues.connect(this.gate)
    this.far = (['lowpass', 'highpass'] as const).map((type) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = type === 'lowpass' ? 22000 : 8; f.Q.value = 0.6; return f }); this.near = ctx.createGain()
    this.songs.connect(this.far[0]).connect(this.far[1]).connect(this.near).connect(this.hit = ctx.createGain()).connect(this.gate); this.theme.connect(this.hit)
    this.out = bus(); this.gate.connect(this.out).connect(ctx.destination)
    { const d = ctx.createDelay(0.5), l = ctx.createBiquadFilter(), g = ctx.createGain(); d.delayTime.value = 0.19; l.type = 'lowpass'; l.frequency.value = 2100; g.gain.value = 0.55; d.connect(l).connect(g).connect(d); l.connect(this.gate); this.road = d }
    this.band = new Theme(ctx, this.theme, fetch, (n, a, b) => this.throw(n, a, b))
    this.tracks = SONGS.map((s) => new Track(this, s))
    const bed = (type: BiquadFilterType) => { const f = ctx.createBiquadFilter(), g = bus(), s = ctx.createBufferSource(); f.type = type; f.Q.value = 0.6; g.gain.value = 0; s.loop = true; s.connect(f).connect(g).connect(this.cues); return { g, f, s } }
    this.bed = { wind: bed('bandpass'), train: bed('lowpass'), joints: bed('lowpass'), rain: bed('lowpass'), crest: bed('lowpass') }; this.bed.crest.f.frequency.value = 2600; this.bed.train.f.frequency.value = 900; this.bed.joints.f.frequency.value = 2400; this.bed.rain.f.frequency.value = 9000
  }
  /** A finished sound arrives from the worker. Until then its moments pass in silence. */
  give(id: Voice | Bed, w: Wave) {
    const pour = (w: Wave) => { const b = this.ctx.createBuffer(2, w[0].length, RATE); w.forEach((c, i) => b.copyToChannel(c as Float32Array<ArrayBuffer>, i)); return b }
    if (id in this.bed) { const s = this.bed[id as Bed].s; if (!s.buffer) { s.buffer = pour(w); s.start() } return }
    this.waves.set(id, pour(w))
    const n = Math.min(w[0].length, Math.round(0.42 * RATE)), f = n * 0.6, e = Math.round(0.002 * RATE)
    this.waves.set(id + '<', pour(w.map((c) => { const q = c.slice(0, n).reverse(); for (let j = 0; j < f; j++) q[j] *= (j / f) ** 2; for (let j = 0; j < e; j++) q[n - 1 - j] *= j / e; return q }) as Wave))
  }

  /** GERİ AL. A hard click, and the whole way back in one run. */
  private runs = false
  rewind() { this.runs = true; this.play('key', 0.9); this.band.rewind() }
  play(v: Voice, gain = 1, rate = 1, pan = 0, back = false, when = 0, into = 0) {
    const wave = this.waves.get(back ? v + '<' : v); if (!wave) return null
    const c = this.ctx, src = c.createBufferSource(), env = c.createGain(), side = c.createStereoPanner()
    src.buffer = wave; src.playbackRate.value = rate; env.gain.value = gain; side.pan.value = pan
    src.connect(env).connect(side).connect(this.cues); src.start(when, into)
    return { src, env }
  }
  private drop(b: { src: AudioBufferSourceNode; env: GainNode }) { const t = this.ctx.currentTime; b.env.gain.setTargetAtTime(0, t, 0.015); b.src.stop(t + 0.1) }

  /** `dt` seconds of real time took the film to `p`. */
  update(p: number, dt: number) {
    const was = this.p < 0 ? p : this.p, d = p - was, jump = this.p < 0 || Math.abs(d) > LEAP, t = this.ctx.currentTime
    this.p = p
    if (dt > 0) this.v += (d / dt - this.v) * (1 - Math.exp(-dt / 0.06))
    if (jump) this.v = 0
    if (dt > 0) this.pace += ((jump ? 0 : Math.max(0, toClock(p) - toClock(was)) / dt) - this.pace) * (1 - Math.exp(-dt / 0.05))
    let open = 0
    if (d > 0 || jump) this.settled = true
    else if (this.v < -0.03) { this.settled = false; this.still = 0 } else if (!this.settled && (this.still += dt) > 0.8) this.settled = true
    // The run back ends where everything began, on the key.
    if (this.runs && (p < STRIKE || d > 0)) { if (p < STRIKE) this.play('key', 0.92, 0.92); this.runs = false }
    const rush = this.runs || Math.abs(this.v) > RUSH, word = this.tracks.find((k) => k.ringing), owes = this.band.update(p, d, Math.abs(this.v), jump, !!word)
    // His own growl, and the bare feet on the wet street.
    if (p > C.v.on - 0.2 && p < C.fall[1]) this.bits('/sound/vorathul-hurt.m4a', 'hurt', 4, 1.2, 0.05)
    if (p > C.s.on - 0.12 && p < C.s.break) this.bits('/sound/steps.m4a', 'step', 6, 0.5, 0.02)
    for (const k of this.tracks) open = Math.max(open, k.update(p, d, jump, owes || (!!word && word !== k), this.settled, rush))

    if (jump || this.runs) { this.back.forEach((b) => this.drop(b)); this.back.clear(); this.spent.clear() }
    else for (const c of CUES) {
      const g = c.gain * (c.over ? 1 : 1 - 0.85 * open)
      if (c.again && d < 0 && p < c.at - c.again) this.spent.delete(c)
      // It has to end on its moment: it begins when so much time is left, or in its middle when he is faster.
      if (c.upto) { if (d < 0 && p < c.from! - 0.0028) this.spent.delete(c); if (d > 0 && p > c.from! && p < c.at && !this.spent.has(c)) { const T = this.until(p, c.at, 1); if (this.pace > 0.05 && T < c.upto) { this.spent.add(c); this.play(c.v as Voice, g, 1, c.pan, false, 0, c.upto - T) } } continue }
      if (d > 0 && was < c.at && p >= c.at && !this.spent.has(c)) { if (c.again) this.spent.add(c); if (c.weight) this.flinch(c.weight); if (c.wince) for (const k of this.tracks) k.wince(c.wince, c.after ?? 0); if (c.v === 'slide') this.band.slide(); else if (c.v === 'undo' || c.v === 'dare') { const at = this.band.say(c.v); /* On the record he swallows the d of "undo". Here the key says it. */ if (at && c.v === 'undo') this.play('tap', 0.42, 0.9, 0, false, at + DO) } else this.play(c.v as Voice, g, c.rate, c.pan, false, c.beat ? this.band.eighth() : c.after ? t + c.after : 0) }
      const b = this.back.get(c)
      if (b && (p < c.at || d > 0 || Math.abs(this.v) < 0.004)) { if (p >= c.at) this.drop(b); this.back.delete(c) }
      // Backwards every sound is the recording run backwards: it swells and ends on its moment.
      else if (!b && d < 0 && p > c.at && !c.again && !SPOKEN.has(c.v)) { const left = (p - c.at) / -this.v; if (left < 0.34 && this.v < -0.02) { const s = this.play(c.v as Voice, g * 0.5, clamp(0.42 / Math.max(left, 0.12), 0.5, 2.5), c.pan, true); if (s) this.back.set(c, s) } }
    }
    if (this.runs) this.pass(p, was)
    this.beds(p, dt, jump, open, t)
  }

  private beds(p: number, dt: number, jump: boolean, open: number, t: number) {
    const { wind, train, joints, rain, crest } = this.bed, still = this.runs || Math.abs(this.v) > RUSH ? 0 : 1
    // Two places have an air of their own: a carriage at night, and the rain in Vesper.
    this.ride(crest, still * smooth(span(p, ...C.s.rise)) * (p < C.s.break - 0.0004 ? 0.5 : 0), t, 0.09)
    { const on = still * smooth(span(p, ...TRAIN.in)) * (1 - smooth(span(p, ...TRAIN.out))); this.ride(train, Math.max(on * 0.36, still * (p > HALL[0] && p < HALL[1] ? 0.09 : 0)), t, 0.2); this.ride(joints, on * 0.24 * (p < TRAIN.joints ? 1 : 0), t, 0.04); this.ride(rain, still * (p > VESPER[0] && p < VESPER[1] ? 0.34 : 0), t, p > VESPER[0] ? 0.06 : 0.12) }
    // Air: the fall gathers speed and light until the horizon is there, and stops with it. Then only his long leaps.
    const leg = legFor(p), y = himAt(p)[1], vy = jump || dt <= 0 ? 0 : (y - this.y) / dt, down = span(p, DIVE[0], DIVE[1])
    this.y = y
    const leap = leg && (leg.how === 'jump' || leg.how === 'stomp') && (leg.apex ?? 0) > 10 && p > BEATS.build && !(p > BACK - 0.004 && p < K.strike) ? clamp((Math.abs(vy) - 14) / 90) : 0, falls = p > DIVE[0] && p < DIVE[1] ? down ** 1.7 * clamp(Math.abs(this.v) / 0.05) : 0
    const falling = this.runs ? clamp(Math.abs(this.v) / 0.62) ** 0.8 * 0.5 : Math.max(falls, leap * 0.4)
    this.fall += (falling - this.fall) * (1 - Math.exp(-dt / (falling > this.fall ? 0.07 : 0.045)))
    wind.g.gain.setTargetAtTime(this.fall ** 1.3 * 0.95 * (1 - open), t, 0.03); wind.f.frequency.setTargetAtTime(320 * 9 ** this.fall, t, 0.05)
  }

  private ride(b: { g: GainNode }, v: number, t: number, tau: number) { if (this.last.get(b.g) === v) return; this.last.set(b.g, v); b.g.gain.cancelScheduledValues(t); b.g.gain.setTargetAtTime(v, t, tau) }
  private last = new Map<GainNode, number>()
  /** Whatever plays flinches under a blow, and is back before anybody misses it. */
  private flinch(w: number) { const g = this.hit.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(1 - 0.8 * w, t, 0.004); g.setTargetAtTime(1, t + 0.06 + 0.16 * w, 0.05 + 0.09 * w) }
  private spent = new Set<Cue>()
  /** Seconds until the film is at `to`. How fast a push travels is known, how fast he pushes is seen; the first moment only the former counts. */
  until(p: number, to: number, since: number) { const far = toClock(RESTS.find((r) => r.b > to)?.b ?? to) - toClock(p), pace = clamp((far / 2.8) * 0.9, 0.9, 1.35); return (toClock(to) - toClock(p)) / (since < 0.35 ? Math.max(pace, this.pace) : Math.max(0.2, this.pace)) }
  /** Sounds that are not computed: a file with a few of them, evenly apart. They are cues like the others. */
  private bits(file: string, name: string, count: number, step: number, lead: number) {
    if (this.asked.has(file)) return
    this.asked.add(file); this.fetch(file).then((b) => { for (let i = 0; i < count; i++) { const n = Math.round((step - 0.02) * b.sampleRate), a = Math.round((lead + step * i) * b.sampleRate), q = this.ctx.createBuffer(1, n, b.sampleRate); q.copyToChannel(b.getChannelData(0).subarray(a, a + n), 0); this.waves.set(name + i, q) } }, () => { this.asked.delete(file) })
  }
  private asked = new Set<string>()
  /** What this node plays between two moments is thrown down the road and comes back darker each time. */
  throw(from: AudioNode, a: number, b: number) {
    const g = this.ctx.createGain(), t = this.ctx.currentTime; g.gain.value = 0; from.connect(g).connect(this.road)
    a = Math.max(a, t + 0.002); g.gain.setTargetAtTime(0.85, a, 0.02); g.gain.setTargetAtTime(0, Math.max(b, a + 0.02), 0.012); setTimeout(() => from.disconnect(g), Math.max(0, b - t) * 1000 + 1500)
  }
  /** On the run back the worlds go by for a second or so each: what everybody will know again. */
  private pass(p: number, was: number) {
    const over = (q: number) => was > q && p <= q
    if (over(C.s.text[1])) this.tracks.find((k) => k.song.id === 'sabah')!.glimpse(174.28, 2.05)
    if (over(T.fold[0])) this.band.pass('book'); if (over(T.open[0])) this.band.pass('over'); /* A second and a half before the key: "One key down" ends on it. */ if (over(T.lay[1])) this.band.pass('tower')
  }
  /** Seconds until whoever sings now has finished his line, 0 if nobody does. */
  phrase() { return Math.max(this.band.phraseLeft, ...this.tracks.map((k) => k.phrase)) }
  second(id: string) { return this.tracks.find((k) => k.song.id === id)?.second() ?? null }
  /** While he is warned the song is a small thing far away, so that the blows are heard and the scream has somewhere to come from. */
  hush(on: boolean) {
    if (on === this.hushed) return
    this.hushed = on; const t = this.ctx.currentTime, k = on ? 0.09 : 0.0015
    for (const [a, v] of [[this.far[0].frequency, on ? 720 : 22000], [this.far[1].frequency, on ? 260 : 8], [this.near.gain, on ? 0.5 : 1]] as const) { a.cancelScheduledValues(t); a.setTargetAtTime(v, t, k) }
  }
  private hushed = false
  /** 3, 2, 1: the hollow block of the giant key, each time bigger and closer, and never as loud as what it warns of. 0: a catch, and it is loaded. */
  blow(n: number) { if (n) { this.play('giant', [0, 0.5, 0.38, 0.28][n], [1, 0.8, 1, 1.24][n]); this.play('slap', [0, 0.2, 0.16, 0.13][n], [1, 0.8, 0.95, 1.1][n]) } else { this.play('latch', 0.5, 0.7); this.play('pin', 0.22, 0.8) } }
  yield(on: boolean) { this.out.gain.setTargetAtTime(on ? 0 : 1, this.ctx.currentTime, on ? 0.09 : 0.45) }
  /** The mute. Too short to hear as a fade, long enough not to click. */
  shut() { const g = this.gate.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.006) }
  open(fade: number) { const g = this.gate.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(1, t + fade) }
  /** For the checks. */
  state() { return { theme: this.band.state(), gate: this.gate.gain.value, songs: this.tracks.map((k) => [k.song.id, k.held, +stageOf(k.song, this.p).toFixed(2)]) } }
}
