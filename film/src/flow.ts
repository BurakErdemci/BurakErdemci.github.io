import { END } from './districts'
import { byText, restAt, strokes, timed, wayTo, type Stroke } from './holds'
import { toClock } from './reel'
import { RESTS } from './rests'
import { clamp } from './core/rand'

/**
 * The film plays by itself, for whoever has asked for it: a move, a held picture, a move. No DOM in here; what it moves
 * is the same reel a hand moves, so there is one driver at any time. The first movement of his hand calls `stop`, and
 * only a press starts it again.
 */
export interface Stage {
  p(): number
  /** Reduced motion: the pictures it cuts between. */ stills(): number[] | null
  go(p: number, seconds: number): void
  /** Come to rest here, softly. */ brake(): void
  walking(): boolean
  /** The way in, from the opening. */ begin(): void
  /** From the desk back to the opening. */ home(): void
  /** Something else has his attention; the film waits as long as it does. */ waits(): string | null
  /** The warning counts. */ counting(): boolean
  /** Seconds until what is being sung is over; 0 when nothing is. */ phrase(): number
  /** Letters that can be read in the picture right now. */ letters(): number
  changed(): void
}
/** Longest a picture stays for the end of a line, and what is left of a hold after an interruption, seconds. */
const LINE = 2.6, AGAIN = 0.9
/** Film seconds before its place from which a picture is there for the eye; the last bit of the landing already belongs to the hold. */
const NEAR = 0.04
type Phase = 'move' | 'hold' | 'fight' | 'home'
export class Flow {
  on = false
  /** He has let it flow before: from now on the key says how to go on. */ used = false
  why: string | null = null
  private phase: Phase = 'move'; private left = 0; private to = 0; private rest = 0; private heard = false; private look = 0; private fight: Stroke[] = []; private was = 0
  constructor(private s: Stage) {}

  play() {
    if (this.on) return
    const p = this.s.p()
    this.on = this.used = true; this.why = null; this.was = p
    if (p >= END - 1e-6) { this.phase = 'home'; this.s.home() }
    else if (p <= RESTS[0].b) this.enter()
    // He has just read the picture he is standing in.
    else if (this.s.stills() || restAt(p) >= 0) { this.stand(p); this.left = Math.min(this.left, 0.35); this.look = 0; this.heard = true }
    else this.next(p)
    this.s.changed()
  }
  /** His hand is on the film: from here it is his. */
  stop() { if (!this.on) return; this.on = false; this.why = null; this.s.changed() }
  pause() { if (!this.on) return; if (this.s.walking()) this.s.brake(); this.stop() }

  private enter() { this.s.begin(); this.phase = 'move'; this.to = RESTS[1].b }
  /** Stand in the picture at `p` for as long as it deserves. */
  private stand(p: number) {
    const i = this.s.stills() ? RESTS.findIndex((r) => p >= r.a - 0.004 && p <= r.b + 0.004) : restAt(p)
    this.phase = 'hold'; this.rest = i; this.heard = false
    const own = i >= 0 ? timed(i) : undefined
    this.left = own ? own.hold : this.words()
    // Lines may still be on their way in: ask once more when they have arrived.
    this.look = own ? 0 : 0.5
    this.drift()
  }
  private words() { return byText(this.s.letters(), !!RESTS[this.rest]?.text) }
  /** A held picture is a slow shot, not a photograph: it drifts through its rest while it stands. */
  private drift() { const r = RESTS[this.rest]; if (!this.s.stills() && r && r.b > this.s.p() + 1e-5) this.s.go(r.b, Math.max(0.4, this.left * 0.85)) }
  private next(p: number) {
    const all = this.s.stills()
    if (all) { const q = all.find((v) => v > p + 1e-6); if (q === undefined) { this.finish(); return } this.s.go(q, 0); this.stand(q); return }
    // Whatever is left of a drift is no way of its own.
    const here = restAt(p); if (here >= 0) p = RESTS[here].b
    this.fight = strokes(p)
    if (this.fight.length) { this.phase = 'fight'; this.left = 0; return }
    const i = RESTS.findIndex((r) => r.a > p + 1e-4)
    if (i < 0) { this.finish(); return }
    this.phase = 'move'
    const to = i === RESTS.length - 1 ? RESTS[i].b : RESTS[i].a, way = timed(i)?.way
    this.to = to; this.s.go(to, way && restAt(p) === i - 1 ? way : wayTo(p, to))
  }
  /** The visitor has done himself what the film was about to do: it goes on from where that has put it. */
  onward(to: number, seconds: number) { this.why = null; this.phase = 'move'; this.to = to; this.s.go(to, seconds) }
  private finish() { this.stop() }

  /** Once per frame, before the reel moves. */
  step(dt: number) {
    if (!this.on) return
    const s = this.s, p = s.p(), why = s.waits()
    if (why) { if (!this.why) { this.why = why; this.was = p; if (s.walking()) s.brake() } return }
    if (this.why) {
      this.why = null
      // A trip with the menu has put him somewhere else: that is a new picture, with its full time.
      if (Math.abs(p - this.was) > 0.02) { if (p >= END - 1e-6) this.finish(); else if (p <= RESTS[0].b) this.enter(); else this.stand(p); return }
      if (this.phase === 'hold') { this.left = Math.max(this.left, AGAIN); this.drift() } else if (this.phase !== 'home') { const i = restAt(p); if (i >= 0 && strokes(p).length === 0) { this.stand(p); this.left = Math.min(this.left, AGAIN) } else this.next(p) }
      return
    }
    if (this.phase === 'home') { if (!s.walking() && p <= RESTS[0].b) { this.phase = 'hold'; this.rest = 0; this.left = 1.2; this.look = 0; this.heard = true } return }
    if (this.phase === 'move') {
      if (s.walking() && (this.to >= END - 1e-6 || Math.abs(toClock(this.to) - toClock(p)) > NEAR)) return
      if (p >= END - 1e-6) { this.finish(); return }
      if (s.stills() || restAt(p) >= 0) this.stand(p); else if (s.walking()) this.stand(this.to); else this.next(p)
      return
    }
    if (this.phase === 'fight') {
      if ((this.left -= dt) > 0) return
      const k = this.fight.shift()
      if (!k) { this.next(p); return }
      const long = (toClock(k.p) - toClock(p)) / k.speed
      s.go(k.p, long); this.left = long + 0.3 + k.wait
      return
    }
    if (this.look && (this.look -= dt) <= 0) { this.look = 0; const more = this.words() - 0.5 - this.left; if (more > 0.2) { this.left += more; this.drift() } }
    this.left -= dt
    if (s.counting() || this.left > 0) return
    // Nobody is cut off in the middle of a line, unless the line is longer than anybody's patience.
    if (!this.heard) { this.heard = true; const line = s.phrase(); if (line > 0.05 && line <= LINE) { this.left = line; return } }
    if (p <= RESTS[0].b) this.enter(); else this.next(p)
  }
  /** For the tools. */
  state() { return { on: this.on, used: this.used, waits: this.why, phase: this.on ? this.phase : null, rest: this.rest, left: +clamp(this.left, 0, 99).toFixed(2) } }
}
