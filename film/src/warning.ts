import { words } from './words'
import './warning.css'
import { C } from './districts/clips/score'
import { clamp, rng } from './core/rand'
import { RESTS } from './rests'
import { LEAVE } from './sound/score'

/**
 * The song is about to scream, and the visitor is told so by the picture itself, in time to do something about it.
 * Only for somebody who hears the film. Rules first (no DOM), then the layer, which is a pure function of phase and seconds.
 */
const SWEET = RESTS.find((r) => r.a < C.w.crack[0] && r.b >= C.w.crack[0] - 0.003)!
/** The sweet picture he rests in, and its edge: the film waits here until the count is over. */
export const FROM = SWEET.a, EDGE = SWEET.b
export const COUNT = 3
/** Seconds a reminder stays, how long the pieces fly, and how long the sound may be gone (a tab coming back) before it counts as gone. */
const BRIEF = 1.25, FLY = 0.24, STAY = 4, LOST = 0.6
export type Phase = 'off' | 'count' | 'loaded' | 'brief' | 'burst' | 'after'
export interface Face { phase: Phase; t: number; /** he has pushed during the count: it is remembered */ kept: boolean }
interface Hands {
  /** a push that wants to go past the edge is waiting */ heading(): boolean
  /** forget pushes made before he could read anything */ trim(): void
  /** let him go on to the next picture */ go(): void
  /** each blow of the count; 0 is "loaded" */ blow(n: number): void
}
export class Countdown {
  face: Face = { phase: 'off', t: 0, kept: false }
  /** The count has been heard to its end. From then on a reminder is enough. */
  done = false
  private was = 0; private gone = 0
  constructor(private hands: Hands) {}
  private to(phase: Phase) { this.face = { phase, t: 0, kept: false } }
  /** Where the film has to wait, if it has to. `through`: he is travelling past, not visiting. */
  gate(p: number, loud: boolean, through: boolean) { return !through && p <= EDGE && (this.face.phase === 'count' || (loud && !this.done)) ? EDGE : null }
  /** The song steps back while he is being warned. */
  get hush() { return this.face.phase === 'count' || this.face.phase === 'loaded' }
  step(dt: number, p: number, want: boolean, loud: boolean, aside = false, through = false) {
    const f = this.face, was = this.was; this.was = p
    if (f.phase === 'burst') { f.t += dt; if (f.t > FLY) this.to(loud && p > EDGE ? 'after' : 'off'); return }
    if (!loud) {
      this.gone += dt
      if (f.phase === 'off' || (want && this.gone < LOST)) return
      // Muted: nothing will explode, so there is nothing to wait for. What he has pushed goes on.
      const on = f.phase === 'count' && this.hands.heading(); this.to('off'); if (on) this.hands.go(); return
    }
    this.gone = 0
    if (aside) return
    if (f.phase === 'off') {
      if (p < FROM || p > EDGE || p < was || through) return
      if (!this.done) { this.to('count'); this.hands.trim(); this.hands.blow(COUNT) }
      else if (was < FROM) { this.to('brief'); this.hands.blow(1) }
      return
    }
    // Whoever finds it too much finds the key where it was.
    if (f.phase === 'after') { f.t += dt; if (f.t > STAY || p <= EDGE) this.to('off'); return }
    // Back is always free, and past the edge there is nothing left to say.
    if (p < FROM) { this.to('off'); return }
    if (p > EDGE + 1e-6 && f.phase !== 'brief') { this.to('burst'); return }
    const n = Math.floor(f.t); f.t += dt
    if (f.phase === 'brief') { if (f.t > BRIEF || p > LEAVE) this.to('burst'); return }
    if (f.phase !== 'count') return
    f.kept = this.hands.heading()
    if (f.t >= COUNT) { const on = f.kept; this.done = true; this.to('loaded'); this.hands.blow(0); if (on) this.hands.go() }
    else if (Math.floor(f.t) > n) this.hands.blow(COUNT - Math.floor(f.t))
  }
}

/** In with a slam: past its place, and back. */
const slam = (t: number, long = 0.15) => { const u = clamp(t / long) - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u }
const MUTE = words.muteHelp
const SAID = words.warning + ' ' + MUTE, CARRIED = words.countdown + ' ' + MUTE
export class WarningLayer {
  private root = document.createElement('div'); private voice = document.createElement('p')
  private black; private red; private num; private figure; private key; private cracks; private words: HTMLElement; private was = ''; private size = ''
  private film = document.querySelector<HTMLElement>('#film')!
  constructor(mute: () => void, private calm: boolean) {
    this.root.id = 'blast'; this.root.hidden = true
    this.root.innerHTML = `<svg class="cracks" aria-hidden="true"></svg>
<div class="tape black" aria-hidden="true"><b><span>${words.loud.replace(' ', '</span> <span>')}</span></b></div><div class="tape red" aria-hidden="true"><b></b></div>
<div class="num" aria-hidden="true"><svg viewBox="-100 -100 200 200"><polygon class="under" points="-86,-52 -22,-92 34,-74 92,-60 74,8 96,58 22,80 -34,98 -62,60 -98,34 -78,-12"/><polygon class="plate" points="-76,-56 -14,-80 44,-70 80,-48 68,6 84,50 18,68 -30,86 -58,52 -86,30 -68,-14"/><path class="down" d="M-44 -50 0 -16 44 -50V-20L0 14-44-20ZM-44 2 0 36 44 2V32L0 66-44 32Z"/></svg><b></b></div>
<button type="button">${words.mute}<kbd>M</kbd></button>`
    // A live region has to be there before it has something to say.
    this.voice.className = 'sr'; this.voice.setAttribute('role', 'status'); this.voice.id = 'blast-say'
    document.querySelector('#film')!.after(this.root); document.body.append(this.voice)
    const q = <T extends Element>(s: string) => this.root.querySelector<T>(s)!
    this.cracks = q<SVGSVGElement>('.cracks'); this.black = q<HTMLElement>('.black'); this.red = q<HTMLElement>('.red'); this.words = q<HTMLElement>('.red b'); this.num = q<HTMLElement>('.num'); this.figure = q<HTMLElement>('.num b'); this.key = q<HTMLButtonElement>('button')
    this.key.addEventListener('click', mute)
  }
  /** Cracks from the number out through the sweet picture, one ring further with every blow. */
  private crack() {
    const W = innerWidth, H = innerHeight; if (this.size === W + 'x' + H) return
    this.size = W + 'x' + H
    const x = this.num.offsetLeft + this.num.offsetWidth / 2, y = this.num.offsetTop + this.num.offsetHeight / 2, R = rng(23), far = Math.hypot(W, H)
    const one = (a: number, len: number, wide: number) => {
      const l: string[] = [], r: string[] = [], n = 9; let d = a, px = x, py = y
      for (let i = 0; i <= n; i++) { const w = wide * (1 - i / n) * R.r(0.55, 1.25); l.push(`${(px - Math.sin(d) * w).toFixed(1)} ${(py + Math.cos(d) * w).toFixed(1)}`); r.unshift(`${(px + Math.sin(d) * w).toFixed(1)} ${(py - Math.cos(d) * w).toFixed(1)}`); d = a + R.r(-0.62, 0.62); px += Math.cos(d) * (len / n); py += Math.sin(d) * (len / n) }
      return `<path d="M${l.join('L')}L${r.join('L')}Z"/>`
    }
    this.cracks.setAttribute('viewBox', `0 0 ${W} ${H}`)
    this.cracks.innerHTML = [0.24, 0.5, 0.95].map((k, i) => `<g>${Array.from({ length: 5 + i }, (_, j) => one((j + R.r(0.1, 0.9)) / (5 + i) * Math.PI * 2, far * k * R.r(0.75, 1.1), far * (0.006 + 0.0035 * i))).join('')}</g>`).join('')
  }
  /** `carried`: the film plays by itself, and goes on by itself when the count is over. */
  draw({ phase, t, kept }: Face, shown = true, carried = false) {
    const on = phase !== 'off' && shown
    if (this.root.hidden === on) this.root.hidden = !on
    if (!on) { if (this.was) { this.was = ''; this.film.style.transform = '' } if (phase === 'off') this.voice.textContent = ''; return }
    const left = phase === 'count' ? COUNT - Math.floor(t) : 0, state = phase === 'burst' ? this.was.replace(/ .*/, '') + ' burst' : phase, calm = this.calm
    if (state !== this.was) { this.was = state; this.root.className = state; if (phase === 'count' && !this.voice.textContent) this.voice.textContent = carried ? CARRIED : SAID }
    this.crack()
    const say = carried ? words.brace : phase === 'loaded' ? words.scroll : kept ? words.coming : words.brace
    if (phase !== 'burst') { if (this.words.textContent !== say) this.words.textContent = say; const n = left ? String(left) : ''; if (this.figure.textContent !== n) { this.figure.textContent = n; this.num.dataset.n = n } }
    // Each piece flies in once; each number has a slam of its own.
    const beat = phase === 'count' ? t % 1 : phase === 'loaded' ? t : 9, first = phase === 'count' || phase === 'brief' ? t : 9, out = phase === 'burst' && !calm ? clamp(t / FLY) ** 1.6 : 0
    const a = calm ? 1 : slam(first), b = calm ? 1 : slam(first - 0.16), c = calm ? 1 : slam(beat, 0.12), hit = calm ? 0 : Math.exp(-beat * 13) * (phase === 'count' ? 0.7 + 0.35 * (COUNT - left) : 0.5)
    const jolt = hit * Math.sin(beat * 74)
    this.black.style.transform = `translate(${(a - 1) * 118 - out * 130}%,-50%) rotate(${-6 - out * 9}deg)`
    this.red.style.transform = `translate(${(1 - b) * 118 + out * 130}%,-50%) rotate(${2.4 + out * 9}deg)`
    const bob = phase === 'loaded' && !calm ? 5 * Math.sin(t * 5.2) : 0
    this.num.style.transform = `translateY(${bob}%) rotate(${[0, 7, -8, 5][left] + jolt * 3}deg) scale(${(phase === 'brief' || phase === 'after' ? 0 : 1) * (2.3 - 1.3 * c) * (1 + out * 2.2)})`
    this.num.style.opacity = String((calm ? 1 : clamp(beat / 0.05)) * (1 - out))
    this.key.style.transform = `translateY(${(1 - b) * 180}%)`
    Array.from(this.cracks.children as HTMLCollectionOf<SVGGElement>).forEach((g, i) => { const own = phase === 'count' ? t - i : 9; g.style.opacity = phase === 'brief' || own < 0 ? '0' : String(1 - out); g.style.transform = `scale(${calm ? 1 : 0.6 + 0.4 * clamp(own / 0.09)})` })
    { const o = `${this.num.offsetLeft + this.num.offsetWidth / 2}px ${this.num.offsetTop + this.num.offsetHeight / 2}px`; if (this.cracks.style.transformOrigin !== o) for (const g of Array.from(this.cracks.children as HTMLCollectionOf<SVGGElement>)) g.style.transformOrigin = o }
    // The blow goes through the picture itself, not only through what lies on top of it.
    this.film.style.transform = hit > 0.01 ? `translate(${(jolt * 9).toFixed(1)}px,${(-jolt * 6).toFixed(1)}px) scale(${(1 + 0.022 * hit).toFixed(4)})` : ''
  }
}
