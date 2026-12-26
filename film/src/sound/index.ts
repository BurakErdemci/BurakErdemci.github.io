import { words } from '../words'
import { Art } from '../art'
import { Engine } from './engine'
import { PICKS, spot } from './keys'
import { WARN } from './score'
import { RATE, VOICES, type Bed, type Voice, type Wave } from './voices'
import type { Made } from './worker'

/**
 * The visitor's side of the sound: the two keys, the one button that is always there, M, and the browser's rules.
 * The film is silent until he asks. What he chose is kept; whether the browser lets us keep the promise is shown.
 */
const KEPT = 'film-sound'
const kept = () => { try { return localStorage.getItem(KEPT) } catch { return null } }
const keep = (on: boolean) => { try { localStorage.setItem(KEPT, on ? 'on' : 'off') } catch { /* private window */ } }

interface Host { /** starts the film from the opening */ begin(): void; /** travel of the two keys in the picture */ picks: { x: number; y: number }; /** the row of buttons changed its width */ row(): void; /** the opening picture is on */ opening(): boolean }
type Face = 'off' | 'on' | 'locked' | 'warn'

export class Sound {
  private want = kept() === 'on'
  private ctx: AudioContext | null = null; private engine: Engine | null = null
  /** The visitor is somewhere else: another tab, or on his way to YouTube. */
  private away = false; private left = false
  private face: Face | null = null; private p = 0
  private button = document.querySelector<HTMLButtonElement>('#ses')!; private word = this.button.querySelector('span')!
  private keys = PICKS.map((k) => document.querySelector<HTMLButtonElement>(k.on ? '#sesli' : '#sessiz')!)
  private hot = [0, 0]; private hit = [9, 9]
  private touch = matchMedia('(pointer: coarse)').matches

  constructor(private host: Host) {
    this.button.addEventListener('click', () => (this.locked ? this.unlock() : this.set(!this.want)))
    this.keys.forEach((b, i) => {
      b.addEventListener('click', () => this.pick(i))
      // The device needs a moment to wake; a mouse button going down is already leave enough to begin.
      if (PICKS[i].on) b.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) this.make() })
      for (const e of ['pointerenter', 'focus']) b.addEventListener(e, () => { this.hot[i] = 1; if (PICKS[i].on) this.prepare() })
      for (const e of ['pointerleave', 'blur']) b.addEventListener(e, () => { this.hot[i] = 0 })
    })
    addEventListener('keydown', (e) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest?.('input,textarea,select,[contenteditable]')) return
      if (e.key === 'm' || e.key === 'M') { if (this.locked) this.unlock(); else this.set(!this.want) }
      else if (host.opening() && (e.key === '1' || e.key === '2')) this.pick(+e.key - 1)
      else if (this.locked && e.key !== 'Escape') this.unlock()
    })
    // He chose sound on an earlier visit: the first real press anywhere keeps that promise. A wheel is not one, and we do not ask it.
    addEventListener('click', (e) => { if (this.locked && !(e.target as Element).closest?.('#ses,#sesli,#sessiz')) this.unlock() })
    // Who presses play expects to hear the film. A choice he has made himself stands.
    addEventListener('film:play', () => { if (kept() === null && host.opening()) this.set(true) })
    // Songs do not play against the clip he is about to watch.
    addEventListener('click', (e) => { if ((e.target as Element).closest?.('a[href*="youtube.com"]')) { this.left = true; this.settle() } })
    // Somebody watches a whole film in a window of the city, with its own sound: everything here steps back, and comes home softly.
    addEventListener('windows:open', () => this.engine?.yield(true)); addEventListener('windows:close', () => this.engine?.yield(false))
    const back = () => { if (this.left && !document.hidden) { this.left = false; this.settle() } }
    for (const e of ['wheel', 'keydown', 'touchstart']) addEventListener(e, back, { passive: true })
    addEventListener('pointerdown', (e) => { if (!(e.target as Element).closest?.('a')) back() })
    document.addEventListener('visibilitychange', () => { this.away = document.hidden; if (!document.hidden) this.left = false; this.settle() })
    addEventListener('pagehide', () => { this.away = true; this.settle() })
    addEventListener('pageshow', () => { this.away = document.hidden; this.left = false; this.settle() })
    this.show()
    if (this.want) setTimeout(() => this.prepare(), 2500)
  }
  /** Chosen, and the browser does not let us yet. */
  get locked() { return this.want && this.ctx?.state !== 'running' && !this.away && !this.left && !this.waking }
  private waking = false

  private pick(i: number) {
    const on = PICKS[i].on
    this.hit[i] = 0
    if (on) this.set(true, () => { const e = this.engine!; if (!e.play('tap', 0.8)) { e.give('tap', VOICES.tap(RATE)); e.play('tap', 0.8) } }); else this.set(false)
    this.host.begin()
  }
  private set(on: boolean, then?: () => void) { this.want = on; keep(on); dispatchEvent(new CustomEvent('sound:change', { detail: { on } })); if (on) this.unlock(then); else this.settle() }
  /** The sounds are computed once, elsewhere, as soon as somebody shows that he may want them. */
  private made: Map<Voice | Bed, Wave> | null = null
  private prepare() {
    if (this.made) return
    const m = (this.made = new Map()), w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = (e: MessageEvent<Made>) => { m.set(e.data.id, e.data.w); this.engine?.give(e.data.id, e.data.w) }
    w.postMessage(RATE)
  }
  private make() {
    if (this.ctx) return
    this.prepare()
    // An iPhone's ring switch silences pages unless they say that sound is the point. He has just said so himself.
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession; if (session) session.type = 'playback'
    const c = (this.ctx = new AudioContext({ latencyHint: 'interactive' }))
    // The theme is minutes of music in layers: at 32 kHz it is a third smaller in memory, and nobody hears what is missing.
    this.engine = new Engine(c, async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return (f.includes('/theme/') ? new OfflineAudioContext(1, 1, 32000) : c).decodeAudioData(await r.arrayBuffer()) })
    this.engine.band.load(0)
    for (const [id, w] of this.made!) this.engine.give(id, w)
    c.addEventListener('statechange', () => this.show())
  }
  /** Only ever called from a click, a tap or a key: browsers accept nothing else. */
  private unlock(then?: () => void) {
    this.make(); this.waking = true
    const c = this.ctx!, done = () => { this.waking = false; this.settle() }
    void c.resume().then(done, done); then?.()
    // Some browsers leave the promise open for good when they refuse.
    setTimeout(done, 600); this.settle()
  }
  /** Bring what is heard in line with what is wanted. */
  private settle() {
    const c = this.ctx, e = this.engine
    if (c && e) {
      if (this.want && !this.away && !this.left) { if (c.state !== 'running') void c.resume().catch(() => {}); e.open(this.back ? 0.3 : 0.02); this.back = false }
      else { e.shut(); this.back = true; const k = ++this.turn; setTimeout(() => { if (k === this.turn && !(this.want && !this.away && !this.left)) void c.suspend() }, 60) }
      if (this.want && !this.away && !this.left) this.turn++
    }
    this.show()
  }
  private turn = 0; private back = false

  /** The word on the button says what is and what a press does. */
  private show() {
    const warn = this.want && !this.locked && this.p > WARN[0] && this.p < WARN[1], f: Face = !this.want ? 'off' : this.locked ? 'locked' : warn ? 'warn' : 'on'
    if (f === this.face) return
    this.face = f
    const w = { off: words.unmute, on: words.mute, locked: this.touch ? words.tap : words.click, warn: words.mute }[f]
    this.word.textContent = w; this.button.dataset.face = f
    this.button.setAttribute('aria-pressed', String(this.want && f !== 'locked')); this.button.title = w; this.button.setAttribute('aria-label', { off: words.off, on: words.on, locked: words.locked, warn: words.on }[f] + ': ' + w)
    this.keys.forEach((b, i) => b.setAttribute('aria-pressed', String(PICKS[i].on === this.want && kept() !== null)))
    if (f !== 'warn') this.host.row()
  }
  resize(W: number, H: number) {
    const f = Art.fit(W, H)
    this.keys.forEach((b, i) => {
      const s = spot(PICKS[i]), pad = 7, x = f.x + (s.x - s.w / 2) * f.s - pad, y = f.y + (s.y - s.h / 2) * f.s - pad
      b.style.transform = `translate(${x}px,${y}px)`; b.style.width = s.w * f.s + 2 * pad + 'px'; b.style.height = s.h * f.s + 2 * pad + 'px'
      // The caps are slanted neighbours; each button is its own cap and no more, so a thumb cannot hit the other one.
const pts = PICKS[i].hull.map(([px, py]) => [f.x + (px / 2) * f.s - x, f.y + (py / 2) * f.s - y].map((v) => v.toFixed(1))), w = s.w * f.s + 2 * pad, h = s.h * f.s + 2 * pad
      b.style.clipPath = `polygon(${pts.map((q) => q.map((v) => v + 'px').join(' ')).join(',')})`
      // The focus ring follows the cap as well, in the same two lines as everywhere else.
      const line = (c: string, n: number) => `<polygon points='${pts.map((q) => q.join(',')).join(' ')}' fill='none' stroke='${c}' stroke-width='${n}'/>`
      b.style.setProperty('--ring', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${line('#F4F1EA', 11)}${line('#0A0A0A', 5)}</svg>`)}")`)
    })
  }
  update(p: number, dt: number) {
    this.p = p
    const on = this.host.opening()
    this.keys.forEach((b) => { b.style.display = on ? '' : 'none' })
    if (p < 0.13) (['x', 'y'] as const).forEach((k, i) => {
      // Down at once, up on its spring; a finger resting on the key already gives a little.
      this.hit[i] += dt
      const to = this.hit[i] < 0.13 ? 1 : on ? this.hot[i] * 0.3 : 0
      this.host.picks[k] += (to - this.host.picks[k]) * (1 - Math.exp(-dt / (to > this.host.picks[k] ? 0.012 : 0.045)))
    })
    this.show()
    if (this.ctx?.state === 'running' && this.want) { this.engine!.update(p, dt) }
  }
  /** It is really heard, now. */
  get loud() { return this.want && !this.away && !this.left && this.ctx?.state === 'running' }
  get wanted() { return this.want }
  mute() { this.set(false) }
  hush(on: boolean) { this.engine?.hush(on) }
  blow(n: number) { this.engine?.blow(n) }
  /** For the film that plays by itself: in how many seconds may the next picture come without cutting a line off? */
  phrase() { return this.loud ? this.engine!.phrase() : 0 }
  rewind() { this.engine?.rewind() }
  /** Where a song is, in seconds of the original; null while it is silent. */
  second(id: 'merge' | 'vorathul') { return this.want && this.ctx?.state === 'running' ? this.engine!.second(id) : null }
  state() { return { want: this.want, face: this.face, ctx: this.ctx?.state ?? null, time: this.ctx?.currentTime ?? 0, ...this.engine?.state() } }
  /** For the checks: the live graph. */
  get graph() { return this.engine }
}
