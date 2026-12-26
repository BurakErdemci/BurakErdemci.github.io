import { words } from './words'
import './flow.css'
import { Art } from './art'
import { END } from './districts'
import { Flow, type Stage } from './flow'
import { area } from './playkey'

/**
 * The visitor's side of the film that plays by itself: the drawn cap on the opening keyboard, the key in the row, O,
 * and everything that counts as his hand. Taking over needs no key: whatever he does to the film ends the flow.
 */
interface Host extends Omit<Stage, 'waits' | 'letters' | 'changed'> {
  /** Menu, a film in a window, a lost picture: named, or null. */ aside(): string | null
  /** Let go of the reel, as it runs. */ release(): void
  /** the opening picture is on */ opening(): boolean
  /** travel of the drawn cap */ cap: { value: number }
  /** the row of buttons changed its width */ row(): void
}
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!
/** Links and buttons that belong to a page of the film, not to the row. */
const OWN = 'main :is(a,button,input,label), #pencereler button'
/** The keys that start the film are no page's buttons; pressing one of them is not a hand on a running film. */
const START = '#oynat,#sesli,#sessiz'
/** ... nor is the key that the film itself is about to press (accept.ts): he only does it first. */
const ACCEPT = '#both'
/** Seconds without a sign of him until the row steps back. */
const QUIET = 2.2

export class Player {
  readonly flow: Flow
  private key = $<HTMLButtonElement>('#akis'); private word = this.key.querySelector('span')!; private cap = $<HTMLButtonElement>('#oynat')
  private voice = document.createElement('p')
  private over: Element | null = null; private focus: Element | null = null; private at = [-1, -1]; private tabbed = false
  private hot = 0; private hit = 9; private idle = 0; private face = ''; private held = false
  /** Wheel: when the last event came, how big it was, whether it belongs to a push from before the film was let go, and what has gathered. */
  private last = -1e9; private size = 0; private tail = false; private sum = 0
  private read = 0

  constructor(private host: Host) {
    this.flow = new Flow({ ...host, waits: () => this.waits(), letters, changed: () => this.show() })
    this.voice.className = 'sr'; this.voice.setAttribute('role', 'status'); document.body.append(this.voice)
    this.key.addEventListener('click', () => this.toggle())
    this.cap.addEventListener('click', (e) => { this.start(); /* the cap is about to leave with its picture */ if (e.detail === 0) this.key.focus({ preventScroll: true }) })
    for (const e of ['pointerenter', 'focus']) this.cap.addEventListener(e, () => { this.hot = 1 })
    for (const e of ['pointerleave', 'blur']) this.cap.addEventListener(e, () => { this.hot = 0 })
    addEventListener('keydown', (e) => {
      this.tabbed = e.key === 'Tab'; this.idle = 0
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || host.aside() || (e.target as Element).closest?.('input,textarea,select,[contenteditable]')) return
      if (e.key === 'o' || e.key === 'O') this.toggle()
      else if (e.key === '3' && host.opening()) this.start()
      // In a film the space bar is the pause key. As soon as he moves the picture himself it is a step again.
      else if (e.code === 'Space' && !e.shiftKey && (this.flow.on || this.held) && !(e.target as Element).closest?.('a,button')) { e.preventDefault(); e.stopImmediatePropagation(); this.toggle() }
    }, true)
    // Only a pointer that has moved is a hand. One that lies where a button happens to appear is not.
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || (e.clientX === this.at[0] && e.clientY === this.at[1])) return
      this.at = [e.clientX, e.clientY]; this.idle = 0; this.over = (e.target as Element).closest?.(OWN) ?? null
    }, { passive: true })
    document.addEventListener('pointerleave', () => { this.over = null })
    addEventListener('touchstart', () => { this.idle = 0 }, { passive: true })
    addEventListener('focusin', (e) => { this.idle = 0; this.focus = this.tabbed ? (e.target as Element).closest?.(OWN) ?? null : null })
    addEventListener('focusout', () => { this.focus = null })
    // Pressing something on a page is his hand too. A window only asks the film to wait until its own film is over.
    addEventListener('click', (e) => { if ((e.target as Element).closest?.(OWN) && !(e.target as Element).closest('#pencereler,' + ACCEPT + ',' + START)) this.flow.pause() }, true)
    this.show()
  }
  private start() { this.hit = 0; dispatchEvent(new Event('film:play')); this.flow.play() }
  toggle() { if (this.flow.on) { this.flow.pause(); this.held = true } else this.start(); this.show() }

  /** He moves the film. True if the reel should have it. */
  hand(px?: number, t?: number) {
    if (px !== undefined && t !== undefined) {
      const chain = t - this.last < (this.flow.on && this.tail ? 300 : 160), size = Math.abs(px)
      // What a trackpad still sends of an older push is not a new wish.
      if (this.flow.on && this.tail && chain && size <= this.size * 1.3 + 2) { this.last = t; this.size = size; return false }
      this.tail = !this.flow.on; this.sum = chain ? this.sum + px : px; this.last = t; this.size = size
    } else this.sum = px === undefined ? 1e3 : this.sum + px
    this.held = false
    if (!this.flow.on) return true
    // The tremble of a resting finger.
    if (Math.abs(this.sum) < 5) return false
    this.sum = 0; this.flow.stop(); this.host.release()
    return true
  }
  private waits() {
    if (document.hidden) return 'hidden'
    const aside = this.host.aside(); if (aside) return aside
    if ($('#cv').matches(':popover-open')) return 'cv'
    return [this.over, this.focus].some((e) => e?.isConnected && !e.matches(START) && e.checkVisibility({ visibilityProperty: true })) ? 'link' : null
  }
  /** What the key says is what a press does. */
  private show() {
    const f = this.flow.on ? 'play' : this.host.p() >= END_P() ? 'end' : this.flow.used ? 'held' : 'idle'
    if (f === this.face) return
    const was = this.face; this.face = f; this.idle = 0
    this.word.textContent = { play: words.pause, idle: words.play, held: words.play, end: words.replay }[f]; this.key.dataset.face = f
    const say = { play: words.stop, idle: words.auto, held: words.resume, end: words.restart }[f]
    this.key.setAttribute('aria-label', say); this.key.title = say + ' (O)'
    if (f === 'play') this.voice.textContent = words.playing
    else if (was === 'play') this.voice.textContent = f === 'end' ? 'Film bitti.' : 'Film durdu.'
    this.host.row()
  }
  resize(W: number, H: number) {
    area(this.cap, Art.fit(W, H))
    const n = this.key.parentElement!.getBoundingClientRect(), k = this.key
    document.documentElement.style.setProperty('--corner', `${n.width - k.offsetLeft - k.offsetWidth}px`)
  }
  update(p: number, dt: number) {
    const on = this.host.opening() && !this.flow.on, cap = this.host.cap
    this.cap.style.display = on ? '' : 'none'
    if (p < 0.13) { this.hit += dt; const to = this.hit < 0.13 ? 1 : on ? this.hot * 0.3 : 0; cap.value += (to - cap.value) * (1 - Math.exp(-dt / (to > cap.value ? 0.012 : 0.045))) }
    // The place decides too: he may have walked away from the end.
    if (this.face === 'end' !== (p >= END_P()) && !this.flow.on) this.show()
    this.idle += dt
    const watching = this.flow.on && !this.flow.why && this.idle > QUIET && !this.key.parentElement!.matches(':has(:focus-visible)'), c = document.documentElement.classList
    if (c.contains('watching') !== watching) { c.toggle('watching', watching); c.toggle('still-hand', watching) }
  }
  step(dt: number) {
    this.flow.step(dt)
    // A page that does not fit its window is read to him from top to bottom.
    if (this.flow.on && !this.flow.why) { const e = document.querySelector<HTMLElement>('.reader.reading'), left = this.flow.state().left; if (e && this.flow.state().phase === 'hold') { const way = e.scrollHeight - e.clientHeight - e.scrollTop; if (way > 0.5 && (this.read += (way * dt) / Math.max(0.3, left - 1.5)) >= 1) { e.scrollTop += Math.floor(this.read); this.read %= 1 } } }
  }
}
const END_P = () => END - 1e-6
/** What stands on the pages now. Buttons are recognised, not read. */
function letters() {
  let n = 0
  for (const e of document.querySelectorAll<HTMLElement>('main > :not(header,.lede,button,#scroll)')) n += e.innerText.replace(/\s+/g, ' ').trim().length
  if (n) for (const e of document.querySelectorAll<HTMLElement>('main > :not(header) :is(a,button)')) if (e.checkVisibility({ visibilityProperty: true })) n -= e.innerText.length * 0.7
  return Math.max(0, n)
}
