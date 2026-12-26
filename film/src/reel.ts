import { clamp } from './core/rand'
import { END } from './districts'
import { farAt, speedAt } from './pace'
import { HANDS, RESTS, RUNS, type Rest } from './rests'

/**
 * How a hand moves the film. No DOM in here: input comes in as pixels and milliseconds, p comes out.
 *
 * The state is a place in film seconds: one unit is one second at the pace the film was cut for (pace.ts), so one
 * speed feels the same in a slow leap and in a fast fall. Each gesture gets one stop, the next rest in its direction.
 * The hand can hurry the film to that stop or scrub it there; once he lets go the film finishes the way by itself.
 */

/** Pace of the glide on a short way, on a long one and after repeated swipes, and the fastest a hand can push, in film seconds per second. */
const CRUISE = [0.9, 1.35], HURRY = 1.9, PUSH = 2.5
/** Seconds: how closely the film follows the hand, how it gathers speed, how it comes to rest. */
const FOLLOW = 0.1, GATHER = 0.045, LAND = 0.19
/** Input that may still be waiting when the hand stops, in seconds of the fastest push. The rest is dropped, never saved. */
const KEEP = 0.12
/** Finger pixels for one unit of `far` over the whole old page. */
const REACH = 5500
/** px/ms from which a movement is a throw and not a scrub, and how long a scrub has to pause before the film goes on, ms. */
const THROW = 0.6, PAUSE = 450
/** ms without events that end a gesture. */
const GAP = 160

const N = Math.round(END / 0.00025), clock = new Float64Array(N + 1)
{
  const raw = (q: number) => { const r = RESTS.find((r) => q >= r.a && q <= r.b && r.b > r.a), v = speedAt(q); return r ? Math.max(v, (r.b - r.a) / (r.drift ?? 0.3)) : v }
  // Averaged over the neighbourhood: a joint between two stretches is a change of pace, not a bump.
  const slow = (q: number) => { let m = 0; for (let i = -3; i <= 3; i++) m += 1 / raw(clamp(q + i * 0.0014, 0, END)); return m / 7 }
  let a = slow(0)
  for (let i = 1; i <= N; i++) { const b = slow((i / N) * END); clock[i] = clock[i - 1] + ((a + b) / 2) * (END / N); a = b }
}
export const toClock = (p: number) => { const x = clamp(p, 0, END) / END * N, i = Math.min(N - 1, Math.floor(x)); return clock[i] + (clock[i + 1] - clock[i]) * (x - i) }
export const fromClock = (c: number) => {
  let lo = 0, hi = N
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (clock[m] <= c) lo = m; else hi = m }
  return clamp((lo + (c - clock[lo]) / (clock[hi] - clock[lo])) / N * END, 0, END)
}
const TOTAL = clock[N]
const STOPS = RESTS.map((r: Rest) => ({ a: toClock(r.a), b: toClock(r.b), text: !!r.text, one: !!r.one }))
const BACK = [...STOPS].reverse()
/** The last bit at either end goes by itself: nobody should have to push for a remainder he cannot see. */
const BYHAND = HANDS.map(([a, b]) => [toClock(a) + 0.25, toClock(b) - 0.25])
const BYITSELF = RUNS.map(([a, b]) => [toClock(a), toClock(b)])
/** Finger pixels for one film second here. */
const gainAt = (c: number) => { const p = fromClock(c), h = 0.004, a = Math.max(0, p - h), b = Math.min(END, p + h); return clamp((REACH * farAt(p) * (b - a)) / (toClock(b) - toClock(a)), 260, 640) }

export class Reel {
  p = 0
  /** Place and signed speed on the film clock. */
  private c = 0; private v = 0
  private now = 0
  /** The gesture: direction, pixels not yet turned into film, where it ends, whether it was thrown. */
  private dir = 0; private lead = 0; private stop = 0; private thrown = false; private began = 0
  /** It has reached its stop. What still comes from it (a trackpad keeps sending for a second) goes nowhere. */
  private spent = true
  /** Speed of the input in px/ms, quick and slow average. A tail only ever falls; only a hand makes it rise. */
  private quick = 0; private slow = 0; private falling = false
  /** Lowest speed since it began to fall. */ private floor = Infinity
  private cruise = CRUISE[0]
  private last = -1e9; private from = 0; private travel = 0; private pushing = 0
  /** Fastest this gesture has been. */ private top = 0
  private held = false; private landed = false
  private arrived = -1e9; private g = 0
  /** A walk to a given place (keys, start button, scrollbar) at its own speed. */
  private walk: { to: number; speed: number; direct: boolean } | null = null

  /** On its way to a given place, and nobody has touched it since. */
  get walking() { return !!this.walk }
  get moving() { return this.v !== 0 || !!this.walk }
  /** The place is being set from outside (scrollbar): the film must not write it back meanwhile. */
  get led() { return !!this.walk?.direct }
  /** On a way that passes by: the scrollbar in his hand, or End. */
  get through() { return !!this.walk && (this.walk.direct || this.walk.to >= TOTAL - 1e-6) }
  /** Something of his wants to go past `p`: a new push, or a key. A swipe that ends there does not count, nor does its tail. */
  heading(p: number) { const w = toClock(p) + 0.002; return this.dir > 0 && (this.walk ? this.walk.to > w : !this.spent && this.stop > w) }
  /** Whatever is on its way beyond `p` ends there. */
  trim(p: number) { const w = toClock(p); if (this.walk && !this.walk.direct) this.walk.to = Math.min(this.walk.to, w); else if (this.dir > 0) this.stop = Math.min(this.stop, w) }
  /** One picture further, however often he asked while it was waiting. */
  resume() { this.halt(); this.walk = null; this.step(1); this.tail = true }
  /** He rides on a push he made before; what a trackpad still sends of it must not take the film out of its own hands. */
  private tail = false
  set(p: number) { this.halt(); this.p = p; this.c = toClock(p); this.dir = 0; this.walk = null }
  private halt() { this.v = 0; this.lead = 0; this.g = 0; this.spent = true; this.thrown = false; this.pushing = 0 }

  /** With `cut` there is no travel: each gesture asks once where to be and the film is there (reduced motion). */
  constructor(private cut: ((d: number) => number) | null = null) {}

  /** The rest after `c` in direction `d`, not the one he is in, seen from the side he comes from. */
  private next(c: number, d: number) {
    const e = 0.004
    // A page counts as reached only when he is on it: a push in the last instant before it still ends there.
    const s = d > 0 ? STOPS.find((s) => s.a > c + (s.text ? 1e-6 : e)) : BACK.find((s) => s.b < c - e)
    return s ? { at: d > 0 && !s.one ? s.b : s.a, ...s } : { at: d > 0 ? TOTAL : 0, a: 0, b: 0, text: false }
  }
  /** From a picture in which nothing drifts he leaves by the door he pushes. */
  private leave(d: number) { const s = STOPS.find((s) => s.one && this.c >= s.a - 1e-6 && this.c <= s.b); if (s) this.c = d > 0 ? s.b : s.a }
  private begin(d: number, t: number) {
    // Momentum dies on a page: a swipe that was already on its way when the page arrived does not turn it.
    if (d === this.dir && t - this.arrived < 280 && this.onText()) return
    this.leave(d)
    // A push into a running glide adds to it; only a turn or a rest starts from nothing.
    if (d !== this.dir) { this.v = 0; this.lead = 0; this.g = 0 }
    const running = d === this.dir && !this.spent && !this.walk
    if (!running) this.thrown = false
    this.began = t; this.top = 0
    this.dir = d; this.from = this.c; this.travel = 0; this.pushing = 0; this.spent = false; this.walk = null
    let s = this.next(this.c, d)
    // Started just before a picture: he means the one after it. A page is never skipped like that.
    if (!s.text && Math.abs(s.at - this.c) < 0.65 && !STOPS.some((q) => this.c >= q.a - 0.01 && this.c <= q.b + 0.01)) s = this.next(s.at, d)
    // A long way is taken a little faster, so no glide becomes a wait. Who swipes again on the way is in a hurry.
    const pace = clamp((Math.abs(s.at - this.c) / 2.8) * CRUISE[0], CRUISE[0], CRUISE[1])
    this.cruise = running ? Math.min(HURRY, Math.max(this.cruise, pace) * 1.35) : pace
    this.stop = s.at
  }
  private onText() { return STOPS.some((s) => s.text && this.c >= s.a - 0.01 && this.c <= s.b + 0.01) }

  /** Input: signed pixels at time `t` in ms. `touch` events come from a finger that is on the glass. */
  push(d: number, t: number, touch = false) {
    if (!d) return
    const gap = t - this.last, s = Math.abs(d) / clamp(gap, 8, 40), sign = Math.sign(d)
    this.last = t
    if (this.tail && gap <= GAP && sign === this.dir) return
    this.tail = false
    let fresh = sign !== this.dir || !!this.walk || this.landed
    this.landed = false
    // However small: a gentle swipe starts with 1 px events, and a tremble alone moves nothing anyone can see.
    if (gap > GAP) { this.quick = this.slow = Math.abs(d) / 16; this.falling = false; this.floor = Infinity; fresh ||= !touch }
    else {
      // Fingers that land cut the tail off: a pause, then far less than it would have carried in that time. A stalled
      // machine also makes a pause, but then the pixels arrive in one lump and the speed is unchanged.
      const landed = gap > 45 && this.quick > 0.3 && Math.abs(d) / gap < this.quick * 0.35
      fresh ||= !touch && (landed || s > this.floor * 1.7 + 0.25)
      this.quick += (s - this.quick) * (s < this.quick ? 0.6 : 0.4); this.slow += (s - this.slow) * (1 - Math.exp(-clamp(gap, 8, 40) / 140))
      this.falling = this.quick < this.slow * 0.88
      if (this.falling || this.floor < Infinity) this.floor = Math.min(this.floor, this.quick)
    }
    if (fresh) { this.slow = this.quick = s; this.falling = false; this.floor = Infinity; this.begin(sign, t) }
    if (this.spent) {
      // A hand that keeps pushing is not trapped: after a moment of steady push the rest opens.
      if (this.falling || s < 0.12) this.pushing = 0
      else if ((this.pushing += Math.min(gap, 60)) > (this.onText() ? 600 : 340)) this.begin(sign, 1e12)
      if (this.spent) return
    }
    this.lead += d; this.travel += Math.abs(d); this.top = Math.max(this.top, this.quick)
    if (this.cut) { if (this.travel > 24) { this.p = this.cut(sign); this.c = toClock(this.p); this.spent = true; this.lead = 0; this.arrived = t } return }
    if (!touch && this.travel > 40 && this.quick > THROW) this.thrown = true
    // He has laid his fingers on a running glide and moves them slowly: from here on he scrubs.
    else if (this.thrown && !this.falling && this.quick < THROW * 0.7 && t - this.began > 200 && this.top < THROW) this.thrown = false
  }
  /** A finger lands on or leaves the glass; `speed` is how fast it left, px/ms. */
  hold(on: boolean, speed = 0) { this.held = on; if (on) this.landed = true; else if (!this.spent && speed * this.dir > 0.25) this.thrown = true }
  /** To the next rest, for keys. Pressed again on the way, it goes one further. */
  step(d: number) {
    this.leave(d)
    const on = this.walk && !this.walk.direct && Math.sign(this.walk.to - this.c) === d ? this.walk.to : this.c
    this.go(this.next(on, d).at)
  }
  /** Walk to a place on the clock in about `seconds`, or at the pace of a key press. */
  go(to: number, seconds?: number) {
    const d = Math.abs(to - this.c), s = Math.sign(to - this.c)
    if (s !== Math.sign(this.v)) { this.v = 0; this.g = 0 }
    this.lead = 0; this.spent = true; this.dir = s
    this.walk = { to, speed: seconds ? d / seconds : Math.max(1.15, d / 1.9), direct: false }
  }
  /** Come to rest from whatever speed it has, without a jolt. */
  brake() { const v = this.v; if (v) this.go(clamp(this.c + v * LAND, 0, TOTAL), LAND); else this.halt(), (this.walk = null) }
  /** A hand takes over a walk it did not start: the walk is forgotten, its speed is not, and nothing has just arrived. */
  release() { this.walk = null; this.arrived = -1e9 }
  /** Follow a place given from outside, closely. */
  follow(p: number) { if (!this.walk?.direct) this.halt(); this.dir = 0; this.walk = { to: toClock(p), speed: 0, direct: true } }

  /** Advance by `dt` seconds. The film cannot pass `gate` (a district still loading); it goes on when the gate opens. */
  advance(dt: number, t: number, gate = END) {
    const wall = this.p <= gate ? toClock(gate) : TOTAL, was = this.c
    this.now = t - dt * 1000
    // Fixed small steps: the same hand gives the same film at 30 and at 120 frames per second.
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n
    for (let i = 0; i < n; i++) { this.now += h * 1000; this.tick(h, wall) }
    if (this.c !== was) this.p = Math.min(fromClock(this.c), wall < TOTAL ? gate : END)
  }
  private tick(h: number, wall: number) {
    const w = this.walk
    if (w?.direct) {
      const to = Math.min(w.to, wall)
      this.c += (to - this.c) * (1 - Math.exp(-h / 0.075))
      if (Math.abs(to - this.c) < 0.002) { this.c = to; if (to === w.to) this.walk = null }
      return
    }
    if (!w && this.spent) { this.v = 0; return }
    const stop = w ? w.to : this.stop, d = w ? Math.sign(stop - this.c) || this.dir : this.dir
    const end = d > 0 ? Math.min(stop, wall) : stop, left = (end - this.c) * d
    if (left < 0.0015) {
      this.c = end; this.v = 0; this.lead = 0
      if (end === stop) { this.walk = null; this.halt(); this.arrived = this.now }
      return
    }
    const gain = gainAt(this.c), idle = this.now - this.last
    let glide = 0
    if (w) glide = w.speed
    else if (d > 0 && BYITSELF.some(([a, b]) => this.c >= a && this.c < b)) glide = this.cruise
    else if (!this.held && !BYHAND.some(([a, b]) => this.c >= a && this.c < b) && (this.thrown || (idle > PAUSE && Math.abs(this.c - this.from) > 0.12 && !STOPS.some((s) => this.c >= s.a && this.c <= s.b)))) glide = this.cruise
    this.g = glide ? this.g + (1 - this.g) * (1 - Math.exp(-h / 0.16)) : 0
    const most = PUSH * KEEP * gain
    this.lead = clamp(this.lead, -most, most)
    const hand = PUSH * Math.tanh(Math.abs(this.lead) / gain / FOLLOW / PUSH)
    let want = Math.max(hand, glide * this.g)
    want = Math.min(want, left / LAND + 0.02)
    const s = Math.abs(this.v) + (want - Math.abs(this.v)) * (1 - Math.exp(-h / GATHER))
    const go = Math.min(s, left / LAND + 0.02, left / h)
    this.v = go < 0.0005 && !glide ? 0 : go * d
    this.c += this.v * h
    this.lead = d > 0 ? Math.max(0, this.lead - this.v * h * gain) : Math.min(0, this.lead - this.v * h * gain)
    for (const q of STOPS) if (q.text && this.c >= q.a && this.c <= q.b && (this.c - this.v * h < q.a || this.c - this.v * h > q.b)) this.arrived = this.now
  }
}
